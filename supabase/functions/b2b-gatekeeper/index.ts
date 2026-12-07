// B2B Gatekeeper — determines whether the caller has active B2B access
// (premium for free), expired (route to up-sell), or no B2B at all (b2c).
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const ANON = Deno.env.get("SUPABASE_ANON_KEY")!;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const authHeader = req.headers.get("Authorization") ?? "";
    if (!authHeader.startsWith("Bearer ")) {
      return json({ access: "none", reason: "no_auth" }, 200);
    }
    const userClient = createClient(SUPABASE_URL, ANON, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: userData } = await userClient.auth.getUser();
    const user = userData?.user;
    if (!user) return json({ access: "none", reason: "no_user" }, 200);

    const admin = createClient(SUPABASE_URL, SERVICE_ROLE);

    if (!user.email) return json({ access: "b2c" }, 200);

    // A caller-controlled profile pointer is never an entitlement source.
    const { data: membership } = await admin
      .from("b2b_members")
      .select("company_id, email")
      .eq("user_id", user.id)
      .ilike("email", user.email)
      .maybeSingle();
    if (!membership) return json({ access: "b2c" }, 200);

    const { data: acceptedInvite } = await admin
      .from("b2b_invites")
      .select("id")
      .eq("company_id", membership.company_id)
      .ilike("email", user.email)
      .eq("accepted_by", user.id)
      .eq("status", "accepted")
      .maybeSingle();
    if (!acceptedInvite) return json({ access: "b2c" }, 200);

    const { data: company } = await admin
      .from("b2b_companies")
      .select("id, company_name, employee_tier, is_active")
      .eq("id", membership.company_id)
      .maybeSingle();
    if (!company) return json({ access: "b2c" }, 200);
    const active = company.is_active;
    return json({
      access: active ? "premium" : "expired",
      company: { id: company.id, name: company.company_name, client_type: company.employee_tier, expires_at: null },
    }, 200);
  } catch (e) {
    return json({ access: "none", error: e instanceof Error ? e.message : "unknown" }, 200);
  }
});

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
