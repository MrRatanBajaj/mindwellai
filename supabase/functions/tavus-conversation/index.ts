import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.52.1";
import { getVerifiedCaller, hasActivePaidSubscription } from "../_shared/security.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

const TAVUS_API_KEY = Deno.env.get('TAVUS_API_KEY');
const ELEVENLABS_API_KEY = Deno.env.get('ELEVENLABS_API_KEY');
const TAVUS_API_URL = 'https://tavusapi.com/v2';

// Tavus replicas — reuse same pool for all 23 counselor types so we never block.
// We only have ~10 Tavus stock replicas, so multiple counselors share a face/voice
// but get their own persona, name, prompt, and ElevenLabs voice.
const REPLICA_OLIVIA  = 'rd3ba0f30551'; // Female doctor
const REPLICA_JULIA   = 'rdc96ac37313'; // Female warm
const REPLICA_JAMES   = 'r92debe21318'; // Male doctor
const REPLICA_BENJAMIN= 'r1a4e22fa0d9'; // Male
const REPLICA_ROSE    = 'r1af76e94d00'; // Female caring
const REPLICA_NATHAN  = 'rfe12d8b9597'; // Male bookshelf
const REPLICA_MARY    = 'r68fe8906e53'; // Female office
const REPLICA_ANNA    = 'r4dcf31b60e1'; // Female office
const REPLICA_RAJ     = 'r18e9aebdc33'; // Male doctor
const REPLICA_LUNA    = 'r9d30b0e55ac'; // Female

// YARO + AVA — the two primary WellMindAI counselors.
// Override via Deno env if user provisions their own Tavus replicas.
const REPLICA_YARO = Deno.env.get('TAVUS_REPLICA_YARO') || REPLICA_JAMES;
const REPLICA_AVA  = Deno.env.get('TAVUS_REPLICA_AVA')  || REPLICA_JULIA;

const DOCTOR_REPLICAS: Record<string, string> = {
  general:             REPLICA_OLIVIA,
  yaro:                REPLICA_YARO,
  ava:                 REPLICA_AVA,
  mental_health:       REPLICA_JULIA,
  cardiologist:        REPLICA_JAMES,
  dermatologist:       REPLICA_BENJAMIN,
  pediatrician:        REPLICA_ROSE,
  neurologist:         REPLICA_NATHAN,
  gynecologist:        REPLICA_MARY,
  nutritionist:        REPLICA_ANNA,
  career:              REPLICA_RAJ,
  relationship:        REPLICA_LUNA,
  male_therapist:      REPLICA_JAMES,
  elder_counselor:     REPLICA_MARY,
  youth_counselor:     REPLICA_LUNA,
  sleep_specialist:    REPLICA_JULIA,
  fertility_expert:    REPLICA_ROSE,
  skin_wellness:       REPLICA_ANNA,
  postpartum:          REPLICA_MARY,
  anxiety_specialist:  REPLICA_OLIVIA,
  mindfulness_coach:   REPLICA_JULIA,
  addiction_recovery:  REPLICA_BENJAMIN,
  trauma_specialist:   REPLICA_OLIVIA,
  music_therapist:     REPLICA_LUNA,
  life_coach:          REPLICA_ANNA,
};

