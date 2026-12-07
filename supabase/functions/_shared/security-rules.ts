type SubscriptionSnapshot = {
  plan_id: string;
  status: string;
  current_period_end: string;
};

export function isActivePaidSubscription(
  subscription: SubscriptionSnapshot | null | undefined,
  now = new Date(),
): boolean {
  if (!subscription || subscription.status !== "active") return false;
  if (["free", "trial", "none"].includes(subscription.plan_id.toLowerCase())) return false;
  const expiry = Date.parse(subscription.current_period_end);
  return Number.isFinite(expiry) && expiry > now.getTime();
}

export function isValidGuestSessionToken(token: unknown): token is string {
  return typeof token === "string" && /^cs_v_[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}_[a-z0-9]{6,12}$/i.test(token);
}

export function isSupportedPushEndpoint(endpoint: unknown): endpoint is string {
  if (typeof endpoint !== "string") return false;
  try {
    const url = new URL(endpoint);
    const hostname = url.hostname.toLowerCase();
    const supportedHost = hostname === "fcm.googleapis.com"
      || hostname === "updates.push.services.mozilla.com"
      || hostname === "web.push.apple.com"
      || hostname.endsWith(".notify.windows.com");
    return url.protocol === "https:" && !url.username && !url.password && !url.port && supportedHost;
  } catch {
    return false;
  }
}