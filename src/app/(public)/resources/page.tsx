import type { Metadata } from "next";
import { resourceGuides } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resources",
  description: "Buying guides, seller kits, neighborhood reports, and market intelligence.",
};

export default function ResourcesPage() {
  return (
    <main className="shell py-14 md:py-20">
      <div className="max-w-3xl space-y-4">
        <p className="eyebrow">Resource center</p>
        <h1 className="display text-5xl text-slate-950 md:text-7xl">
          Educational content that turns traffic into qualified opportunities
        </h1>
        <p className="text-base leading-8 text-slate-600">
          Guides, calculators, neighborhood explainers, and market reports support top-of-funnel growth while feeding intent data into the CRM.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {resourceGuides.map((guide) => (
          <article key={guide.slug} className="glass rounded-[32px] p-8">
            <p className="eyebrow">{guide.category}</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950">{guide.title}</h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">{guide.description}</p>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">{guide.readTime}</span>
              <button className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white">
                Read guide
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
