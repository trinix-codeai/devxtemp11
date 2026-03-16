import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account",
  description: "Saved properties, favorite agents, searches, and inquiry history.",
};

export default function AccountPage() {
  return (
    <main className="shell py-14 md:py-20">
      <div className="max-w-3xl space-y-4">
        <p className="eyebrow">Buyer & seller accounts</p>
        <h1 className="display text-5xl text-slate-950 md:text-7xl">
          Saved homes, alerts, and inquiry history in one profile
        </h1>
        <p className="text-base leading-8 text-slate-600">
          This account area is the public-side counterpart to the CRM. Saved searches, favorited agents, and inquiry history can sync directly into client profiles.
        </p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {[
          {
            title: "Saved properties",
            description: "Track favorites, compare homes, and monitor pricing changes.",
          },
          {
            title: "Search alerts",
            description: "Create email or SMS alerts with new listing thresholds and market activity.",
          },
          {
            title: "Inquiry history",
            description: "Review scheduled showings, messages, and uploaded documents in one place.",
          },
        ].map((item) => (
          <article key={item.title} className="glass rounded-[32px] p-8">
            <h2 className="text-2xl font-semibold text-slate-950">{item.title}</h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">{item.description}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
