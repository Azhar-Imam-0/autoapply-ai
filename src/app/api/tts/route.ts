import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_TOTAL_CHARACTERS = 10000;
const MAX_CHUNK_CHARACTERS = 2300;

function splitText(text: string): string[] {
  const sentences = text.replace(/\r/g, "").split(/(?<=[.!?।])\s+/u).filter(Boolean);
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
    } else {
      current = candidate;
    }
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
        catch { /* The middleware refreshes session cookies when needed. */ }
      },
    },
  });
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return NextResponse.json({ error: "Please sign in to generate lesson audio." }, { status: 401 });
  }

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Shreya voice is ready in AutoApply AI, but SARVAM_API_KEY is not configured. Add it as a server-only environment variable in Vercel. No audio has been generated." },
      { status: 503 }
    );
  }

  let body: { text?: unknown };
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 }); }

  if (typeof body.text !== "string" || !body.text.trim()) {
    return NextResponse.json({ error: "Provide lesson transcript text." }, { status: 400 });
  }
  const text = body.text.trim();
  if (text.length > MAX_TOTAL_CHARACTERS) {
    return NextResponse.json({ error: `This lesson has ${text.length.toLocaleString()} characters. The current safety limit is ${MAX_TOTAL_CHARACTERS.toLocaleString()} characters per generation to control API costs.` }, { status: 413 });
  }

  const chunks = splitText(text);
  const audioSegments: string[] = [];
  for (let index = 0; index < chunks.length; index++) {
    const upstream = await fetch("https://api.sarvam.ai/text-to-speech", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-subscription-key": apiKey,
      },
      body: JSON.stringify({
        text: chunks[index],
        language_code: "hi-IN",
        model: "bulbul:v4-flash",
        speaker: "shreya_hi_conversational",
        pace: 0.92,
        speech_sample_rate: 24000,
        output_audio_codec: "mp3",
        enable_preprocessing: true,
      }),
      cache: "no-store",
    });

    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = payload?.error?.message || payload?.message || `Sarvam returned HTTP ${upstream.status}.`;
      return NextResponse.json({ error: `Audio generation stopped at part ${index + 1}: ${message}` }, { status: upstream.status === 429 ? 429 : 502 });
    }
    const audio = payload?.audios?.[0];
    if (typeof audio !== "string" || !audio) {
      return NextResponse.json({ error: `Sarvam returned no audio for part ${index + 1}.` }, { status: 502 });
    }
    audioSegments.push("data:audio/mpeg;base64," + audio);
  }

  return NextResponse.json({
    audioSegments,
    speaker: "shreya_hi_conversational",
    model: "bulbul:v4-flash",
    pace: 0.92,
    characterCount: text.length,
    estimatedCostINR: Math.round((text.length / 1000) * 2 * 100) / 100,
  });
}
