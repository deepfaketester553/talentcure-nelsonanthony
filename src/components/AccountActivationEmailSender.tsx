
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface AccountActivationData {
  userEmail: string;
  userName: string;
  cardLast4: string;
  signupDate: string;
}

export const sendAccountActivationEmail = async (data: AccountActivationData) => {
  try {
    // This would be implemented as a Supabase Edge Function
    const { error } = await supabase.functions.invoke('send-activation-email', {
      body: {
        adminEmail: 'nelson@talentcure.com',
        userEmail: data.userEmail,
        userName: data.userName,
        cardLast4: data.cardLast4,
        signupDate: data.signupDate
      }
    });

    if (error) throw error;
    
    return { success: true };
  } catch (error) {
    console.error('Failed to send activation email:', error);
    return { success: false, error };
  }
};

// Edge function would be created at supabase/functions/send-activation-email/index.ts
// This is a placeholder for the actual implementation
export const activationEmailEdgeFunction = `
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { adminEmail, userEmail, userName, cardLast4, signupDate } = await req.json();

    const emailResponse = await resend.emails.send({
      from: "TalentCure <noreply@talentcure.com>",
      to: [adminEmail],
      subject: "New Account Activation Required",
      html: \`
        <h2>New Account Activation Required</h2>
        <p>A new user has signed up and added a payment method:</p>
        <ul>
          <li><strong>User:</strong> \${userName}</li>
          <li><strong>Email:</strong> \${userEmail}</li>
          <li><strong>Card:</strong> •••• \${cardLast4}</li>
          <li><strong>Signup Date:</strong> \${signupDate}</li>
        </ul>
        <p>Please review and activate their account in the admin panel.</p>
      \`,
    });

    return new Response(JSON.stringify(emailResponse), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
`;
