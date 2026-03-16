import { BarChart3, Funnel, Globe2, TrendingUp } from "lucide-react";
import { PortalShell } from "@/components/portal-shell";
import { SimpleChart } from "@/components/ui/simple-chart";
import { leadFunnel, leadSources, marketSeries, rankingMetrics, reportLibrary, salesSeries } from "@/lib/data";

export default function AnalyticsPage() {
  return (
    <PortalShell
      heading="Analytics Dashboard"
      description="Market intelligence, agent rankings, funnel diagnostics, and reporting for owners, operators, and finance."
    >
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass rounded-[32px] p-7">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-6 w-6 text-[var(--accent-deep)]" />
                <div>
                  <p className="eyebrow">Market analytics</p>
                  <h2 className="text-2xl font-semibold text-slate-950">Pricing and inventory signals</h2>
                </div>
              </div>
              <div className="mt-6">
                <SimpleChart data={marketSeries} />
              </div>
            </div>
            <div className="glass rounded-[32px] p-7">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-6 w-6 text-[var(--accent-deep)]" />
                <div>
                  <p className="eyebrow">Sales performance</p>
                  <h2 className="text-2xl font-semibold text-slate-950">Closed deals trend</h2>
                </div>
              </div>
              <div className="mt-6">
                <SimpleChart data={salesSeries} />
              </div>
            </div>
          </div>

          <div className="glass rounded-[32px] p-7">
            <div className="flex items-center gap-3">
              <Funnel className="h-6 w-6 text-[var(--accent-deep)]" />
              <div>
                <p className="eyebrow">Lead analytics</p>
                <h2 className="text-2xl font-semibold text-slate-950">Inquiry to closing funnel</h2>
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-5">
              {leadFunnel.map((step) => (
                <div key={step.label} className="rounded-[22px] border border-black/10 bg-white/75 p-4">
                  <p className="text-sm text-slate-500">{step.label}</p>
                  <p className="mt-3 text-2xl font-semibold text-slate-950">{step.value}</p>
                  <p className="mt-2 text-sm text-slate-600">{step.conversion}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[32px] p-7">
            <p className="eyebrow">Agent & office ranking</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-950">Top performers</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="text-xs uppercase tracking-[0.18em] text-slate-500">
                  <tr>
                    <th className="pb-4">Agent</th>
                    <th className="pb-4">Listings</th>
                    <th className="pb-4">Volume</th>
                    <th className="pb-4">Commission</th>
                    <th className="pb-4">Satisfaction</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  {rankingMetrics.map((row) => (
                    <tr key={row.agent} className="border-t border-black/10">
                      <td className="py-4 font-semibold text-slate-950">{row.agent}</td>
                      <td className="py-4">{row.listings}</td>
                      <td className="py-4">{row.volume}</td>
                      <td className="py-4">{row.commission}</td>
                      <td className="py-4">{row.satisfaction}</td>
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
              <Globe2 className="h-6 w-6 text-[var(--accent-deep)]" />
              <div>
                <p className="eyebrow">Website analytics</p>
                <h2 className="text-2xl font-semibold text-slate-950">Traffic & search behavior</h2>
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                { label: "Visitors", value: "184K" },
                { label: "Sessions", value: "242K" },
                { label: "Bounce rate", value: "31%" },
                { label: "Forms + calls", value: "2,910" },
              ].map((item) => (
                <div key={item.label} className="rounded-[22px] bg-white/75 p-4">
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="mt-3 text-2xl font-semibold text-slate-950">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[32px] p-7">
            <p className="eyebrow">Lead source breakdown</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Cost and ROI by channel</h2>
            <div className="mt-6 space-y-4">
              {leadSources.map((source) => (
                <div key={source.channel} className="rounded-[22px] border border-black/10 bg-white/75 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-950">{source.channel}</p>
                    <span className="text-sm text-slate-500">{source.roi}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
                    <span>{source.leads} leads</span>
                    <span>CPL {source.cost}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[32px] p-7">
            <p className="eyebrow">Custom reporting</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Saved report library</h2>
            <div className="mt-6 space-y-4">
              {reportLibrary.map((report) => (
                <div key={report.name} className="rounded-[22px] bg-white/75 p-4">
                  <p className="font-semibold text-slate-950">{report.name}</p>
                  <p className="mt-2 text-sm text-slate-600">
                    {report.cadence} · {report.audience}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{report.format}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
