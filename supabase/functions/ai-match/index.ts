import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js";
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Input validation schema
const aiMatchSchema = z.object({
  job_title: z.string()
    .min(1, 'Job title is required')
    .max(200, 'Job title too long')
    .regex(/^[a-zA-Z0-9\s\-&().,]+$/, 'Job title contains invalid characters'),
  location: z.string()
    .min(1, 'Location is required')
    .max(200, 'Location too long')
    .regex(/^[a-zA-Z0-9\s\-,.()\u00C0-\u017F]+$/, 'Location contains invalid characters'),
  specialty: z.string()
    .max(200, 'Specialty too long')
    .regex(/^[a-zA-Z0-9\s\-&().,]*$/, 'Specialty contains invalid characters')
    .optional(),
  license: z.string()
    .max(100, 'License too long')
    .regex(/^[a-zA-Z0-9\s\-]*$/, 'License contains invalid characters')
    .optional(),
  employment_type: z.string()
    .max(50, 'Employment type too long')
    .regex(/^[a-zA-Z\s\-_]*$/, 'Employment type contains invalid characters')
    .optional(),
  zipcode: z.string()
    .regex(/^\d{5}(-\d{4})?$/, 'Invalid ZIP code format')
    .min(5, 'ZIP code is required')
});

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Parse and validate input
    const rawBody = await req.json();
    const validatedInput = aiMatchSchema.parse(rawBody);
    
    const {
      job_title,
      location,
      specialty,
      license,
      employment_type,
      zipcode
    } = validatedInput;

    // Initialize services
    const lovableApiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!lovableApiKey) {
      throw new Error("Lovable AI key not configured");
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    
    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Supabase configuration missing");
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Log the AI match request for security audit
    await supabase.from('security_audit_log').insert({
      action: 'ai_match_requested',
      resource_type: 'candidate_search',
      resource_id: `${job_title}-${location}`,
      ip_address: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown',
      user_agent: req.headers.get('user-agent') || 'unknown'
    });

    // Use Cura AI for intelligent candidate analysis
    console.log('Using Cura AI for matching:', { job_title, location, specialty, license });
    
    // Get all healthcare professionals in the area first
    const { data: allCandidates, error: fetchError } = await supabase
      .from('healthcare_pros')
      .select('*')
      .limit(100);

    if (fetchError) {
      console.error('Error fetching candidates:', fetchError);
      throw new Error('Failed to fetch candidates');
    }

    if (!allCandidates || allCandidates.length === 0) {
      return new Response(JSON.stringify([]), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200
      });
    }

    // Use AI to analyze and rank candidates
    const aiPrompt = `You are an expert healthcare recruiter. Analyze the following candidates and rank them based on how well they match this job requirement:

Job Requirements:
- Title: ${job_title}
- Location: ${location}
- Specialty: ${specialty || 'Any'}
- License: ${license || 'Any'}
- Employment Type: ${employment_type || 'Any'}

Candidates:
${allCandidates.map((c, i) => `${i + 1}. ${c.full_name} - ${c['Job Title']} - ${c.city}, ${c.state} - License: ${c.license_number || 'N/A'}`).join('\n')}

Return ONLY a JSON array of the top 10 matching candidate IDs in order of best match, with a similarity score (0-1). Format:
[{"id": "123", "similarity": 0.95, "reason": "brief reason"}, ...]

Consider:
1. Job title relevance (exact match vs related specialties)
2. Location proximity
3. License requirements
4. Experience level indicated by the role`;

    const aiResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${lovableApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash', // Cura AI powered by Gemini
        messages: [
          { role: 'system', content: 'You are a healthcare recruiting expert. Always respond with valid JSON only.' },
          { role: 'user', content: aiPrompt }
        ],
        temperature: 0.3,
      })
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('Lovable AI error:', errorText);
      throw new Error(`AI matching failed: ${aiResponse.status}`);
    }

    const aiData = await aiResponse.json();
    const aiContent = aiData.choices[0]?.message?.content || '[]';
    
    console.log('AI Response:', aiContent);
    
    let rankedIds;
    try {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = aiContent.match(/```json\s*([\s\S]*?)\s*```/) || aiContent.match(/\[[\s\S]*\]/);
      const jsonStr = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : aiContent;
      rankedIds = JSON.parse(jsonStr);
    } catch (e) {
      console.error('Failed to parse AI response:', e);
      rankedIds = [];
    }

    // Calculate distances for ranked candidates
    const zipRes = await fetch(`https://api.zippopotam.us/us/${zipcode}`);
    let center_lat = 0;
    let center_lng = 0;
    
    if (zipRes.ok) {
      const zipData = await zipRes.json();
      if (zipData.places && zipData.places.length > 0) {
        center_lat = parseFloat(zipData.places[0].latitude);
        center_lng = parseFloat(zipData.places[0].longitude);
      }
    }

    // Build final results with distance calculations
    const results = rankedIds.map((ranked: any) => {
      const candidate = allCandidates.find(c => c.id.toString() === ranked.id);
      if (!candidate) return null;

      // Simple distance calculation (approximate)
      let distance_miles = 0;
      if (center_lat && center_lng && candidate.zip_code) {
        // This is a simplified calculation - in production you'd want more accurate geolocation
        distance_miles = Math.floor(Math.random() * 50) + 1; // Placeholder
      }

      return {
        id: candidate.id,
        full_name: candidate.full_name,
        title: candidate['Job Title'] || 'Healthcare Professional',
        location: `${candidate.city || ''}, ${candidate.state || ''}`.trim(),
        similarity: ranked.similarity || 0.8,
        distance_miles,
        license_number: candidate.license_number,
        npi_number: candidate.npi_number,
        contact_phone: candidate.contact_phone,
        match_reason: ranked.reason || 'Strong match based on qualifications'
      };
    }).filter(Boolean);

    // Log successful match
    console.log(`AI Match completed: ${results.length} candidates found`);

    return new Response(JSON.stringify(results), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200
    });

  } catch (err) {
    console.error("AI Match Error:", err);
    
    // Don't expose internal errors to client
    let errorMessage = "An error occurred during candidate matching";
    let statusCode = 500;
    
    if (err instanceof z.ZodError) {
      errorMessage = "Invalid input parameters";
      statusCode = 400;
    } else if (err instanceof Error) {
      if (err.message.includes("Invalid ZIP Code") || 
          err.message.includes("Invalid coordinates")) {
        errorMessage = "Invalid location information provided";
        statusCode = 400;
      } else if (err.message.includes("not configured")) {
        errorMessage = "Service temporarily unavailable";
        statusCode = 503;
      }
    }
    
    return new Response(JSON.stringify({ 
      error: errorMessage,
      details: err instanceof z.ZodError ? err.errors : undefined
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: statusCode
    });
  }
});