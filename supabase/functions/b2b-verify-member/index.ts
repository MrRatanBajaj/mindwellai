// Verifies a logged-in user against active B2B gateways and consumes a seat.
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
    if (!authHeader.startsWith("Bearer ")) return json({ authorized: false, mode: "no_auth" }, 200);
    const userClient = createClient(SUPABASE_URL, ANON, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: userData } = await userClient.auth.getUser();
    const user = userData?.user;
    if (!user?.email) return json({ authorized: false, mode: "no_user" }, 200);

    const { passcode } = await req.json().catch(() => ({}));
    if (typeof passcode !== "string" || passcode.trim().length < 8 || passcode.trim().length > 160) {
      return json({ authorized: false, mode: "invalid_invite" }, 400);
    }
    const admin = createClient(SUPABASE_URL, SERVICE_ROLE);
    const normalizedEmail = user.email.toLowerCase();
    const { data: invite } = await admin
      .from("b2b_invites")
      .select("id, company_id, status, accepted_by, email")
      .eq("token", passcode.trim())
      .ilike("email", normalizedEmail)
      .maybeSingle();
    if (!invite) return json({ authorized: false, mode: "invalid_invite" }, 200);
    if (invite.status !== "pending" && !(invite.status === "accepted" && invite.accepted_by === user.id)) {
      return json({ authorized: false, mode: "invalid_invite" }, 200);
    }

    const { data: company } = await admin
      .from("b2b_companies")
      .select("id, is_active, seats")
      .eq("id", invite.company_id)
      .maybeSingle();
    if (!company?.is_active) return json({ authorized: false, mode: "expired" }, 200);

    const { data: existingMember } = await admin
      .from("b2b_members")
      .select("id")
      .eq("company_id", company.id)
      .eq("user_id", user.id)
      .maybeSingle();
    if (!existingMember) {
      const { count } = await admin
        .from("b2b_members")
        .select("id", { count: "exact", head: true })
        .eq("company_id", company.id);
      if ((count ?? 0) >= company.seats) return json({ authorized: false, mode: "seat_limit_exceeded" }, 200);
      const { error: memberError } = await admin.from("b2b_members").insert({
        company_id: company.id,
        user_id: user.id,
        email: normalizedEmail,
      });
      if (memberError) throw memberError;
    }

    if (invite.status === "pending") {
      const { data: accepted, error: inviteError } = await admin
        .from("b2b_invites")
        .update({ status: "accepted", accepted_by: user.id, accepted_at: new Date().toISOString() })
        .eq("id", invite.id)
        .eq("status", "pending")
        .is("accepted_by", null)
        .select("id")
        .maybeSingle();
      if (inviteError) throw inviteError;
      if (!accepted) return json({ authorized: false, mode: "invite_already_claimed" }, 409);
    }

    return json({ authorized: true, mode: "premium", accountId: company.id }, 200);
  } catch (e) {
    return json({ authorized: false, error: e instanceof Error ? e.message : "unknown" }, 200);
  }
});

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
