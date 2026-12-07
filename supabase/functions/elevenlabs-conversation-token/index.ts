// Issues an ElevenLabs Conversational AI WebRTC token (preferred) and signed URL (fallback)
// for the WellMindAI phone counselor. Default agent = Dr. Aria; override with body.agentId.
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { getVerifiedCaller, hasActivePaidSubscription } from '../_shared/security.ts';

const DEFAULT_AGENT_ID = 'agent_3701kcf6zw0hehhsgg51jn1z9z7p';
const ALLOWED_AGENT_IDS = new Set([
  DEFAULT_AGENT_ID,
  'agent_4601kcc8ngyceh1vpfdm3vsrq1j0',
]);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const caller = await getVerifiedCaller(req);
    if (!caller) {
      return new Response(JSON.stringify({ error: 'Please sign in to start a voice session.' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    if (!await hasActivePaidSubscription(caller.id)) {
      return new Response(JSON.stringify({ error: 'An active subscription is required for voice sessions.' }), {
        status: 402,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const apiKey = Deno.env.get('ELEVENLABS_API_KEY');
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'ELEVENLABS_API_KEY not configured' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    let agentId = DEFAULT_AGENT_ID;
    try {
      const body = await req.json();
      if (typeof body?.agentId === 'string' && ALLOWED_AGENT_IDS.has(body.agentId)) agentId = body.agentId;
    } catch { /* empty body ok */ }

    // Prefer WebRTC token (more stable, fewer drops than WebSocket).
    const tokenRes = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation/token?agent_id=${agentId}`,
      { headers: { 'xi-api-key': apiKey } },
    );

    if (tokenRes.ok) {
      const { token } = await tokenRes.json();
      return new Response(JSON.stringify({ token, agentId, connectionType: 'webrtc' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      });
    }

    // Fallback to signed URL (WebSocket) if token endpoint refuses.
    const sigRes = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation/get-signed-url?agent_id=${agentId}`,
      { headers: { 'xi-api-key': apiKey } },
    );

    if (!sigRes.ok) {
      const text = await sigRes.text();
      return new Response(JSON.stringify({ error: `ElevenLabs: ${sigRes.status} ${text}` }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { signed_url } = await sigRes.json();
    return new Response(JSON.stringify({ signedUrl: signed_url, agentId, connectionType: 'websocket' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : 'unknown' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
