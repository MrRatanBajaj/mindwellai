import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';
import { getVerifiedCaller } from '../_shared/security.ts';
import { planAmountPaise } from '../_shared/pricing.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const RequestSchema = z.object({
  amount: z.number().positive().max(10000000).optional(),
  name: z.string().min(1).max(200),
  email: z.string().email().max(255),
  phone: z.string().max(20).optional(),
  planId: z.string().min(1).max(100),
  paymentMethod: z.string().max(50).optional(),
});

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const rawBody = await req.json();
    const parsed = RequestSchema.safeParse(rawBody);

    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: 'Invalid request data' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { amount, name, email, phone, planId, paymentMethod } = parsed.data;

    const caller = await getVerifiedCaller(req);
    if (!caller?.email) {
      return new Response(JSON.stringify({ error: 'Please sign in before buying a subscription.' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const accountEmail = caller.email.trim().toLowerCase();
    if (email.trim().toLowerCase() !== accountEmail) {
      return new Response(JSON.stringify({ error: 'Subscription email must match your signed-in account email.' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const amountPaise = planId === 'crowdfund'
      ? (typeof amount === 'number' && Number.isSafeInteger(Math.round(amount * 100)) && amount >= 49 ? Math.round(amount * 100) : null)
      : planAmountPaise(planId);
    if (amountPaise === null) {
      return new Response(JSON.stringify({ error: 'Invalid plan or amount.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const amountRupees = amountPaise / 100;

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    const razorpayKeyId = Deno.env.get('RAZORPAY_KEY_ID')
    const razorpayKeySecret = Deno.env.get('RAZORPAY_KEY_SECRET')

    if (!razorpayKeyId || !razorpayKeySecret) {
      throw new Error('Payment service not configured')
    }

    const orderData = {
      amount: amountPaise,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
      payment_capture: 1,
      notes: {
        planId: planId || '',
        name: name,
        email: accountEmail,
        userId: caller.id,
        phone: phone || '',
        paymentMethod: paymentMethod || 'card'
      }
    }

    const auth = btoa(`${razorpayKeyId}:${razorpayKeySecret}`)
    
    const razorpayResponse = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    })

    if (!razorpayResponse.ok) {
      console.error('Razorpay API error:', await razorpayResponse.text());
      throw new Error('Payment order creation failed')
    }

    const razorpayOrder = await razorpayResponse.json()

    const userId = caller.id

    if (userId) {
      await supabase
        .from('payments')
        .insert({
          user_id: userId,
          order_id: razorpayOrder.id,
          amount: amountRupees,
          currency: 'INR',
          status: 'pending',
          plan_id: planId || 'consultation',
          payment_method: paymentMethod || 'upi'
        })
    }

    if (userId) {
      const consultationData = {
        user_id: userId,
        name: name,
          email: accountEmail,
        phone: phone,
        concerns: `Payment for ${planId} plan`,
        status: 'payment_pending',
        session_type: 'ai_counselor',
        scheduled_date: new Date().toISOString().split('T')[0],
        scheduled_time: '09:00:00',
        notes: JSON.stringify({
          razorpayOrderId: razorpayOrder.id,
          amount: amountRupees,
          currency: 'INR',
          paymentMethod: paymentMethod,
          planId: planId
        })
      }

      const { error: dbError } = await supabase
        .from('consultations')
        .insert(consultationData)

      if (dbError) {
        console.error('Database error:', dbError)
      }
    }

    return new Response(
      JSON.stringify({
        orderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        keyId: razorpayKeyId,
        name: 'WellMindAI',
        description: `Payment for ${planId} plan`,
        prefill: { name, email: accountEmail, contact: phone || '' },
        theme: { color: '#10B981' },
        upiOptions: { vpa: 'mindwellai@paytm', flow: 'intent' },
        method: { upi: true, card: true, netbanking: true, wallet: true, emi: false, paylater: false }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Payment creation error:', error)
    return new Response(
      JSON.stringify({ error: 'Payment processing failed. Please try again.' }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
