import { NextResponse } from "next/server";
import { generateDashboard } from "@/app/lib/ai";

export async function POST(req: Request) {
  try {
    const { input } = await req.json();

    if (!input) {
      return NextResponse.json(
        { error: "No input provided" },
        { status: 400 }
      );
    }

    const dashboard = await generateDashboard(input);

    return NextResponse.json({
  title: dashboard.title || "Dashboard",
  kpis: dashboard.kpis || [],
  charts: dashboard.charts || [],
  insights: dashboard.insights || [],
});
  } catch (error) {
    console.error("API ERROR:", error);

    return NextResponse.json(
      { error: "Server failed to generate dashboard" },
      { status: 500 }
    );
  }
}