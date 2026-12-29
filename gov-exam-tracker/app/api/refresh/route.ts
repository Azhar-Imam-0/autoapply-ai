import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const webhookUrl = process.env.GOV_EXAM_AGENT_WEBHOOK_URL;
  const webhookToken = process.env.GOV_EXAM_AGENT_WEBHOOK_TOKEN;

  if (!webhookUrl) {
    return NextResponse.json(
      { error: "Manual refresh is not connected yet. Configure GOV_EXAM_AGENT_WEBHOOK_URL in the GovExamTracker Vercel project." },
      { status: 503 }
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(webhookUrl);
  } catch {
    return NextResponse.json({ error: "The refresh agent URL is invalid." }, { status: 500 });
  }
  if (parsedUrl.protocol !== "https:") {
    return NextResponse.json({ error: "The refresh agent must use HTTPS." }, { status: 500 });
  }

  try {
    const response = await fetch(parsedUrl.toString(), {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(webhookToken ? { authorization: `Bearer ${webhookToken}` } : {}),
      },
      body: JSON.stringify({ source: "govexamtracker-manual-button", requestedAt: new Date().toISOString() }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      return NextResponse.json({ error: `Refresh agent returned HTTP ${response.status}.` }, { status: 502 });
    }
    return NextResponse.json({ ok: true, message: "Refresh agent started successfully." });
  } catch {
    return NextResponse.json({ error: "Could not reach the refresh agent. Please try again." }, { status: 502 });
  }
}
