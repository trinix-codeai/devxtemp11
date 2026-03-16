import { NextResponse } from "next/server";
import { properties } from "@/lib/data";

export function GET() {
  return NextResponse.json({
    count: properties.length,
    data: properties,
  });
}
