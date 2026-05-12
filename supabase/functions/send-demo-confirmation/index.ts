import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Input validation schema
const demoRequestSchema = z.object({
  name: z.string()
    .min(1, 'Name is required')
    .max(100, 'Name too long')
    .regex(/^[a-zA-Z\s\-.']+$/, 'Name contains invalid characters'),
  email: z.string()
    .email('Invalid email format')
    .max(255, 'Email too long'),
  company: z.string()
    .min(1, 'Company is required')
    .max(200, 'Company name too long')
    .regex(/^[a-zA-Z0-9\s\-.,&()]+$/, 'Company name contains invalid characters'),
  message: z.string()
    .max(1000, 'Message too long')
    .optional()
});

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Parse and validate input
    const rawBody = await req.json();
    const { name, email, company, message } = demoRequestSchema.parse(rawBody);

    console.log("Sending demo confirmation email to:", email);

    // Get Resend API key
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      throw new Error("Email service not configured");
    }

    // Sanitize inputs for HTML output
    const safeName = name.replace(/[<>&"']/g, (c) => ({
      '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;'
    }[c] || c));
    
    const safeEmail = email.replace(/[<>&"']/g, (c) => ({
      '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;'
    }[c] || c));
    
    const safeCompany = company.replace(/[<>&"']/g, (c) => ({
      '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;'
    }[c] || c));

    const safeMessage = message?.replace(/[<>&"']/g, (c) => ({
      '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;'
    }[c] || c)) || '';

    // Send confirmation email to the user
    const userEmailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: "Talent Cure <noreply@talentcure.com>",
        to: [email],
        subject: "Demo Request Confirmed - Talent Cure",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #0ea5e9 0%, #0891b2 100%); padding: 30px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px;">Thank You for Your Interest!</h1>
            </div>
            
            <div style="padding: 30px; background-color: #f8fafc;">
              <h2 style="color: #334155; margin-bottom: 20px;">Hello ${safeName},</h2>
              
              <p style="color: #475569; line-height: 1.6; margin-bottom: 20px;">
                Thank you for requesting a demo of Talent Cure! We're excited to show you how our AI-powered healthcare recruitment platform can transform your hiring process.
              </p>
              
              <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #0ea5e9; margin: 20px 0;">
                <h3 style="color: #334155; margin-top: 0;">Your Demo Request Details:</h3>
                <p style="margin: 5px 0;"><strong>Name:</strong> ${safeName}</p>
                <p style="margin: 5px 0;"><strong>Email:</strong> ${safeEmail}</p>
                <p style="margin: 5px 0;"><strong>Company:</strong> ${safeCompany}</p>
                ${safeMessage ? `<p style="margin: 5px 0;"><strong>Message:</strong> ${safeMessage}</p>` : ''}
              </div>
              
              <h3 style="color: #334155;">What happens next?</h3>
              <ul style="color: #475569; line-height: 1.6;">
                <li>Our team will review your request within 24 hours</li>
                <li>We'll contact you to schedule a personalized demo session</li>
                <li>During the demo, we'll show you how Talent Cure can reduce your recruitment costs by 70%</li>
                <li>You'll see our AI-powered candidate ranking and multi-source talent access in action</li>
              </ul>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="https://talentcure.com" style="background: linear-gradient(135deg, #0ea5e9 0%, #0891b2 100%); color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
                  Visit Our Website
                </a>
              </div>
              
              <p style="color: #475569; line-height: 1.6;">
                If you have any immediate questions, feel free to reply to this email or contact us at contact@talentcure.com.
              </p>
              
              <p style="color: #475569; line-height: 1.6;">
                Best regards,<br>
                The Talent Cure Team
              </p>
            </div>
            
            <div style="background: #334155; padding: 20px; text-align: center;">
              <p style="color: #94a3b8; margin: 0; font-size: 14px;">
                © 2024 Talent Cure. Revolutionizing Healthcare Recruitment.
              </p>
            </div>
          </div>
        `,
      })
    });

    if (!userEmailResponse.ok) {
      const errorText = await userEmailResponse.text();
      throw new Error(`Failed to send user confirmation email: ${errorText}`);
    }

    const userEmailData = await userEmailResponse.json();

    // Send notification email to admin
    const adminEmailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: "Talent Cure <noreply@talentcure.com>",
        to: ["contact@talentcure.com"],
        subject: `New Demo Request from ${safeName} at ${safeCompany}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #0ea5e9 0%, #0891b2 100%); padding: 20px; text-align: center;">
              <h1 style="color: white; margin: 0;">New Demo Request</h1>
            </div>
            
            <div style="padding: 30px; background-color: #f8fafc;">
              <h2 style="color: #334155;">Demo Request Details:</h2>
              
              <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #e2e8f0;">
                <p><strong>Name:</strong> ${safeName}</p>
                <p><strong>Email:</strong> ${safeEmail}</p>
                <p><strong>Company:</strong> ${safeCompany}</p>
                ${safeMessage ? `<p><strong>Message:</strong> ${safeMessage}</p>` : ''}
                <p><strong>Requested at:</strong> ${new Date().toLocaleString()}</p>
              </div>
              
              <p style="margin-top: 20px; color: #475569;">
                Please follow up with this prospect within 24 hours to schedule their demo.
              </p>
            </div>
          </div>
        `,
      })
    });

    if (!adminEmailResponse.ok) {
      const errorText = await adminEmailResponse.text();
      console.error('Failed to send admin notification:', errorText);
      // Don't fail the request if admin email fails, but log it
    }

    const adminEmailData = adminEmailResponse.ok ? await adminEmailResponse.json() : null;

    console.log("User email sent successfully:", userEmailData);
    if (adminEmailData) {
      console.log("Admin email sent successfully:", adminEmailData);
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        userEmailId: userEmailData?.id,
        adminEmailId: adminEmailData?.id 
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in send-demo-confirmation function:", error);
    
    // Don't expose internal errors
    const errorMessage = error instanceof z.ZodError 
      ? 'Invalid input data provided'
      : 'Failed to process demo request';
    
    return new Response(
      JSON.stringify({ 
        error: errorMessage,
        details: error instanceof z.ZodError ? error.errors : undefined
      }),
      {
        status: error instanceof z.ZodError ? 400 : 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);