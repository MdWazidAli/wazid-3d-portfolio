import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { generateAIReplyDraft } from "@/lib/ai-reply";
import { createLocalInquiry, updateLocalInquiry } from "@/lib/fallback-store";
import { sendOwnerNotification } from "@/lib/mailer";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

interface ContactBody {
  visitorName?: string;
  visitorEmail?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactBody;
    const visitorName = (body.visitorName || "").trim();
    const visitorEmail = (body.visitorEmail || "").trim();
    const subject = (body.subject || "").trim();
    const message = (body.message || "").trim();

    if (!visitorName || !visitorEmail || !subject || !message) {
      return NextResponse.json(
        { error: "All fields (Name, Email, Subject, Message) are required." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(visitorEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 5 || message.length > 4000) {
      return NextResponse.json(
        { error: "Message must be between 5 and 4000 characters." },
        { status: 400 }
      );
    }

    // 1. Generate Gemini AI Draft Reply
    const aiResult = await generateAIReplyDraft({
      visitorName,
      visitorEmail,
      subject,
      message,
    });

    let inquiryId = "";
    let storageMode: "neon-postgres" | "local-fallback" = "local-fallback";

    // 2. Save in Neon PostgreSQL (or fallback store if DB not configured)
    if (isDatabaseConfigured()) {
      try {
        const created = await prisma.inquiry.create({
          data: {
            visitorName,
            visitorEmail,
            subject,
            message,
            aiDraftReply: aiResult.draft,
            status: "Pending",
          },
        });
        inquiryId = created.id;
        storageMode = "neon-postgres";
      } catch (dbErr) {
        console.error("Prisma inquiry create failed, using fallback:", dbErr);
      }
    }

    if (!inquiryId) {
      const now = new Date().toISOString();
      inquiryId = `inq_${crypto.randomUUID().slice(0, 8)}`;
      await createLocalInquiry({
        id: inquiryId,
        visitorName,
        visitorEmail,
        subject,
        message,
        aiDraftReply: aiResult.draft,
        finalReply: null,
        status: "Pending",
        notifiedOwner: false,
        repliedAt: null,
        createdAt: now,
        updatedAt: now,
      });
    }

    // 3. Send instant notification email to MD Wazid Ali
    const notifyResult = await sendOwnerNotification({
      visitorName,
      visitorEmail,
      subject,
      message,
      aiDraftReply: aiResult.draft,
      inquiryId,
    });

    if (notifyResult.sent) {
      if (storageMode === "neon-postgres") {
        await prisma.inquiry.update({
          where: { id: inquiryId },
          data: { notifiedOwner: true },
        });
      } else {
        await updateLocalInquiry(inquiryId, { notifiedOwner: true });
      }
    }

    return NextResponse.json(
      {
        success: true,
        inquiryId,
        storageMode,
        aiProvider: aiResult.provider,
        ownerNotified: notifyResult.sent,
        notifyReason: notifyResult.reason ?? null,
        message: notifyResult.sent
          ? "Inquiry saved! Instant notification & AI reply draft sent to mdwazidali01.cse@gmail.com and queued in /admin."
          : "Inquiry saved & AI draft reply queued in /admin! (Add SMTP_APP_PASSWORD in .env to also send instant Gmail alerts.)",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { error: "Unable to submit your inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
