import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Property } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="glass overflow-hidden rounded-[32px]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition duration-500 hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex gap-2">
          <Badge tone="dark">{property.status}</Badge>
          <Badge tone="accent">{property.intent}</Badge>
        </div>
      </div>
      <div className="space-y-4 p-6">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
            {property.neighborhood} · {property.city}
          </p>
          <Link href={`/properties/${property.slug}`} className="block">
            <h3 className="display text-3xl leading-none text-slate-950">{property.title}</h3>
          </Link>
          <p className="text-sm leading-7 text-slate-600">{property.description}</p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-slate-700">
          <span>{property.beds} beds</span>
          <span>{property.baths} baths</span>
          <span>{property.sqft.toLocaleString()} sqft</span>
          <span>{property.propertyType}</span>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-black/10 pt-4">
          <div>
            <p className="text-2xl font-semibold text-slate-950">{formatCurrency(property.price)}</p>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{property.address}</p>
          </div>
          <Link
            href={`/properties/${property.slug}`}
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)]"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
