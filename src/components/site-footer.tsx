import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-black/10 py-10">
      <div className="shell grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-3">
          <p className="eyebrow">TRINIX Estates</p>
          <p className="max-w-sm text-sm leading-7 text-slate-600">
            Property discovery, agent operations, client CRM, transactions, and performance analytics in one modern brokerage platform.
          </p>
        </div>
        <div className="space-y-3 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">Explore</p>
          <Link href="/properties">Property search</Link>
          <br />
          <Link href="/agents">Agent directory</Link>
          <br />
          <Link href="/resources">Resource center</Link>
        </div>
        <div className="space-y-3 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">Portals</p>
          <Link href="/portal/admin">Super Admin</Link>
          <br />
          <Link href="/portal/agent">Agent Portal</Link>
          <br />
          <Link href="/portal/analytics">Analytics Dashboard</Link>
        </div>
        <div className="space-y-3 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">Docs</p>
          <Link href="/documentation">Documentation hub</Link>
          <br />
          <Link href="/documentation">Deployment guide</Link>
          <br />
          <Link href="/documentation">Training notes</Link>
        </div>
      </div>
    </footer>
  );
}
