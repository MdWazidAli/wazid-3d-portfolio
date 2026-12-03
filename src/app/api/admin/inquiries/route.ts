import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getLocalInquiries, getLocalSyncLogs } from "@/lib/fallback-store";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dbConfigured = isDatabaseConfigured();
  const smtpConfigured = Boolean(
    (process.env.SMTP_APP_PASSWORD || "").replace(/\s+/g, "").trim()
  );
  const geminiConfigured = Boolean(process.env.GEMINI_API_KEY?.trim());
  const missingKeys: string[] = [];
  if (!dbConfigured) missingKeys.push("DATABASE_URL");
  if (!geminiConfigured) missingKeys.push("GEMINI_API_KEY");
  if (!smtpConfigured) missingKeys.push("SMTP_APP_PASSWORD");

  if (dbConfigured) {
    try {
      const [inquiries, syncLogs] = await Promise.all([
        prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.syncLog.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
      ]);

      return NextResponse.json({
        storageMode: "neon-postgres",
        config: { dbConfigured, smtpConfigured, geminiConfigured, missingKeys },
        inquiries: inquiries.map((inq) => ({
          ...inq,
          repliedAt: inq.repliedAt?.toISOString() ?? null,
          createdAt: inq.createdAt.toISOString(),
          updatedAt: inq.updatedAt.toISOString(),
        })),
        syncLogs: syncLogs.map((log) => ({
          ...log,
          createdAt: log.createdAt.toISOString(),
        })),
      });
    } catch (err) {
      console.error("Prisma admin fetch failed:", err);
    }
  }

  const [inquiries, syncLogs] = await Promise.all([
    getLocalInquiries(),
    getLocalSyncLogs(),
  ]);

  return NextResponse.json({
    storageMode: "local-fallback",
    config: { dbConfigured, smtpConfigured, geminiConfigured, missingKeys },
    inquiries,
    syncLogs,
  });
}
