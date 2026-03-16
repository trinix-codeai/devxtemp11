import { CalendarDays, MessageSquareMore, Smartphone, Trophy } from "lucide-react";
import { PortalShell } from "@/components/portal-shell";
import { StatCard } from "@/components/ui/stat-card";
import { clients, featuredProperties, showingAgenda, transactionStages, transactions } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function AgentPortalPage() {
  return (
    <PortalShell
      heading="Agent Portal"
      description="Daily workflow hub for listings, CRM, client communications, showings, and transaction execution."
    >
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Active listings", value: "16", delta: "+2", detail: "Across sale and lease inventory" },
              { label: "Deals in progress", value: "9", delta: "3 closing soon", detail: "Kanban-ready pipeline stages" },
              { label: "Commission YTD", value: "$298K", delta: "+22%", detail: "Pending and paid commissions" },
              { label: "Tasks due today", value: "11", delta: "4 urgent", detail: "Showings, follow-ups, and docs" },
            ].map((metric) => (
              <StatCard key={metric.label} {...metric} />
            ))}
          </div>

          <div className="glass rounded-[32px] p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">Listing management</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">Property dashboard</h2>
              </div>
              <Trophy className="h-6 w-6 text-[var(--accent-deep)]" />
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {featuredProperties.slice(0, 4).map((property) => (
                <div key={property.id} className="rounded-[24px] border border-black/10 bg-white/75 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950">{property.title}</p>
                      <p className="text-sm text-slate-600">
                        {property.city} · {property.status}
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--mint)] px-3 py-1 text-xs font-semibold text-emerald-900">
                      {property.intent}
                    </span>
                  </div>
                  <div className="mt-4 text-sm text-slate-600">
                    <p>Open house: {property.openHouse ?? "By appointment"}</p>
                    <p className="mt-2">Views: {property.stats.views.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[32px] p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">Transaction management</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">Deal pipeline</h2>
              </div>
              <CalendarDays className="h-6 w-6 text-[var(--accent-deep)]" />
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-4">
              {transactionStages.slice(0, 4).map((stage) => (
                <div key={stage} className="rounded-[24px] border border-black/10 bg-white/75 p-4">
                  <p className="text-sm font-semibold text-slate-900">{stage}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-4">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="rounded-[24px] bg-white/75 p-5">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="font-semibold text-slate-950">{transaction.property}</p>
                      <p className="text-sm text-slate-600">
                        {transaction.client} · closing target {transaction.closeDate}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">{transaction.stage}</p>
                      <p className="font-semibold text-slate-950">{formatCurrency(transaction.value)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-[32px] p-7">
            <div className="flex items-center gap-3">
              <MessageSquareMore className="h-6 w-6 text-[var(--accent-deep)]" />
              <div>
                <p className="eyebrow">Client CRM</p>
                <h2 className="text-2xl font-semibold text-slate-950">Lead queue & notes</h2>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {clients.map((client) => (
                <div key={client.id} className="rounded-[22px] border border-black/10 bg-white/75 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-950">{client.name}</p>
                    <span className="text-sm text-slate-500">{client.status}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{client.budget}</p>
                  <p className="mt-1 text-sm text-slate-600">Next: {client.nextStep}</p>
                  <p className="mt-1 text-sm text-slate-500">Last touch {client.lastTouch}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[32px] p-7">
            <p className="eyebrow">Showing management</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Today&apos;s agenda</h2>
            <div className="mt-6 space-y-4">
              {showingAgenda.map((item) => (
                <div key={`${item.time}-${item.event}`} className="rounded-[22px] bg-white/75 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-950">{item.time}</p>
                    <span className="text-sm text-slate-500">{item.type}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{item.event}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[32px] p-7">
            <div className="flex items-center gap-3">
              <Smartphone className="h-6 w-6 text-[var(--accent-deep)]" />
              <div>
                <p className="eyebrow">Mobile access</p>
                <h2 className="text-2xl font-semibold text-slate-950">On-the-go workflow support</h2>
              </div>
            </div>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-700">
              <li>• Responsive dashboard with quick lead responses and showing confirmations</li>
              <li>• Property photo capture and digital business card sharing</li>
              <li>• Offline-ready essential data modules for appointments in low-signal environments</li>
              <li>• SMS, WhatsApp, and email template orchestration</li>
            </ul>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
