
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://legallens.pro",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { 
      status: 200,
      headers: corsHeaders 
    });
  }

  try {
    // Get authorization header
    const authorization = req.headers.get('Authorization');
    if (!authorization) {
      throw new Error('No authorization header');
    }

    // Setup Supabase client
    const supabaseClient = createClient(
      "https://esgyvzgmcfjohyilipfx.supabase.co",
      authorization.replace('Bearer ', ''),
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    // Get the current user
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
    if (userError || !user) {
      throw new Error('Authentication error');
    }

    // Get request data
    const { documentType, documentId, documentContent } = await req.json();
    
    // Simulate verification process
    // In a real implementation, this would be actual document verification logic
    const isValid = Math.random() > 0.2; // 80% chance of being valid for demonstration
    
    const verificationDetails = {
      documentId,
      documentType,
      issues: isValid ? [] : ["Signature mismatch", "Invalid format"],
      confidence: isValid ? Math.floor(Math.random() * 30 + 70) : Math.floor(Math.random() * 50),
      verifiedAt: new Date().toISOString(),
    };
    
    // Insert verification result into database
    const { data: insertData, error: insertError } = await supabaseClient
      .from('verifications')
      .insert({
        document_type: documentType,
        document_id: documentId,
        user_id: user.id,
        is_valid: isValid,
        details: verificationDetails,
      })
      .select('id')
      .single();
    
    if (insertError) {
      throw new Error(`Error storing verification result: ${insertError.message}`);
    }
    
    // Return verification result
    return new Response(
      JSON.stringify({
        success: true,
        isValid,
        verificationId: insertData.id,
        details: verificationDetails,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error) {
    console.error("Verification error:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
