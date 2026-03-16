import { NextResponse } from "next/server";
import { agents } from "@/lib/data";

export function GET() {
  return NextResponse.json({
    count: agents.length,
    data: agents,
  });
}
