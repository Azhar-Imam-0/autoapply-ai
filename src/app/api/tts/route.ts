import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_TOTAL_CHARACTERS = 10000;
const MAX_CHUNK_CHARACTERS = 1800;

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

  let workerUrl = process.env.MITHI_TTS_URL || "";
  while (workerUrl.endsWith("/")) workerUrl = workerUrl.slice(0, -1);
  const workerToken = process.env.MITHI_TTS_TOKEN;
  if (!workerUrl || !workerToken) {
    return NextResponse.json({
      error: "The free local Hindi voice worker is not connected yet. Start the Mithi worker on your Windows PC and configure MITHI_TTS_URL and MITHI_TTS_TOKEN in Vercel. No paid voice API is used."
    }, { status: 503 });
  }

  let body: { text?: unknown; voice?: unknown };
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 }); }
  if (typeof body.text !== "string" || !body.text.trim()) {
    return NextResponse.json({ error: "Provide lesson transcript text." }, { status: 400 });
  }
  const text = body.text.trim();
  if (text.length > MAX_TOTAL_CHARACTERS) {
    return NextResponse.json({ error: `This lesson has ${text.length.toLocaleString()} characters. The safety limit is ${MAX_TOTAL_CHARACTERS.toLocaleString()} characters per generation.` }, { status: 413 });
  }
  const allowedVoices = ["charvi", "ahana", "vaidehi", "malini", "jahnavi"];
  const voice = typeof body.voice === "string" && allowedVoices.includes(body.voice) ? body.voice : (process.env.MITHI_DEFAULT_VOICE || "charvi");
  const chunks = splitText(text);
  const audioSegments: string[] = [];

  for (let index = 0; index < chunks.length; index++) {
    let upstream: Response;
    try {
      upstream = await fetch(workerUrl + "/synthesize", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Worker-Token": workerToken },
        body: JSON.stringify({ text: chunks[index], voice, lang: "hi" }),
        cache: "no-store",
        signal: AbortSignal.timeout(55000),
      });
    } catch {
      return NextResponse.json({ error: "Cannot reach your Mithi worker. Check that your Windows worker and secure tunnel are running." }, { status: 502 });
    }
    if (!upstream.ok) {
      const details = await upstream.text().catch(() => "");
      return NextResponse.json({ error: `Mithi worker failed on part ${index + 1} (HTTP ${upstream.status}): ${details.slice(0, 350)}` }, { status: 502 });
    }
    const payload = await upstream.json().catch(() => null);
    if (!payload || typeof payload.audio_base64 !== "string" || !payload.audio_base64) {
      return NextResponse.json({ error: `Mithi worker returned no audio for part ${index + 1}.` }, { status: 502 });
    }
    audioSegments.push("data:audio/wav;base64," + payload.audio_base64);
  }

  return NextResponse.json({
    audioSegments,
    provider: "Mithi v2 Flash (self-hosted)",
    voice,
    format: "wav",
    sampleRate: 24000,
    characterCount: text.length,
    paidApiUsed: false,
  });
}
