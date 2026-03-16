import { NextResponse } from "next/server";
import {
  adminMetrics,
  clients,
  executiveMetrics,
  leadFunnel,
  leadSources,
  marketingCampaigns,
  marketSeries,
  salesSeries,
  transactions,
} from "@/lib/data";

export function GET() {
  return NextResponse.json({
    executiveMetrics,
    adminMetrics,
    transactions,
    clients,
    salesSeries,
    marketSeries,
    leadFunnel,
    leadSources,
    marketingCampaigns,
  });
}
