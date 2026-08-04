import { NextResponse } from "next/server";
import { resources } from "@/lib/data";

export async function GET() {
  return NextResponse.json({
    data: resources,
    schema: ["id", "title", "type", "category", "fileUrl", "isPremium"],
    storage: "Cloudinary compatible"
  });
}
