"use client";

import { useMemo, useState } from "react";
import { MapPreview } from "@/components/map-preview";
import { PropertyCard } from "@/components/property-card";
import { Property } from "@/lib/types";

const intents = ["All", "Buy", "Rent", "Lease"];
const propertyTypes = ["All", "Single Family", "Condo", "Townhome", "Penthouse"];

export function PropertyExplorer({ properties }: { properties: Property[] }) {
  const [intent, setIntent] = useState("All");
  const [type, setType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(9000000);

  const filtered = useMemo(() => {
    return properties.filter((property) => {
      const intentMatch = intent === "All" || property.intent === intent;
      const typeMatch = type === "All" || property.propertyType === type;
      const priceMatch = property.price <= maxPrice;

      return intentMatch && typeMatch && priceMatch;
    });
  }, [intent, maxPrice, properties, type]);

  return (
    <div className="space-y-8">
      <div className="glass rounded-[32px] p-6">
        <div className="grid gap-6 md:grid-cols-3">
          <label className="space-y-2 text-sm font-semibold text-slate-700">
            Intent
            <select
              value={intent}
              onChange={(event) => setIntent(event.target.value)}
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 font-normal outline-none"
            >
              {intents.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="space-y-2 text-sm font-semibold text-slate-700">
            Property type
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 font-normal outline-none"
            >
              {propertyTypes.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="space-y-2 text-sm font-semibold text-slate-700">
            Max price
            <input
              type="range"
              min={5000}
              max={9000000}
              step={5000}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="w-full accent-[var(--accent)]"
            />
            <span className="block text-sm font-normal text-slate-500">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }).format(maxPrice)}
            </span>
          </label>
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
          {filtered.length === 0 ? (
            <div className="glass col-span-full rounded-[28px] p-10 text-center text-slate-600">
              No listings match the current filters.
            </div>
          ) : null}
        </div>
        <div className="space-y-6">
          <MapPreview properties={filtered.length > 0 ? filtered : properties.slice(0, 3)} />
          <div className="glass rounded-[28px] p-6">
            <p className="eyebrow">Search automation</p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-950">Save searches & route leads</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Buyers can save criteria, trigger alerts, and automatically sync inquiries into the CRM with source attribution and SLA tracking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
