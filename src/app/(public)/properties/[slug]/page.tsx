import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { PropertyCard } from "@/components/property-card";
import { getAgentById, getOfficeById, getPropertyBySlug, properties } from "@/lib/data";
import { formatCompactNumber, formatCurrency } from "@/lib/utils";

type PropertyDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return {
      title: "Property not found",
    };
  }

  return {
    title: property.title,
    description: property.description,
  };
}

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const agent = getAgentById(property.agentId);
  const office = getOfficeById(property.officeId);
  const similar = properties.filter((candidate) => candidate.slug !== property.slug).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: property.title,
    description: property.description,
    image: property.gallery,
    address: {
      "@type": "PostalAddress",
      streetAddress: property.address,
      addressLocality: property.city,
      addressRegion: property.state,
      postalCode: property.zip,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: property.price,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <main className="shell py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="grid gap-10 xl:grid-cols-[1.18fr_0.82fr]">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge tone="dark">{property.status}</Badge>
              <Badge tone="accent">{property.intent}</Badge>
              <Badge>{property.propertyType}</Badge>
            </div>
            <div>
              <p className="eyebrow">{property.neighborhood}</p>
              <h1 className="display text-5xl text-slate-950 md:text-7xl">{property.title}</h1>
              <p className="mt-3 text-lg text-slate-600">
                {property.address}, {property.city}, {property.state} {property.zip}
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.3fr_0.7fr]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[36px]">
              <Image src={property.gallery[0]} alt={property.title} fill className="object-cover" />
            </div>
            <div className="grid gap-4">
              {property.gallery.slice(1).map((image) => (
                <div key={image} className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
                  <Image src={image} alt={property.title} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[32px] p-8">
            <div className="grid gap-6 md:grid-cols-4">
              {[
                `${property.beds} beds`,
                `${property.baths} baths`,
                `${property.sqft.toLocaleString()} sqft`,
                `${property.garage} garage`,
              ].map((item) => (
                <div key={item} className="rounded-[22px] bg-white/75 px-4 py-5 text-center">
                  <p className="text-lg font-semibold text-slate-950">{item}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-8 text-slate-600">{property.description}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Highlights
                </p>
                <ul className="mt-4 space-y-3 text-sm text-slate-700">
                  {property.highlights.map((highlight) => (
                    <li key={highlight}>• {highlight}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Features
                </p>
                <ul className="mt-4 space-y-3 text-sm text-slate-700">
                  {property.features.map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass rounded-[32px] p-7">
              <p className="eyebrow">Neighborhood data</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950">
                Schools, walkability, and daily convenience
              </h2>
              <div className="mt-6 space-y-4">
                {property.schools.map((school) => (
                  <div key={school.name} className="rounded-[22px] border border-black/10 bg-white/70 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-slate-900">{school.name}</p>
                      <span className="text-sm text-slate-500">{school.rating}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{school.distance}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass rounded-[32px] p-7">
              <p className="eyebrow">Pricing history</p>
              <div className="mt-6 space-y-4">
                {property.priceHistory.map((event) => (
                  <div
                    key={`${event.date}-${event.event}`}
                    className="flex items-center justify-between gap-3 border-b border-black/10 pb-4"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">{event.event}</p>
                      <p className="text-sm text-slate-500">{event.date}</p>
                    </div>
                    <p className="font-semibold text-slate-950">{formatCurrency(event.price)}</p>
                  </div>
                ))}
                <div className="pt-2">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Tax history
                  </p>
                  <div className="mt-3 space-y-2">
                    {property.taxes.map((tax) => (
                      <div key={tax.year} className="flex items-center justify-between text-sm text-slate-700">
                        <span>{tax.year}</span>
                        <span>{formatCurrency(tax.amount)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="glass rounded-[32px] p-7">
            <p className="text-4xl font-semibold text-slate-950">{formatCurrency(property.price)}</p>
            <p className="mt-2 text-sm text-slate-500">
              Est. market attention {formatCompactNumber(property.stats.views)} views ·{" "}
              {property.stats.daysOnMarket} DOM
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { label: "Views", value: formatCompactNumber(property.stats.views) },
                { label: "Saves", value: formatCompactNumber(property.stats.saves) },
                { label: "Inquiries", value: formatCompactNumber(property.stats.inquiries) },
              ].map((stat) => (
                <div key={stat.label} className="rounded-[22px] bg-white/75 px-3 py-4">
                  <p className="text-lg font-semibold text-slate-950">{stat.value}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[28px] border border-black/10 bg-white/70 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                Schedule a showing
              </p>
              <div className="mt-4 space-y-3">
                <input className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none" placeholder="Full name" />
                <input className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none" placeholder="Email address" />
                <input className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none" placeholder="Preferred date" />
                <textarea className="h-28 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none" placeholder="Tell us about your timeline, financing, or trade-in needs" />
                <button className="w-full rounded-2xl bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-[var(--accent-deep)]">
                  Request tour
                </button>
              </div>
            </div>
          </div>

          {agent && office ? (
            <div className="glass rounded-[32px] p-7">
              <p className="eyebrow">Listing agent</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950">{agent.name}</h2>
              <p className="text-sm text-slate-600">{agent.title}</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">{agent.bio}</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-[20px] bg-white/75 p-4">
                  <p className="text-sm text-slate-500">Response time</p>
                  <p className="text-lg font-semibold text-slate-950">{agent.responseTime}</p>
                </div>
                <div className="rounded-[20px] bg-white/75 p-4">
                  <p className="text-sm text-slate-500">Satisfaction</p>
                  <p className="text-lg font-semibold text-slate-950">{agent.satisfaction}/5</p>
                </div>
              </div>
              <div className="mt-6 rounded-[20px] border border-black/10 bg-white/70 p-4">
                <p className="text-sm font-semibold text-slate-900">{office.name}</p>
                <p className="mt-1 text-sm text-slate-600">{office.address}</p>
              </div>
              <Link
                href="/agents"
                className="mt-6 inline-flex rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white"
              >
                View agent directory
              </Link>
            </div>
          ) : null}

          <div className="glass rounded-[32px] p-7">
            <p className="eyebrow">Mortgage calculator</p>
            <div className="mt-5 space-y-4">
              <div className="rounded-[22px] bg-white/75 p-4">
                <p className="text-sm text-slate-500">Estimated monthly payment</p>
                <p className="text-3xl font-semibold text-slate-950">
                  {formatCurrency(property.price * 0.0059)}
                </p>
              </div>
              <p className="text-sm leading-7 text-slate-600">
                Sample estimate assuming 20% down, 6.25% interest, and taxes/insurance. Replace with a lender or payment provider integration.
              </p>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Similar listings</p>
            <h2 className="display text-4xl text-slate-950">More homes your client may compare</h2>
          </div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {similar.map((item) => (
            <PropertyCard key={item.id} property={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
