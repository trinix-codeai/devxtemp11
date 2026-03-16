import Link from "next/link";

const portalLinks = [
  { href: "/portal/admin", label: "Super Admin" },
  { href: "/portal/agent", label: "Agent Portal" },
  { href: "/portal/analytics", label: "Analytics" },
];

export function PortalShell({
  heading,
  description,
  children,
}: {
  heading: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#102533_0%,#17384b_36%,#f4ede3_36%,#f4ede3_100%)]">
      <div className="shell py-8">
        <div className="glass rounded-[32px] p-6 text-white md:p-8" style={{ background: "rgba(14, 26, 37, 0.58)" }}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <p className="eyebrow text-[var(--accent-soft)]">Brokerage command center</p>
              <h1 className="display text-4xl leading-none md:text-6xl">{heading}</h1>
              <p className="max-w-2xl text-sm leading-7 text-slate-200 md:text-base">{description}</p>
            </div>
            <nav className="flex flex-wrap gap-3">
              {portalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}
