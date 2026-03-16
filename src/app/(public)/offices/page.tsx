import type { Metadata } from "next";
import Image from "next/image";
import { offices } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Offices",
  description: "Branch office overview, leadership details, and office-level performance snapshots.",
};

export default function OfficesPage() {
  return (
    <main className="shell py-14 md:py-20">
      <div className="max-w-3xl space-y-4">
        <p className="eyebrow">Office network</p>
        <h1 className="display text-5xl text-slate-950 md:text-7xl">
          Multi-office oversight for a growing brokerage footprint
        </h1>
        <p className="text-base leading-8 text-slate-600">
          Offices are first-class entities with managers, budgets, pipeline, staffing, and regional performance comparisons.
        </p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {offices.map((office) => (
          <article key={office.id} className="glass overflow-hidden rounded-[32px]">
            <div className="relative aspect-[4/3]">
              <Image src={office.image} alt={office.name} fill className="object-cover" />
            </div>
            <div className="space-y-4 p-6">
              <div>
                <p className="eyebrow">{office.city}</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">{office.name}</h2>
                <p className="mt-2 text-sm text-slate-600">{office.address}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[20px] bg-white/75 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Manager</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">{office.manager}</p>
                </div>
                <div className="rounded-[20px] bg-white/75 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Agents</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">{office.agents}</p>
                </div>
                <div className="rounded-[20px] bg-white/75 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Quarter revenue</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">
                    {formatCurrency(office.quarterlyRevenue)}
                  </p>
                </div>
                <div className="rounded-[20px] bg-white/75 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Monthly budget</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">
                    {formatCurrency(office.monthlyBudget)}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
