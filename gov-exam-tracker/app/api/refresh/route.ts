import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// The agent is hosted by GitHub Actions. No separate webhook URL or secret
// token is required: the repository workflow uses its built-in GITHUB_TOKEN.
const workflowUrl = "https://github.com/Azhar-Imam-0/autoapply-ai/actions/workflows/gov-exam-official-source-monitor.yml";

export async function GET() {
  return NextResponse.redirect(workflowUrl, 302);
}

export async function POST() {
  return NextResponse.json({
    ok: true,
    workflowUrl,
    message: "Open the workflow page and select Run workflow to start a manual check."
  });
}
