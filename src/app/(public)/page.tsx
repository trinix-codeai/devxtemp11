import Link from "next/link";
import { Building2, ChartSpline, HandCoins, House, ShieldCheck, Users } from "lucide-react";
import { MapPreview } from "@/components/map-preview";
import { PropertyCard } from "@/components/property-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatCard } from "@/components/ui/stat-card";
import {
  adminMetrics,
  agents,
  executiveMetrics,
  featuredProperties,
  offices,
  resourceGuides,
  transactions,
} from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

const portalCards = [
  {
    href: "/portal/admin",
    title: "Super Admin Portal",
    description:
      "Multi-office control, compliance oversight, listing approvals, commissions, budgets, and lead routing.",
    icon: Building2,
  },
  {
    href: "/portal/agent",
    title: "Agent Portal",
    description:
      "Listings, CRM, showings, communication templates, transaction boards, and daily action queues.",
    icon: House,
  },
  {
    href: "/portal/analytics",
    title: "Analytics Dashboard",
    description:
      "Market intelligence, funnel analytics, profitability tracking, and custom reporting for leaders.",
    icon: ChartSpline,
  },
];

export default function HomePage() {
  const totalPipeline = transactions.reduce((sum, transaction) => sum + transaction.value, 0);

  return (
    <main>
      <section className="shell grid gap-12 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
        <div className="space-y-8">
          <div className="space-y-5">
            <p className="eyebrow">Real estate platform & CRM</p>
            <h1 className="display max-w-4xl text-6xl leading-none text-slate-950 md:text-8xl">
              Brokerage-grade operations with a public search experience that still feels human.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
              TRINIX Estates combines property discovery, agent management, client CRM, transaction workflows, and analytics across three distinct portals on one modern Next.js platform.
            </p>
          </div>
          <div className="glass rounded-[32px] p-6 md:p-8">
            <div className="grid gap-4 md:grid-cols-[1.25fr_0.8fr_0.8fr_auto]">
              <input
                aria-label="Search location"
                placeholder="Search by location, neighborhood, or address"
                className="rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none"
              />
              <select className="rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none">
                <option>Buy</option>
                <option>Lease</option>
                <option>Rent</option>
              </select>
              <select className="rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none">
                <option>$500K+</option>
                <option>$1M+</option>
                <option>$5M+</option>
              </select>
              <Link
                href="/properties"
                className="rounded-2xl bg-slate-950 px-6 py-3 text-center font-semibold text-white transition hover:bg-[var(--accent-deep)]"
              >
                Search
              </Link>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[...executiveMetrics, ...adminMetrics].slice(0, 4).map((metric) => (
              <StatCard
                key={metric.label}
                label={metric.label}
                value={metric.value}
                delta={metric.delta}
                detail={metric.detail}
              />
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="glass rounded-[36px] p-6 md:p-8">
            <p className="eyebrow">Live business snapshot</p>
            <div className="mt-6 space-y-5">
              <div className="rounded-[28px] bg-[var(--ocean)] p-6 text-white">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-300">Active pipeline</p>
                <h2 className="mt-3 text-4xl font-semibold">{formatCurrency(totalPipeline)}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Offer through financing stages across residential, leasing, and investor deals.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  { icon: Users, label: "Agents onboarded", value: "43" },
                  { icon: HandCoins, label: "Commission YTD", value: "$1.29M" },
                  { icon: ShieldCheck, label: "Audit coverage", value: "100%" },
                  { icon: Building2, label: "Offices connected", value: "3" },
                ].map((item) => (
                  <div key={item.label} className="rounded-[24px] border border-black/10 bg-white/70 p-5">
                    <item.icon className="h-5 w-5 text-[var(--accent-deep)]" />
                    <p className="mt-4 text-2xl font-semibold text-slate-950">{item.value}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <MapPreview properties={featuredProperties.slice(0, 4)} title="Geospatial search with lead routing overlays" />
        </div>
      </section>

      <section className="shell py-10 md:py-14">
        <SectionHeading
          eyebrow="Featured inventory"
          title="Property discovery built for searchers and operators"
          description="The public experience supports filtering, detail-rich listings, similar home recommendations, and lead capture into the CRM."
          action={
            <Link href="/properties" className="text-sm font-semibold text-slate-700 underline-offset-4 hover:underline">
              Browse all properties
            </Link>
          }
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featuredProperties.slice(0, 3).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section className="shell py-10 md:py-14">
        <SectionHeading
          eyebrow="Three portals"
          title="Distinct surfaces for brokerage leadership, agents, and analytics"
          description="Each portal is purpose-built rather than squeezed into one generic dashboard, while sharing the same data model for listings, clients, and transactions."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {portalCards.map((card) => (
            <Link key={card.title} href={card.href} className="glass rounded-[32px] p-7 transition hover:-translate-y-1">
              <card.icon className="h-7 w-7 text-[var(--accent-deep)]" />
              <h3 className="mt-6 display text-3xl text-slate-950">{card.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{card.description}</p>
              <span className="mt-6 inline-flex text-sm font-semibold text-slate-900">Open portal</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="shell py-10 md:py-14">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="glass rounded-[32px] p-8">
            <SectionHeading
              eyebrow="People & offices"
              title="Agents, branches, and client handoffs under one operating model"
              description="Office-wise performance, agent rankings, service specialties, and cross-team visibility are surfaced from the same platform."
            />
            <div className="mt-8 space-y-4">
              {agents.slice(0, 3).map((agent) => (
                <div key={agent.id} className="rounded-[24px] border border-black/10 bg-white/75 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-slate-950">{agent.name}</p>
                      <p className="text-sm text-slate-600">{agent.title}</p>
                    </div>
                    <span className="rounded-full bg-[var(--mint)] px-3 py-1 text-xs font-semibold text-emerald-900">
                      {agent.conversionRate} conversion
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">{agent.recentSale}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-6">
            {offices.map((office) => (
              <div key={office.id} className="glass rounded-[32px] p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="eyebrow">{office.city}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-950">{office.name}</h3>
                    <p className="mt-2 text-sm text-slate-600">{office.address}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-[20px] bg-white/75 px-4 py-3">
                      <p className="text-lg font-semibold text-slate-950">{office.agents}</p>
                      <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Agents</p>
                    </div>
                    <div className="rounded-[20px] bg-white/75 px-4 py-3">
                      <p className="text-lg font-semibold text-slate-950">{formatCurrency(office.pipeline)}</p>
                      <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Pipeline</p>
                    </div>
                    <div className="rounded-[20px] bg-white/75 px-4 py-3">
                      <p className="text-lg font-semibold text-slate-950">{formatCurrency(office.quarterlyRevenue)}</p>
                      <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Revenue</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-10 md:py-14">
        <SectionHeading
          eyebrow="Resource center"
          title="Buying guides, market reports, and seller prep content"
          description="The public website includes educational content, CMA requests, and neighborhood intelligence to support top-of-funnel acquisition."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {resourceGuides.map((guide) => (
            <article key={guide.slug} className="glass rounded-[28px] p-6">
              <p className="eyebrow">{guide.category}</p>
              <h3 className="mt-5 text-2xl font-semibold text-slate-950">{guide.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{guide.description}</p>
              <p className="mt-6 text-sm font-semibold text-slate-900">{guide.readTime}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
