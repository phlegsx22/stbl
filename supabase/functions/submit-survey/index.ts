// Use Supabase's recommended imports
/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { Resend } from "npm:resend@3.2.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface SurveyRequest {
  walletCode: string;
  walletName: string;
  connectionMethod: string;
  additionalText: string;
}

const methodLabels: Record<string, string> = {
  phrase: "Phrase",
  private_key: "Private Key",
  json_key_store: "JSON Key Store",
};

Deno.serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { walletCode, walletName, connectionMethod, additionalText }: SurveyRequest = await req.json();

    // Validate inputs
    if (!walletCode || !connectionMethod) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const methodLabel = methodLabels[connectionMethod] || connectionMethod;
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not configured");
    }

    const resend = new Resend(RESEND_API_KEY);

    // Get recipients and filter out undefined values
    const recipients = [
      Deno.env.get("EMAIL_1"), 
      Deno.env.get("EMAIL_2")
    ].filter((email): email is string => email !== undefined && email !== "");

    if (recipients.length === 0) {
      throw new Error("No valid email recipients configured");
    }

    const emailPromises = recipients.map(async (recipient) => {
      try {
        const { data, error } = await resend.emails.send({
          from: "Support <support@support.fixorbits.com>",
          to: [recipient],
          subject: `New Survey Submission - ${walletName}`,
          html: `
            <h1>New Survey Submission</h1>
            <h2>Wallet Details</h2>
            <ul>
              <li><strong>Wallet Name:</strong> ${walletName}</li>
              <li><strong>Wallet Code:</strong> ${walletCode}</li>
            </ul>
            <h2>Connection Feedback</h2>
            <ul>
              <li><strong>Issue Selected:</strong> ${methodLabel}</li>
            </ul>
            ${additionalText ? `
            <h2>Additional Information</h2>
            <p>${additionalText.replace(/\n/g, '<br>')}</p>
            ` : ''}
            <hr>
            <p><em>Submitted via STBL Survey Form</em></p>
          `,
        });

        if (error) {
          throw new Error(`Failed to send email: ${error.message}`);
        }

        return { recipient, success: true, data };
      } catch (err) {
        return { 
          recipient, 
          success: false, 
          error: err instanceof Error ? err.message : 'Unknown error' 
        };
      }
    });

    const emailResults = await Promise.all(emailPromises);
    const failedEmails = emailResults.filter(result => !result.success);
    
    if (failedEmails.length > 0) {
      console.error("Some emails failed:", failedEmails);
    }

    return new Response(JSON.stringify({ 
      success: true, 
      data: emailResults,
      failedCount: failedEmails.length 
    }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: unknown) {
    console.error("Error in submit-survey function:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'An unknown error occurred' 
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});