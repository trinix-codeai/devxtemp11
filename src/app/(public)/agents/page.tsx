import type { Metadata } from "next";
import Image from "next/image";
import { agents, offices, properties } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Agents",
  description: "Search the TRINIX Estates agent directory by specialty, office, and recent performance.",
};

export default function AgentsPage() {
  return (
    <main className="shell py-14 md:py-20">
      <div className="max-w-3xl space-y-4">
        <p className="eyebrow">Agent directory</p>
        <h1 className="display text-5xl text-slate-950 md:text-7xl">
          Specialized agents with visible performance and inventory context
        </h1>
        <p className="text-base leading-8 text-slate-600">
          Search by specialty, geography, or transaction style. Each profile can expand to active listings, sold history, reviews, and office affiliation.
        </p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {agents.map((agent) => {
          const office = offices.find((item) => item.id === agent.officeId);
          const listingCount = properties.filter((property) => property.agentId === agent.id).length;

          return (
            <article key={agent.id} className="glass rounded-[32px] p-7">
              <div className="flex flex-col gap-6 md:flex-row">
                <div className="relative h-28 w-28 overflow-hidden rounded-[28px]">
                  <Image src={agent.avatar} alt={agent.name} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="eyebrow">{office?.city}</p>
                  <h2 className="mt-2 text-3xl font-semibold text-slate-950">{agent.name}</h2>
                  <p className="text-sm text-slate-600">{agent.title}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{agent.bio}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {agent.specialties.map((specialty) => (
                  <span key={specialty} className="rounded-full bg-white/75 px-3 py-1 text-sm text-slate-700">
                    {specialty}
                  </span>
                ))}
              </div>
              <div className="mt-6 grid gap-3 md:grid-cols-4">
                {[
                  { label: "Active listings", value: String(listingCount) },
                  { label: "Closed deals", value: String(agent.closedDeals) },
                  { label: "Volume", value: formatCurrency(agent.volume) },
                  { label: "Commission YTD", value: formatCurrency(agent.commissionYtd) },
                ].map((item) => (
                  <div key={item.label} className="rounded-[22px] bg-white/75 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">{item.value}</p>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
