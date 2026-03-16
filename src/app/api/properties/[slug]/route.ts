import { NextResponse } from "next/server";
import { getAgentById, getOfficeById, getPropertyBySlug } from "@/lib/data";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }

  return NextResponse.json({
    data: {
      ...property,
      agent: getAgentById(property.agentId),
      office: getOfficeById(property.officeId),
    },
  });
}