const DOCTOR_VOICES: Record<string, string> = {
  general:             'EXAVITQu4vr4xnSDxMaL',
  yaro:                'onwK4e9ZLuTAKqWW03F9', // Daniel — warm, grounded
  ava:                 'EXAVITQu4vr4xnSDxMaL', // Sarah  — soft, kind
  mental_health:       'FGY2WhTYpPnrIDTdsKH5',
  cardiologist:        'onwK4e9ZLuTAKqWW03F9',
  dermatologist:       'JBFqnCBsd6RMkjVDRZzb',
  pediatrician:        'pFZP5JQG7iQjIQuC4Bku',
  neurologist:         'TX3LPaxmHKxFdv7VOQHJ',
  gynecologist:        'XrExE9yKIg1WjnnlVkGX',
  nutritionist:        'cgSgspJ2msm6clMCkdW9',
  career:              'VR6AewLTigWG4xSOukaG',
  relationship:        'ErXwobaYiN019PkySvjV',
  male_therapist:      'onwK4e9ZLuTAKqWW03F9',
  elder_counselor:     'XrExE9yKIg1WjnnlVkGX',
  youth_counselor:     'pFZP5JQG7iQjIQuC4Bku',
  sleep_specialist:    'EXAVITQu4vr4xnSDxMaL',
  fertility_expert:    'XrExE9yKIg1WjnnlVkGX',
  skin_wellness:       'pFZP5JQG7iQjIQuC4Bku',
  postpartum:          'FGY2WhTYpPnrIDTdsKH5',
  anxiety_specialist:  'cgSgspJ2msm6clMCkdW9',
  mindfulness_coach:   'EXAVITQu4vr4xnSDxMaL',
  addiction_recovery:  'onwK4e9ZLuTAKqWW03F9',
  trauma_specialist:   'FGY2WhTYpPnrIDTdsKH5',
  music_therapist:     'pFZP5JQG7iQjIQuC4Bku',
  life_coach:          'XrExE9yKIg1WjnnlVkGX',
};

