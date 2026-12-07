import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const SignupSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  password: z.string().min(6).max(72),
  phone: z.string().trim().max(30).optional(),
})

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const rawBody = await req.json()
    const parsed = SignupSchema.safeParse(rawBody)

    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: 'Invalid signup details' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const { name, email, password, phone } = parsed.data
    const normalizedEmail = email.trim().toLowerCase()

    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

    if (!supabaseUrl || !serviceRoleKey) {
      throw new Error('Auth service is not configured')
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey)

    const { data: createdUser, error: createError } = await supabase.auth.admin.createUser({
      email: normalizedEmail,
      password,
      email_confirm: true,
      user_metadata: {
        display_name: name,
        phone: phone || '',
      },
    })

    if (createError) {
      if (/already registered|already exists|email.*taken/i.test(createError.message)) {
        return new Response(
          JSON.stringify({ error: 'This email is already registered. Please sign in instead.' }),
          { status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }
      throw createError
    }
    if (!createdUser.user) throw new Error('Unable to create account')
    const userId = createdUser.user.id

    const { data: existingProfile, error: profileLookupError } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', userId)
      .maybeSingle()

    if (profileLookupError) {
      throw profileLookupError
    }

    if (existingProfile) {
      const { error: profileUpdateError } = await supabase
        .from('profiles')
        .update({
          display_name: name,
          email: normalizedEmail,
        })
        .eq('id', existingProfile.id)

      if (profileUpdateError) {
        throw profileUpdateError
      }
    } else {
      const { error: profileInsertError } = await supabase
        .from('profiles')
        .insert({
          user_id: userId,
          display_name: name,
          email: normalizedEmail,
        })

      if (profileInsertError) {
        throw profileInsertError
      }
    }

    // Auto-create free subscription for new users
    const { data: existingSub } = await supabase
      .from('subscriptions')
      .select('id')
      .eq('user_id', userId)
      .maybeSingle()

    if (!existingSub) {
      await supabase
        .from('subscriptions')
        .insert({
          user_id: userId,
          plan_id: 'free',
          status: 'active',
          sessions_remaining: 2,
          current_period_start: new Date().toISOString(),
          current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        })
    }

    return new Response(
      JSON.stringify({
        success: true,
        mode: 'created',
        message: 'Account created successfully.',
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    console.error('Direct signup error:', error)

    const message = error instanceof Error ? error.message : 'Unable to create account right now'

    return new Response(
      JSON.stringify({ error: message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
