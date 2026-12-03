import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteLocalInquiry } from "@/lib/fallback-store";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export async function DELETE(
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
      await prisma.inquiry.delete({ where: { id } });
      return NextResponse.json({ success: true, deleted: id });
    } catch (err) {
      console.error("Prisma inquiry delete failed, trying local store:", err);
    }
  }

  const deletedLocally = await deleteLocalInquiry(id);
  if (!deletedLocally) {
    return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true, deleted: id });
}
