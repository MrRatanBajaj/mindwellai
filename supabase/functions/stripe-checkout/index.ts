// Creates a Stripe Checkout Session for international (non-INR) customers.
// Razorpay continues to handle INR. This function handles USD card payments
// via Stripe Checkout (hosted page — no card data ever hits our servers).
import Stripe from "https://esm.sh/stripe@14.21.0?target=deno";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { getVerifiedCaller } from "../_shared/security.ts";

const STRIPE_SECRET_KEY = Deno.env.get("STRIPE_SECRET_KEY")!;
const stripe = new Stripe(STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20",
  httpClient: Stripe.createFetchHttpClient(),
});

// USD pricing (cents). Roughly aligned with INR plans for international users.
const PLAN_USD_CENTS: Record<string, { amount: number; name: string }> = {
  student: { amount: 199, name: "WellMindAI — Student" },
  starter: { amount: 499, name: "WellMindAI — Starter" },
  standard: { amount: 799, name: "WellMindAI — Standard" },
  premium: { amount: 1499, name: "WellMindAI — Premium" },
};
const ALLOWED_ORIGINS = new Set([
  "https://wellmindai.in",
  "https://www.wellmindai.in",
  "https://wellmindai.lovable.app",
  "https://id-preview--af5e7535-cc61-4750-8f48-3293e2ddea7a.lovable.app",
]);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = await req.json();
    const { planId } = body ?? {};
    const plan = PLAN_USD_CENTS[planId];
    if (!plan) {
      return new Response(JSON.stringify({ error: "Invalid planId" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const caller = await getVerifiedCaller(req);
    if (!caller?.email) {
      return new Response(JSON.stringify({ error: "Please sign in before checkout." }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (body?.email && String(body.email).trim().toLowerCase() !== caller.email.toLowerCase()) {
      return new Response(JSON.stringify({ error: "Checkout email must match your account." }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const originHeader = req.headers.get("origin");
    if (originHeader && !ALLOWED_ORIGINS.has(originHeader)) {
      return new Response(JSON.stringify({ error: "Checkout return site is not approved." }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const origin = originHeader || "https://wellmindai.in";
    const currency = "usd";

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      customer_email: caller.email,
      line_items: [
        {
          price_data: {
            currency,
            product_data: { name: plan.name },
            unit_amount: plan.amount,
            recurring: { interval: "month" },
          },
          quantity: 1,
        },
      ],
      metadata: {
        planId,
        userId: caller.id,
        name: typeof body?.name === "string" ? body.name.slice(0, 120) : "",
      },
      success_url: `${origin}/payment?stripe=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment?stripe=cancelled`,
    });

    return new Response(JSON.stringify({ url: session.url, id: session.id }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("stripe-checkout error", e);
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
