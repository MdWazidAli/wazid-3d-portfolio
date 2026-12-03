import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { syncProjectsFromGitHub } from "@/lib/github-sync";

export const dynamic = "force-dynamic";

function verifyGitHubSignature(
  payload: string,
  signatureHeader: string | null
): boolean {
  const secret = process.env.GITHUB_WEBHOOK_SECRET?.trim();
  if (!secret) return true; // Allow if webhook secret is not configured
  if (!signatureHeader || !signatureHeader.startsWith("sha256=")) return false;

  const expected =
    "sha256=" +
    crypto.createHmac("sha256", secret).update(payload).digest("hex");

  const a = Buffer.from(signatureHeader);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function GET(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET?.trim();
  if (cronSecret) {
    const authHeader = req.headers.get("authorization");
    const isCronHeader = authHeader === `Bearer ${cronSecret}`;
    const isSameOrigin = req.headers.get("sec-fetch-site") === "same-origin";
    if (!isCronHeader && !isSameOrigin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  try {
    const trigger = req.headers.get("x-vercel-cron") ? "vercel-cron" : "api-get";
    const result = await syncProjectsFromGitHub(trigger);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("GET /api/sync-projects error:", error);
    return NextResponse.json(
      { error: "Project sync failed." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const ghEvent = req.headers.get("x-github-event");
    const ghSig = req.headers.get("x-hub-signature-256");

    if (ghEvent && !verifyGitHubSignature(rawBody, ghSig)) {
      return NextResponse.json(
        { error: "Invalid GitHub webhook signature." },
        { status: 401 }
      );
    }

    const trigger = ghEvent ? `github-webhook:${ghEvent}` : "manual-sync";
    const result = await syncProjectsFromGitHub(trigger);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("POST /api/sync-projects error:", error);
    return NextResponse.json(
      { error: "Project sync failed." },
      { status: 500 }
    );
  }
}
