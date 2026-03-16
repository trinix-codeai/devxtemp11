import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Architecture, API, deployment, and training notes for the TRINIX Estates platform.",
};

export default function DocumentationPage() {
  return (
    <main className="shell py-14 md:py-20">
      <div className="max-w-3xl space-y-4">
        <p className="eyebrow">Documentation hub</p>
        <h1 className="display text-5xl text-slate-950 md:text-7xl">Architecture, API, deployment, and training notes</h1>
        <p className="text-base leading-8 text-slate-600">
          The repository includes supporting documentation in the `docs/` directory for implementation planning and handoff.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {[
          {
            title: "Architecture overview",
            path: "docs/architecture.md",
            description: "Stack, platform slices, data model direction, and production extension guidance.",
          },
          {
            title: "API outline",
            path: "docs/api.md",
            description: "Current demo endpoints plus a production-oriented API roadmap.",
          },
          {
            title: "Deployment guide",
            path: "docs/deployment.md",
            description: "Local setup, environment variables, infrastructure suggestions, and hardening notes.",
          },
          {
            title: "Training & maintenance",
            path: "docs/training.md + docs/maintenance.md",
            description: "Operational usage notes for admins, agents, analytics users, and ongoing maintenance reminders.",
          },
        ].map((item) => (
          <article key={item.title} className="glass rounded-[32px] p-8">
            <h2 className="text-2xl font-semibold text-slate-950">{item.title}</h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">{item.description}</p>
            <p className="mt-6 text-sm font-semibold text-slate-900">{item.path}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
