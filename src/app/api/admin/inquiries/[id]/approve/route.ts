import { NextRequest, NextResponse } from "next/server";
import { generateAIReplyDraft } from "@/lib/ai-reply";
import { isAdminAuthenticated } from "@/lib/auth";
import { getLocalInquiries, updateLocalInquiry } from "@/lib/fallback-store";
import { sendVisitorReply } from "@/lib/mailer";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await req.json().catch(() => ({}))) as { replyBody?: string };

  let visitorEmail = "";
  let visitorName = "";
  let subject = "";
  let replyBody = (body.replyBody || "").trim();
  let usePrisma = false;

  if (isDatabaseConfigured()) {
    try {
      const existing = await prisma.inquiry.findUnique({ where: { id } });
      if (existing) {
        usePrisma = true;
        visitorEmail = existing.visitorEmail;
        visitorName = existing.visitorName;
        subject = existing.subject;
        replyBody = replyBody || existing.aiDraftReply;
      }
    } catch (err) {
      console.error("Prisma lookup failed:", err);
    }
  }

  if (!usePrisma) {
    const locals = await getLocalInquiries();
    const existing = locals.find((item) => item.id === id);
    if (!existing) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    visitorEmail = existing.visitorEmail;
    visitorName = existing.visitorName;
    subject = existing.subject;
    replyBody = replyBody || existing.aiDraftReply;
  }

  if (!replyBody) {
    return NextResponse.json(
      { error: "Reply body cannot be empty." },
      { status: 400 }
    );
  }

  const mailResult = await sendVisitorReply({
    to: visitorEmail,
    visitorName,
    subject,
    replyBody,
  });

  if (!mailResult.sent) {
    return NextResponse.json(
      {
        error:
          mailResult.reason ||
          "Failed to deliver email via Gmail SMTP. Check SMTP_APP_PASSWORD.",
      },
      { status: 502 }
    );
  }

  const repliedAt = new Date();
  if (usePrisma) {
    const updated = await prisma.inquiry.update({
      where: { id },
      data: {
        finalReply: replyBody,
        status: "Replied",
        repliedAt,
      },
    });
    return NextResponse.json({
      success: true,
      inquiry: {
        ...updated,
        repliedAt: updated.repliedAt?.toISOString() ?? null,
        createdAt: updated.createdAt.toISOString(),
        updatedAt: updated.updatedAt.toISOString(),
      },
    });
  }

  const updated = await updateLocalInquiry(id, {
    finalReply: replyBody,
    status: "Replied",
    repliedAt: repliedAt.toISOString(),
  });
  return NextResponse.json({ success: true, inquiry: updated });
}

export async function PATCH(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  if (isDatabaseConfigured()) {
    try {
      const existing = await prisma.inquiry.findUnique({ where: { id } });
      if (existing) {
        const ai = await generateAIReplyDraft({
          visitorName: existing.visitorName,
          visitorEmail: existing.visitorEmail,
          subject: existing.subject,
          message: existing.message,
        });
        const updated = await prisma.inquiry.update({
          where: { id },
          data: { aiDraftReply: ai.draft },
        });
        return NextResponse.json({
          success: true,
          provider: ai.provider,
          inquiry: {
            ...updated,
            repliedAt: updated.repliedAt?.toISOString() ?? null,
            createdAt: updated.createdAt.toISOString(),
            updatedAt: updated.updatedAt.toISOString(),
          },
        });
      }
    } catch (err) {
      console.error("Prisma regenerate failed:", err);
    }
  }

  const locals = await getLocalInquiries();
  const existing = locals.find((item) => item.id === id);
  if (!existing) {
    return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
  }

  const ai = await generateAIReplyDraft({
    visitorName: existing.visitorName,
    visitorEmail: existing.visitorEmail,
    subject: existing.subject,
    message: existing.message,
  });
  const updated = await updateLocalInquiry(id, { aiDraftReply: ai.draft });
  return NextResponse.json({
    success: true,
    provider: ai.provider,
    inquiry: updated,
  });
}
