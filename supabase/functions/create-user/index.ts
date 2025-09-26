import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight request
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, password, first_name, last_name, role, company_id } = await req.json();

    if (!email || !password || !first_name || !last_name || !role) {
      return new Response(JSON.stringify({ error: "Missing required fields: email, password, first_name, last_name, role" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Create a Supabase client with the service role key
    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Create the user in Supabase Auth
    const { data: userData, error: userError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Automatically confirm email
      user_metadata: { first_name, last_name },
    });

    if (userError) {
      throw userError;
    }

    const newUserId = userData.user?.id;

    if (!newUserId) {
      throw new Error("User ID not returned after creation.");
    }

    // Update the public.profiles table with the role and company_id
    // The handle_new_user trigger will have already created a basic profile.
    const { error: profileError } = await supabaseAdmin
      .from("profiles")
      .update({ role, company_id: company_id === "null" ? null : company_id })
      .eq("id", newUserId);

    if (profileError) {
      throw profileError;
    }

    return new Response(JSON.stringify({ message: "User created successfully", userId: newUserId }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error creating user:", error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});