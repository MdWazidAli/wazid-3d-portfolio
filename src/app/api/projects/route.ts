import { NextResponse } from "next/server";
import { getPortfolioProjects } from "@/lib/github-sync";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getPortfolioProjects();
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("GET /api/projects error:", error);
    return NextResponse.json(
      { error: "Failed to load portfolio projects." },
      { status: 500 }
    );
  }
}
