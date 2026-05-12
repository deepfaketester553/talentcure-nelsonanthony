import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Input validation schema
const requestSchema = z.object({
  userId: z.string().uuid('Invalid user ID format'),
  userEmail: z.string().email('Invalid email format').max(255, 'Email too long'),
  firstName: z.string().max(100, 'First name too long').optional(),
  lastName: z.string().max(100, 'Last name too long').optional()
});

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Input validation
    const rawBody = await req.json();
    const { userId, userEmail, firstName, lastName } = requestSchema.parse(rawBody);

    // Initialize Supabase client
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // Get notification recipients from admin config instead of hardcoded emails
    const { data: configData, error: configError } = await supabase
      .from('admin_config')
      .select('config_value')
      .eq('config_key', 'notification_recipients')
      .single();

    if (configError) {
      console.error('Failed to get notification recipients:', configError);
      // Fallback to default recipient if config fails
      var recipients = ['nelson@talentcure.com'];
    } else {
      var recipients = configData.config_value as string[];
    }

    // Log the notification attempt for security audit
    await supabase.from('security_audit_log').insert({
      user_id: userId,
      action: 'approval_notification_sent',
      resource_type: 'user_registration',
      resource_id: userId,
      ip_address: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown',
      user_agent: req.headers.get('user-agent') || 'unknown'
    });

    // Create approval email HTML with proper escaping
    const safeFirstName = firstName?.replace(/[<>&"']/g, (c) => ({
      '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;'
    }[c] || c)) || '';
    
    const safeLastName = lastName?.replace(/[<>&"']/g, (c) => ({
      '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;'
    }[c] || c)) || '';
    
    const safeEmail = userEmail.replace(/[<>&"']/g, (c) => ({
      '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;'
    }[c] || c));

    const approvalUrl = `${req.headers.get('origin')}/admin/approvals`;
    
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af;">New User Registration - Approval Required</h2>
        
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>User Details:</h3>
          <p><strong>Name:</strong> ${safeFirstName} ${safeLastName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Registration Date:</strong> ${new Date().toLocaleString()}</p>
        </div>
        
        <div style="margin: 30px 0;">
          <p>A new user has signed up for TalentCure and is waiting for approval.</p>
          <p>Please review their application and approve or reject their access.</p>
        </div>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${approvalUrl}" 
             style="background: #1e40af; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
            Review User Applications
          </a>
        </div>
        
        <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; margin-top: 30px; color: #64748b; font-size: 14px;">
          <p>This email was sent from TalentCure user registration system.</p>
          <p>Admin Panel: <a href="${approvalUrl}">${approvalUrl}</a></p>
        </div>
      </div>
    `;

    // Send email using Resend
    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    
    if (!resendApiKey) {
      console.error('RESEND_API_KEY not found in environment variables');
      return new Response(
        JSON.stringify({ error: 'Email service not configured' }),
        { 
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'TalentCure <noreply@talentcure.com>',
        to: recipients,
        subject: `New User Registration: ${safeEmail}`,
        html: emailHtml,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      console.error('Failed to send email:', errorText);
      throw new Error(`Email sending failed: ${errorText}`);
    }

    const emailResult = await emailResponse.json();
    console.log('Email sent successfully:', emailResult);

    return new Response(
      JSON.stringify({ message: 'Approval notification sent successfully' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in send-approval-notification:', error);
    
    // Don't expose internal errors to client
    const errorMessage = error instanceof z.ZodError 
      ? 'Invalid input data provided'
      : 'Failed to send approval notification';
    
    return new Response(
      JSON.stringify({ 
        error: errorMessage,
        details: error instanceof z.ZodError ? error.errors : undefined
      }),
      { 
        status: error instanceof z.ZodError ? 400 : 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});