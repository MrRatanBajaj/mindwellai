import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { isActivePaidSubscription } from "./security-rules.ts";
export { isActivePaidSubscription, isSupportedPushEndpoint, isValidGuestSessionToken } from "./security-rules.ts";

export type VerifiedCaller = {
  id: string;
  email: string | null;
};

export async function getVerifiedCaller(request: Request): Promise<VerifiedCaller | null> {
  const authorization = request.headers.get("authorization");
  if (!authorization || !/^Bearer\s+\S+$/i.test(authorization)) return null;

  const url = Deno.env.get("SUPABASE_URL");
  const publishableKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!url || !publishableKey) return null;

  const callerClient = createClient(url, publishableKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await callerClient.auth.getUser();
  if (error || !data.user) return null;
  return { id: data.user.id, email: data.user.email ?? null };
}

export async function hasActivePaidSubscription(userId: string): Promise<boolean> {
  const url = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceRoleKey) return false;

  const admin = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await admin
    .from("subscriptions")
    .select("plan_id, status, current_period_end")
    .eq("user_id", userId)
    .maybeSingle();
  if (!error && isActivePaidSubscription(data)) return true;

  const { data: membership } = await admin
    .from("b2b_members")
    .select("company_id, email")
    .eq("user_id", userId)
    .maybeSingle();
  if (!membership) return false;

  const { data: acceptedInvite } = await admin
    .from("b2b_invites")
    .select("id")
    .eq("company_id", membership.company_id)
    .ilike("email", membership.email)
    .eq("accepted_by", userId)
    .eq("status", "accepted")
    .maybeSingle();
  if (!acceptedInvite) return false;

  const { data: company } = await admin
    .from("b2b_companies")
    .select("is_active")
    .eq("id", membership.company_id)
    .maybeSingle();
  return company?.is_active === true;
}

export async function isAdminUser(userId: string): Promise<boolean> {
  const url = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceRoleKey) return false;

  const admin = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await admin
    .from("user_roles")
    .select("user_id")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  return !error && Boolean(data);
}