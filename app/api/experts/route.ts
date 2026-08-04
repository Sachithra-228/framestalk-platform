import { NextResponse } from "next/server";
import { experts } from "@/lib/data";

export async function GET() {
  return NextResponse.json({
    data: experts,
    schema: ["id", "name", "role", "biography", "image", "interviewVideo", "category"],
    storage: "Cloudinary compatible",
    database: "PostgreSQL ready"
  });
}
