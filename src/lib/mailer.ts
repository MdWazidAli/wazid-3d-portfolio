import nodemailer from "nodemailer";
import { PERSONAL_INFO } from "./portfolio-data";

function getTransporter() {
  const user = (process.env.SMTP_EMAIL || PERSONAL_INFO.email).trim();
  const pass = (process.env.SMTP_APP_PASSWORD || "").replace(/\s+/g, "").trim();

  if (!user || !pass) {
    return null;
  }

  return {
    user,
    transporter: nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user,
        pass,
      },
    }),
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendOwnerNotification(params: {
  visitorName: string;
  visitorEmail: string;
  subject: string;
  message: string;
  aiDraftReply: string;
  inquiryId: string;
}): Promise<{ sent: boolean; reason?: string }> {
  const mailer = getTransporter();
  if (!mailer) {
    return {
      sent: false,
      reason:
        "SMTP_APP_PASSWORD is missing in .env. Add your Gmail App Password to enable instant notifications to mdwazidali01.cse@gmail.com.",
    };
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/$/,
    ""
  );

  try {
    await mailer.transporter.sendMail({
      from: `"WAZID.DEV Portfolio" <${mailer.user}>`,
      to: PERSONAL_INFO.email,
      replyTo: params.visitorEmail,
      subject: `[Portfolio Inquiry] ${params.subject} — from ${params.visitorName}`,
      text: `New Portfolio Inquiry (#${params.inquiryId})

From: ${params.visitorName} <${params.visitorEmail}>
Subject: ${params.subject}

Message:
${params.message}

---
AI-Generated Draft Reply (ready for 1-click approval in /admin):
${params.aiDraftReply}

Review & Approve here: ${siteUrl}/admin
`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; background:#09090B; color:#F4F4F5; padding:24px; border-radius:12px; border:1px solid #27272A;">
          <h2 style="color:#00F5D4; margin-top:0;">New Portfolio Inquiry</h2>
          <p><strong>From:</strong> ${escapeHtml(params.visitorName)} (${escapeHtml(params.visitorEmail)})</p>
          <p><strong>Subject:</strong> ${escapeHtml(params.subject)}</p>
          <div style="background:#18181B; padding:16px; border-radius:8px; border-left:3px solid #00F5D4; margin:16px 0; white-space:pre-wrap;">${escapeHtml(params.message)}</div>
          <h3 style="color:#C084FC; margin-bottom:8px;">Gemini AI Draft Reply</h3>
          <div style="background:#18181B; padding:16px; border-radius:8px; border-left:3px solid #7B2CBF; white-space:pre-wrap;">${escapeHtml(params.aiDraftReply)}</div>
          <p style="margin-top:20px;">
            <a href="${siteUrl}/admin" style="display:inline-block; background:#00F5D4; color:#09090B; font-weight:700; text-decoration:none; padding:10px 18px; border-radius:8px;">
              Open /admin to Approve &amp; Send
            </a>
          </p>
        </div>
      `,
    });

    return { sent: true };
  } catch (error) {
    console.error("Failed to send owner notification:", error);
    return {
      sent: false,
      reason: error instanceof Error ? error.message : "SMTP error",
    };
  }
}

export async function sendVisitorReply(params: {
  to: string;
  visitorName: string;
  subject: string;
  replyBody: string;
}): Promise<{ sent: boolean; reason?: string }> {
  const mailer = getTransporter();
  if (!mailer) {
    return {
      sent: false,
      reason:
        "SMTP_APP_PASSWORD is missing in environment variables. Configure Gmail App Password to send live emails.",
    };
  }

  try {
    await mailer.transporter.sendMail({
      from: `"${PERSONAL_INFO.name}" <${mailer.user}>`,
      to: params.to,
      replyTo: PERSONAL_INFO.email,
      subject: params.subject.startsWith("Re:")
        ? params.subject
        : `Re: ${params.subject}`,
      text: params.replyBody,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; color:#18181B; line-height:1.65; max-width:640px;">
          <div style="white-space:pre-wrap;">${escapeHtml(params.replyBody)}</div>
          <hr style="border:none; border-top:1px solid #E4E4E7; margin:24px 0;" />
          <p style="font-size:13px; color:#52525B;">
            <strong>${PERSONAL_INFO.name}</strong> &bull; ${PERSONAL_INFO.role}<br />
            <a href="${PERSONAL_INFO.linkedinUrl}" style="color:#0EA5E9;">LinkedIn</a> &bull;
            <a href="${PERSONAL_INFO.githubUrl}" style="color:#0EA5E9;">GitHub</a> &bull;
            WhatsApp: ${PERSONAL_INFO.phone}
          </p>
        </div>
      `,
    });

    return { sent: true };
  } catch (error) {
    console.error("Failed to send visitor reply:", error);
    return {
      sent: false,
      reason: error instanceof Error ? error.message : "SMTP delivery failed",
    };
  }
}
