import { Bell, Building2, FileCheck2, Scale, Users } from "lucide-react";
import { PortalShell } from "@/components/portal-shell";
import { SimpleChart } from "@/components/ui/simple-chart";
import { StatCard } from "@/components/ui/stat-card";
import {
  adminMetrics,
  agents,
  clients,
  complianceAlerts,
  marketingCampaigns,
  offices,
  salesSeries,
  transactions,
} from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function SuperAdminPage() {
  return (
    <PortalShell
      heading="Super Admin Portal"
      description="Broker-owner controls for offices, people, listings, transactions, compliance, and financial oversight."
    >
      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {adminMetrics.map((metric) => (
              <StatCard
                key={metric.label}
                label={metric.label}
                value={metric.value}
                delta={metric.delta}
                detail={metric.detail}
              />
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
            <div className="glass rounded-[32px] p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="eyebrow">Executive dashboard</p>
                  <h2 className="mt-2 text-3xl font-semibold text-slate-950">Sales velocity by month</h2>
                </div>
                <span className="rounded-full bg-white/75 px-3 py-1 text-xs font-semibold text-slate-700">
                  vs previous period +18%
                </span>
              </div>
              <div className="mt-8">
                <SimpleChart data={salesSeries} />
              </div>
            </div>

            <div className="glass rounded-[32px] p-7">
              <p className="eyebrow">Alerts & compliance</p>
              <div className="mt-6 space-y-4">
                {complianceAlerts.map((alert) => (
                  <div key={alert} className="rounded-[22px] border border-black/10 bg-white/75 p-4">
                    <div className="flex items-start gap-3">
                      <Bell className="mt-0.5 h-5 w-5 text-[var(--accent-deep)]" />
                      <p className="text-sm leading-7 text-slate-700">{alert}</p>
                    </div>
                  </div>
                ))}
                <div className="rounded-[22px] bg-[var(--ocean)] p-5 text-white">
                  <p className="text-sm uppercase tracking-[0.18em] text-slate-300">Document retention</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    All contracts and disclosures are grouped by office, agent, and transaction with full audit trails.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass rounded-[32px] p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">Multi-office management</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">Branch comparisons</h2>
              </div>
              <Building2 className="h-6 w-6 text-[var(--accent-deep)]" />
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {offices.map((office) => (
                <div key={office.id} className="rounded-[24px] border border-black/10 bg-white/75 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{office.city}</p>
                  <h3 className="mt-3 text-xl font-semibold text-slate-950">{office.name}</h3>
                  <div className="mt-4 space-y-2 text-sm text-slate-600">
                    <div className="flex justify-between gap-3">
                      <span>Agents</span>
                      <span className="font-semibold text-slate-900">{office.agents}</span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span>Monthly budget</span>
                      <span className="font-semibold text-slate-900">{formatCurrency(office.monthlyBudget)}</span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span>Quarter revenue</span>
                      <span className="font-semibold text-slate-900">{formatCurrency(office.quarterlyRevenue)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[32px] p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">Agent management</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">Performance table</h2>
              </div>
              <Users className="h-6 w-6 text-[var(--accent-deep)]" />
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="text-xs uppercase tracking-[0.18em] text-slate-500">
                  <tr>
                    <th className="pb-4">Agent</th>
                    <th className="pb-4">Listings</th>
                    <th className="pb-4">Closed</th>
                    <th className="pb-4">Volume</th>
                    <th className="pb-4">Commission</th>
                    <th className="pb-4">Response</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  {agents.map((agent) => (
                    <tr key={agent.id} className="border-t border-black/10">
                      <td className="py-4 font-semibold text-slate-950">{agent.name}</td>
                      <td className="py-4">{agent.activeListings}</td>
                      <td className="py-4">{agent.closedDeals}</td>
                      <td className="py-4">{formatCurrency(agent.volume)}</td>
                      <td className="py-4">{formatCurrency(agent.commissionYtd)}</td>
                      <td className="py-4">{agent.responseTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-[32px] p-7">
            <div className="flex items-center gap-3">
              <FileCheck2 className="h-6 w-6 text-[var(--accent-deep)]" />
              <div>
                <p className="eyebrow">Transaction oversight</p>
                <h2 className="text-2xl font-semibold text-slate-950">Deal milestones</h2>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="rounded-[22px] border border-black/10 bg-white/75 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-950">{transaction.property}</p>
                    <span className="rounded-full bg-[var(--mint)] px-3 py-1 text-xs font-semibold text-emerald-900">
                      {transaction.stage}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{transaction.client}</p>
                  <div className="mt-4 h-2 rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent),var(--ocean))]"
                      style={{ width: `${transaction.checklistProgress}%` }}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
                    <span>{transaction.checklistProgress}% complete</span>
                    <span>{transaction.closeDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[32px] p-7">
            <div className="flex items-center gap-3">
              <Scale className="h-6 w-6 text-[var(--accent-deep)]" />
              <div>
                <p className="eyebrow">Client & conflicts</p>
                <h2 className="text-2xl font-semibold text-slate-950">Master client visibility</h2>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {clients.map((client) => (
                <div key={client.id} className="rounded-[22px] bg-white/75 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-950">{client.name}</p>
                    <span className="text-sm text-slate-500">{client.segment}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{client.location}</p>
                  <p className="mt-2 text-sm text-slate-600">Assigned: {client.assignedAgent}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[32px] p-7">
            <p className="eyebrow">Marketing & lead management</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Campaign ROI</h2>
            <div className="mt-6 space-y-4">
              {marketingCampaigns.map((campaign) => (
                <div key={campaign.name} className="rounded-[22px] border border-black/10 bg-white/75 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-950">{campaign.name}</p>
                    <span className="text-sm text-slate-500">{campaign.status}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
                    <span>Spend {campaign.spend}</span>
                    <span className="font-semibold text-slate-900">{campaign.roi}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
