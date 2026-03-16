import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/agents", label: "Agents" },
  { href: "/offices", label: "Offices" },
  { href: "/resources", label: "Resources" },
  { href: "/portal/admin", label: "Portals" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[rgba(251,247,242,0.84)] backdrop-blur-xl">
      <div className="shell flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ocean)] text-sm font-bold tracking-[0.24em] text-white">
            TE
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-700">
              TRINIX Estates
            </p>
            <p className="text-xs text-slate-500">Brokerage Platform & CRM</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-600 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/account"
            className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white"
          >
            Account
          </Link>
          <Link
            href="/portal/agent"
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)]"
          >
            Agent Portal
          </Link>
        </div>
      </div>
    </header>
  );
}
