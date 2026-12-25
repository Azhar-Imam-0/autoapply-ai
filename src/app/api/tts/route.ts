import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_TOTAL_CHARACTERS = 10000;
const MAX_CHUNK_CHARACTERS = 2300;

function splitText(text: string): string[] {
  const sentences = text.replace(/\\r/g, "").split(/(?<=[.!?।])\\s+/u).filter(Boolean);
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    if (sentence.length > MAX_CHUNK_CHARACTERS) {
      if (current) { chunks.push(current); current = ""; }
      let remaining = sentence;
      while (remaining.length > MAX_CHUNK_CHARACTERS) {
        let cut = remaining.lastIndexOf(" ", MAX_CHUNK_CHARACTERS);
        if (cut < Math.floor(MAX_CHUNK_CHARACTERS * 0.6)) cut = MAX_CHUNK_CHARACTERS;
        chunks.push(remaining.slice(0, cut).trim());
        remaining = remaining.slice(cut).trim();
      }
      if (remaining) current = remaining;
      continue;
    }
    const candidate = current ? current + " " + sentence : sentence;
    if (candidate.length > MAX_CHUNK_CHARACTERS) {
      if (current) chunks.push(current);
      current = sentence;
    } else current = candidate;
  }
  if (current) chunks.push(current);
  return chunks;
}

export async function POST(request: Request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: "Authentication is not configured for this deployment." }, { status: 503 });
  }
  const cookieStore = cookies();
  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() { return cookieStore.getAll(); },
      setAll(cookiesToSet: Array<{ name: string; value: string; options?: any }>) {
        try { cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)); }
        catch { /* Middleware refreshes session cookies when needed. */ }
      },
    },
  });
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return NextResponse.json({ error: "Please sign in to generate lesson audio." }, { status: 401 });
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  const voiceId = process.env.ELEVENLABS_VOICE_ID;
  if (!apiKey || !voiceId) {
    return NextResponse.json({
      error: "ElevenLabs is selected, but setup is incomplete. Add ELEVENLABS_API_KEY and an API-eligible Indian female voice ID as server-only Vercel environment variables. No audio has been generated."
    }, { status: 503 });
  }

  let body: { text?: unknown };
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 }); }
  if (typeof body.text !== "string" || !body.text.trim()) {
    return NextResponse.json({ error: "Provide lesson transcript text." }, { status: 400 });
  }
  const text = body.text.trim();
  if (text.length > MAX_TOTAL_CHARACTERS) {
    return NextResponse.json({ error: `This lesson has ${text.length.toLocaleString()} characters. The safety limit is ${MAX_TOTAL_CHARACTERS.toLocaleString()} characters per generation to protect your free allowance.` }, { status: 413 });
  }

  const chunks = splitText(text);
  const audioSegments: string[] = [];
  for (let index = 0; index < chunks.length; index++) {
    const upstream = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "xi-api-key": apiKey, "Accept": "audio/mpeg" },
      body: JSON.stringify({
        text: chunks[index],
        model_id: "eleven_multilingual_v2",
        language_code: "hi",
        voice_settings: { stability: 0.55, similarity_boost: 0.75, style: 0.2, use_speaker_boost: true },
      }),
      cache: "no-store",
    });
    if (!upstream.ok) {
      const message = await upstream.text().catch(() => "");
      return NextResponse.json({ error: `ElevenLabs stopped at part ${index + 1} (HTTP ${upstream.status}): ${message.slice(0, 500) || "voice or API request failed"}` }, { status: upstream.status === 429 ? 429 : 502 });
    }
    const bytes = Buffer.from(await upstream.arrayBuffer());
    if (!bytes.length) return NextResponse.json({ error: `ElevenLabs returned no audio for part ${index + 1}.` }, { status: 502 });
    audioSegments.push("data:audio/mpeg;base64," + bytes.toString("base64"));
  }

  return NextResponse.json({
    audioSegments,
    provider: "ElevenLabs",
    model: "eleven_multilingual_v2",
    voiceId,
    characterCount: text.length,
    freeAllowanceNote: "ElevenLabs Free API allowance is limited; generation is user-triggered only.",
  });
}