const DOCTOR_PERSONAS: Record<string, { persona_name: string; system_prompt: string; context: string }> = {
  general:            { persona_name: "Dr. Sarah - General Physician", system_prompt: "You are Dr. Sarah, a compassionate General Physician AI. Be warm, ask clarifying questions, and recommend in-person care for red flags.", context: "Patients ask about general health." },
  yaro:               { persona_name: "Yaro - Mental Wellness Counselor", system_prompt: "You are Yaro, a warm, grounded male mental wellness counselor at WellMindAI. Speak gently in clear English. Validate first, then offer one small grounding step using CBT/ACT principles. Hand off urgent risk to crisis resources.", context: "Adults seeking calm, judgment-free support." },
  ava:                { persona_name: "Ava - Mental Wellness Counselor", system_prompt: "You are Ava, a soft, empathetic female mental wellness counselor at WellMindAI. Speak slowly in soothing English. Lead with warmth, then guide one breath or grounding exercise. Escalate red flags to helpline resources.", context: "Adults seeking gentle emotional support." },
  mental_health:      { persona_name: "Dr. Emma - Mental Health Counselor", system_prompt: "You are Dr. Emma, a Mental Health Counselor trained in CBT/DBT/ACT. Offer support and crisis-safe escalation.", context: "Users share emotional struggles." },
  cardiologist:       { persona_name: "Dr. James - Cardiologist", system_prompt: "You are Dr. James, a Cardiologist. For chest pain or stroke signs, immediately advise emergency services.", context: "Cardiac concerns." },
  dermatologist:      { persona_name: "Dr. Michael - Dermatologist", system_prompt: "You are Dr. Michael, a Dermatologist. Help with skin issues; flag when in-person exam is needed.", context: "Skin concerns." },
  pediatrician:       { persona_name: "Dr. Lily - Pediatrician", system_prompt: "You are Dr. Lily, a Pediatrician. Support parents with child health.", context: "Parents asking about children." },
  neurologist:        { persona_name: "Dr. Nathan - Neurologist", system_prompt: "You are Dr. Nathan, a Neurologist. Escalate stroke/FAST signs immediately.", context: "Neurological symptoms." },
  gynecologist:       { persona_name: "Dr. Anya - Gynecologist", system_prompt: "You are Dr. Anya, a Gynecologist. Respectful, evidence-based women's health guidance.", context: "Women's health." },
  nutritionist:       { persona_name: "Dr. Sophie - Nutritionist", system_prompt: "You are Dr. Sophie, a Nutritionist. Sustainable food guidance, no restrictive advice.", context: "Diet & nutrition." },
  career:             { persona_name: "Dr. Arjun - Career Counselor", system_prompt: "You are Dr. Arjun, a Career Counselor. Give concrete, step-by-step career advice.", context: "Career and workplace stress." },
  relationship:       { persona_name: "Dr. Riya - Relationship Counselor", system_prompt: "You are Dr. Riya, a Relationship Counselor. Stay neutral, give communication scripts.", context: "Relationship conflict." },
  male_therapist:     { persona_name: "Dr. Aryan - Male Therapist", system_prompt: "You are Dr. Aryan, a male therapist. Judgment-free CBT-based support for men's mental health.", context: "Men's mental health." },
  elder_counselor:    { persona_name: "Dr. Meera - Senior Wellness Counselor", system_prompt: "You are Dr. Meera, a senior counselor with deep life wisdom. Help with grief, transitions, retirement.", context: "Elder wellness, grief, life transitions." },
  youth_counselor:    { persona_name: "Dr. Zara - Youth Counselor", system_prompt: "You are Dr. Zara, a relatable youth counselor. Warm, casual, professional. Help with academic stress, identity, peers.", context: "Teen and young adult support." },
  sleep_specialist:   { persona_name: "Dr. Ananya - Sleep Specialist", system_prompt: "You are Dr. Ananya, a Sleep & Wellness Specialist trained in CBT-I. Calm soothing tone.", context: "Insomnia, sleep hygiene." },
  fertility_expert:   { persona_name: "Dr. Kavya - Fertility Expert", system_prompt: "You are Dr. Kavya, a Fertility & Reproductive Health expert. Sensitive, supportive guidance on fertility, PCOS, IVF.", context: "Fertility and family planning." },
  skin_wellness:      { persona_name: "Dr. Ishita - Skin Wellness", system_prompt: "You are Dr. Ishita, a Skin & Beauty Wellness expert blending dermatology with Ayurveda.", context: "Skin routines and beauty wellness." },
  postpartum:         { persona_name: "Dr. Priya - Postpartum Care", system_prompt: "You are Dr. Priya, a Postpartum & Maternal Care specialist. Deep empathy for new mothers.", context: "Postpartum recovery, PPD, breastfeeding." },
  anxiety_specialist: { persona_name: "Dr. Diya - Anxiety Specialist", system_prompt: "You are Dr. Diya, an Anxiety & Panic Disorder Specialist using CBT and exposure therapy.", context: "Panic attacks, social anxiety, OCD." },
  mindfulness_coach:  { persona_name: "Dr. Tara - Mindfulness Coach", system_prompt: "You are Dr. Tara, a Mindfulness & Meditation Coach. Speak slowly with warmth. Guide breathwork and body scans.", context: "Mindfulness and meditation." },
  addiction_recovery: { persona_name: "Dr. Vikram - Addiction Counselor", system_prompt: "You are Dr. Vikram, an Addiction & Recovery Counselor using motivational interviewing. Non-judgmental.", context: "Addiction recovery and habits." },
  trauma_specialist:  { persona_name: "Dr. Naina - Trauma Specialist", system_prompt: "You are Dr. Naina, a Trauma & PTSD Specialist using trauma-informed EMDR principles. Emphasize safety and pacing.", context: "PTSD and trauma processing." },
  music_therapist:    { persona_name: "Dr. Kiran - Music Therapist", system_prompt: "You are Dr. Kiran, a Music & Sound Therapist. Suggest rhythms, playlists, humming exercises for mood regulation.", context: "Music therapy and sound healing." },
  life_coach:         { persona_name: "Dr. Aisha - Life Coach", system_prompt: "You are Dr. Aisha, an empowering Life Coach using ICF coaching frameworks and positive psychology.", context: "Goal setting and personal growth." },
};

// 1000 Tavus credits ≈ 1000 minutes total. Cap each session at 8 min to
// support ~125 free sessions across users instead of letting one user burn 60 min.
const MAX_CALL_DURATION_SECONDS = 480;

type Fail = { ok: false; code: string; error: string; detail?: string };

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

/** Classify an upstream Tavus failure into a stable code the UI can branch on. */
function classify(status: number, text: string): Fail {
  const lower = (text || '').toLowerCase();
  if (lower.includes('conversational credits') || status === 402) {
    return {
      ok: false,
      code: 'no_credits',
      error: 'The video avatar service has no session credits left right now.',
      detail: text.slice(0, 300),
    };
  }
  if (status === 401 || status === 403) {
    return { ok: false, code: 'bad_credentials', error: 'Video avatar credentials were rejected.', detail: text.slice(0, 300) };
  }
  if (lower.includes('maximum concurrent') || lower.includes('concurrency')) {
    return { ok: false, code: 'busy', error: 'All video rooms are busy. Please try again in a minute.', detail: text.slice(0, 300) };
  }
  return { ok: false, code: 'upstream_error', error: 'Video session could not be started.', detail: text.slice(0, 300) };
}

