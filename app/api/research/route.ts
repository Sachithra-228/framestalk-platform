import { NextResponse } from "next/server";
import { researchCards } from "@/lib/data";

export async function GET() {
  return NextResponse.json({
    data: researchCards,
    schema: ["id", "title", "summary", "methodology", "findings", "conclusion", "language"],
    database: "PostgreSQL ready"
  });
}
