import type { MetadataRoute } from "next";
import { properties } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://trinix-estates.example";

  return [
    "",
    "/properties",
    "/agents",
    "/offices",
    "/resources",
    "/documentation",
    "/account",
    "/portal/admin",
    "/portal/agent",
    "/portal/analytics",
    ...properties.map((property) => `/properties/${property.slug}`),
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date("2026-03-06"),
  }));
}
