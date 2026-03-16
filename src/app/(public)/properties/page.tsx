import type { Metadata } from "next";
import { PropertyExplorer } from "@/components/property-explorer";
import { SectionHeading } from "@/components/ui/section-heading";
import { properties } from "@/lib/data";

export const metadata: Metadata = {
  title: "Properties",
  description: "Explore listings for buying, selling, renting, and leasing across the TRINIX Estates network.",
};

export default function PropertiesPage() {
  return (
    <main className="shell py-14 md:py-20">
      <SectionHeading
        eyebrow="Property search"
        title="Search listings with filters, saveable criteria, and map-ready geospatial context"
        description="This listing experience is prepared for MLS/IDX ingestion, buyer alerts, favorites, side-by-side comparison, and lead capture into the CRM."
      />
      <div className="mt-10">
        <PropertyExplorer properties={properties} />
      </div>
    </main>
  );
}
