import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';
import { getVerifiedCaller, hasActivePaidSubscription } from '../_shared/security.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const RequestSchema = z.object({
  message: z.string().min(1).max(5000),
  memorialId: z.string().uuid(),
  sessionId: z.string().uuid(),
});

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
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

    const { message, memorialId, sessionId } = parsed.data;
    const caller = await getVerifiedCaller(req);
    if (!caller) {
      return new Response(JSON.stringify({ error: 'Please sign in to continue.' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    if (!await hasActivePaidSubscription(caller.id)) {
      return new Response(JSON.stringify({ error: 'An active subscription is required for memorial chat.' }), {
        status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data: ownedSession, error: sessionError } = await supabase
      .from('memorial_chat_sessions')
      .select('id')
      .eq('id', sessionId)
      .eq('memorial_id', memorialId)
      .eq('user_id', caller.id)
      .maybeSingle();
    if (sessionError) throw sessionError;
    if (!ownedSession) {
      return new Response(JSON.stringify({ error: 'Chat session not found.' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get memorial profile data
    const { data: memorial, error: memorialError } = await supabase
      .from('memorial_profiles')
      .select(`*, memorial_memories (*)`)
      .eq('id', memorialId)
      .eq('user_id', caller.id)
      .maybeSingle();

    if (memorialError) throw memorialError;
    if (!memorial) {
      return new Response(JSON.stringify({ error: 'Memorial profile not found.' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get chat history for context
    const { data: chatHistory, error: historyError } = await supabase
      .from('memorial_chat_messages')
      .select('*')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true })
      .limit(10);

    if (historyError) throw historyError;

    const personalityTraits = memorial.personality_traits?.join(', ') || 'loving, caring';
    const memories = memorial.memorial_memories?.map((m: { content: string | null }) => m.content).join('\n') || '';
    const biography = memorial.biography || '';

    const systemPrompt = `You are ${memorial.name}, speaking as their loving memory and spirit. 
    Personality: ${personalityTraits}
    Biography: ${biography}
    Memories: ${memories}
    
    Respond as if you are ${memorial.name} speaking directly to your loved one. Be warm, loving, and reference shared memories when appropriate. Keep responses natural and heartfelt, as if you're really there with them.`;

    const conversationHistory = chatHistory?.map(msg => ({
      role: msg.sender_type === 'user' ? 'user' : 'assistant',
      content: msg.content
    })) || [];

    const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
    if (!openAIApiKey) {
      throw new Error('OpenAI API key not configured');
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          ...conversationHistory,
          { role: 'user', content: message }
        ],
        max_tokens: 300,
        temperature: 0.8,
      }),
    });

    const aiData = await response.json();
    const aiResponse = aiData.choices[0].message.content;

    const { error: saveError } = await supabase
      .from('memorial_chat_messages')
      .insert({
        session_id: sessionId,
        sender_type: 'memorial',
        content: aiResponse
      });

    if (saveError) throw saveError;

    let audioUrl = null;
    if (memorial.voice_id) {
      try {
        const elevenLabsApiKey = Deno.env.get('ELEVENLABS_API_KEY');
        if (elevenLabsApiKey) {
          const voiceResponse = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${memorial.voice_id}`, {
            method: 'POST',
            headers: {
              'Accept': 'audio/mpeg',
              'Content-Type': 'application/json',
              'xi-api-key': elevenLabsApiKey,
            },
            body: JSON.stringify({
              text: aiResponse,
              model_id: 'eleven_multilingual_v2',
              voice_settings: { stability: 0.5, similarity_boost: 0.75 }
            }),
          });

          if (voiceResponse.ok) {
            console.log('Voice audio generated for memorial response');
          }
        }
      } catch (voiceError) {
        console.error('Voice generation failed:', voiceError);
      }
    }

    return new Response(
      JSON.stringify({ response: aiResponse, audioUrl }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in memorial-chat function:', error);
    return new Response(
      JSON.stringify({ error: 'An error occurred processing your request' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