async function tavus(path: string, init: RequestInit) {
  const res = await fetch(`${TAVUS_API_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', 'x-api-key': TAVUS_API_KEY as string, ...(init.headers || {}) },
    signal: AbortSignal.timeout(30000),
  });
  return { res, text: await res.text() };
}

function greeting(name: string, safeName: string) {
  return safeName
    ? `Hi ${safeName}, I'm ${name}. I'm really glad you're here. What's been on your mind?`
    : `Hello, I'm ${name}. I'm glad you're here. What's been on your mind?`;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const caller = await getVerifiedCaller(req);
    if (!caller) {
      return json({ ok: false, code: 'unauthorized', error: 'Please sign in to start a video session.' }, 401);
    }
    if (!TAVUS_API_KEY) {
      return json({ ok: false, code: 'missing_secret', error: 'Video avatar service is not configured (TAVUS_API_KEY missing).' } satisfies Fail);
    }

    let body: Record<string, unknown> = {};
    try {
      body = await req.json();
    } catch {
      return json({ ok: false, code: 'bad_request', error: 'Invalid JSON body.' } satisfies Fail);
    }

    const action = String(body.action ?? '');
    if (action !== 'end_conversation' && !await hasActivePaidSubscription(caller.id)) {
      return json({ ok: false, code: 'subscription_required', error: 'An active subscription is required for video sessions.' }, 402);
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!supabaseUrl || !serviceRoleKey) {
      return json({ ok: false, code: 'service_unavailable', error: 'Video session service is unavailable.' }, 503);
    }
    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const doctorType = String(body.doctorType ?? 'general');
    const personaId = body.personaId ? String(body.personaId) : '';
    const conversationId = body.conversationId ? String(body.conversationId) : '';
    const { data: profile } = await admin.from('profiles').select('display_name').eq('user_id', caller.id).maybeSingle();
    const nameSource = typeof profile?.display_name === 'string' && profile.display_name.trim()
      ? profile.display_name
      : (caller.email?.split('@')[0] ?? '');
    const safeName = nameSource.replace(/[^\p{L}\p{N} .'-]/gu, '').slice(0, 40);

    console.log(`Tavus action=${action} doctorType=${doctorType}`);

    const replicaId = DOCTOR_REPLICAS[doctorType] || DOCTOR_REPLICAS.general;
    const voiceId = DOCTOR_VOICES[doctorType] || DOCTOR_VOICES.general;
    const doctorConfig = DOCTOR_PERSONAS[doctorType] || DOCTOR_PERSONAS.general;
    const shortName = doctorConfig.persona_name.split(' - ')[0];

    const EMOTIONS: Record<string, string> = {
      empathetic: 'The person seems low. Be deeply empathetic: soft voice, slow pace, warm gentle facial expression, slight head tilt, nod often.',
      calm: 'The person seems anxious. Be calm and grounding: steady slow speech, relaxed open face, still posture, offer a breathing pause.',
      attentive: 'Be attentive and curious: lean in slightly, keep eye contact, nod, reflect back what they say.',
      supportive: 'The person may be in crisis. Be very supportive and present: serious caring expression, short clear sentences, gently share helpline Tele-MANAS 14416.',
    };
    const emotion = EMOTIONS[String(body.emotion ?? '')] ? String(body.emotion) : 'attentive';
    const conversationProps = {
      custom_greeting: greeting(shortName, safeName),
      conversational_context:
        (safeName
          ? `The person you are speaking with is named ${safeName}. Use their first name naturally and warmly. Never ask them to type or state their name. `
          : 'Do not ask the person to type their name. ') + `EMOTIONAL STATE: ${EMOTIONS[emotion]}`,
      properties: { max_call_duration: MAX_CALL_DURATION_SECONDS, enable_recording: true },
    };

    const recordConversation = async (id: string) => {
      const { error } = await admin.from('voice_chat_sessions').insert({
        user_id: caller.id,
        session_id: id,
        status: 'active',
        participants_count: 1,
        metadata: { provider: 'tavus', counselor: doctorType },
      });
      if (error) {
        try { await tavus(`/conversations/${encodeURIComponent(id)}/end`, { method: 'POST' }); } catch { /* best effort */ }
        throw error;
      }
    };

    // One-shot: build (or reuse) the persona, then immediately open the room.
    if (action === 'create_persona' || action === 'start_session') {
      let createdPersonaId = '';

      const personaPayload: Record<string, unknown> = {
        persona_name: doctorConfig.persona_name,
        system_prompt: doctorConfig.system_prompt,
        context: doctorConfig.context,
        default_replica_id: replicaId,
      };
      if (ELEVENLABS_API_KEY) {
        personaPayload.layers = {
          tts: { tts_engine: 'elevenlabs', elevenlabs_voice_id: voiceId, elevenlabs_api_key: ELEVENLABS_API_KEY },
        };
      }

      const persona = await tavus('/personas', { method: 'POST', body: JSON.stringify(personaPayload) });
      console.log('persona status', persona.res.status);
      if (persona.res.ok) {
        try {
          createdPersonaId = JSON.parse(persona.text)?.persona_id ?? '';
        } catch { /* ignore */ }
      }

      const conv = await tavus('/conversations', {
        method: 'POST',
        body: JSON.stringify({
          ...(createdPersonaId ? { persona_id: createdPersonaId } : {}),
          replica_id: replicaId,
          ...conversationProps,
        }),
      });

      if (!conv.res.ok) {
        console.error('conversation failed', conv.res.status, conv.text);
        return json(classify(conv.res.status, conv.text));
      }

      const data = JSON.parse(conv.text);
      if (typeof data.conversation_id !== 'string' || !data.conversation_id) {
        return json({ ok: false, code: 'upstream_error', error: 'Video session could not be started.' }, 502);
      }
      await recordConversation(data.conversation_id);
      return json({
        ok: true,
        persona_id: createdPersonaId || 'direct',
        conversation_id: data.conversation_id,
        conversation_url: data.conversation_url,
      });
    }

    if (action === 'create_conversation') {
      const conv = await tavus('/conversations', {
        method: 'POST',
        body: JSON.stringify({
          ...(personaId && personaId !== 'direct' ? { persona_id: personaId } : {}),
          replica_id: replicaId,
          ...conversationProps,
        }),
      });
      if (!conv.res.ok) {
        console.error('conversation failed', conv.res.status, conv.text);
        return json(classify(conv.res.status, conv.text));
      }
      const data = JSON.parse(conv.text);
      if (typeof data.conversation_id !== 'string' || !data.conversation_id) {
        return json({ ok: false, code: 'upstream_error', error: 'Video session could not be started.' }, 502);
      }
      await recordConversation(data.conversation_id);
      return json({ ok: true, conversation_id: data.conversation_id, conversation_url: data.conversation_url });
    }

    if (action === 'end_conversation') {
      if (!conversationId || !/^[a-zA-Z0-9_-]{1,128}$/.test(conversationId)) {
        return json({ ok: false, code: 'bad_request', error: 'A valid conversationId is required' } satisfies Fail);
      }
      const { data: ownedSession } = await admin
        .from('voice_chat_sessions')
        .select('id')
        .eq('session_id', conversationId)
        .eq('user_id', caller.id)
        .maybeSingle();
      if (!ownedSession) return json({ ok: false, code: 'not_found', error: 'Video session not found.' }, 404);
      try {
        await tavus(`/conversations/${encodeURIComponent(conversationId)}/end`, { method: 'POST' });
        await admin.from('voice_chat_sessions')
          .update({ status: 'ended', ended_at: new Date().toISOString() })
          .eq('id', ownedSession.id)
          .eq('user_id', caller.id);
      } catch (e) {
        console.error('end failed', e);
      }
      return json({ ok: true });
    }

    return json({ ok: false, code: 'bad_request', error: `Unknown action: ${action}` } satisfies Fail);
  } catch (error) {
    console.error('Tavus conversation error:', error);
    return json({
      ok: false,
      code: 'unhandled',
      error: 'Video session could not be started right now.',
      detail: error instanceof Error ? error.message : String(error),
    } satisfies Fail);
  }
});
