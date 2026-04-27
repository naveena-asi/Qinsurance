"use client";

import Link from "next/link";
import { ArrowRight, Shield, Layers, AlertTriangle, TrendingUp, Building2, MapPin, Calendar } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { CAPTIVE_PROGRAM, CAPTIVE_TOWER, CAPTIVE_LOSSES, CAPTIVE_DIVIDENDS } from "@/lib/content/round7-data";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

export default function Page() {
  const c = CAPTIVE_PROGRAM;
  const totalGross = CAPTIVE_LOSSES.reduce((s, l) => s + l.grossLossM, 0);
  const totalRetained = CAPTIVE_LOSSES.reduce((s, l) => s + l.retainedM, 0);
  const totalCeded = CAPTIVE_LOSSES.reduce((s, l) => s + l.cededM, 0);
  const lossRatio = c.premiumWrittenM ? (totalRetained / c.premiumWrittenM) * 100 : 0;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Captive · Risk management</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Captive insurer workspace</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Self-insured layer for {c.parentCompany}. Working layer retained, excess ceded to commercial reinsurance, capital + dividends managed at the parent level.
          </p>
        </div>
        <Card className="p-3 min-w-[180px]">
          <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">Status</div>
          <div className="mt-1 flex items-center gap-2">
            <span className={cn("inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold", c.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700")}>
              {c.status}
            </span>
            <span className="text-[11px] text-ink-mute">{c.type}</span>
          </div>
        </Card>
      </div>

      {/* Program facts */}
      <Card className="p-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Fact icon={<Building2 className="w-3.5 h-3.5" />} k="Parent company" v={c.parentCompany.split(" (")[0]} />
          <Fact icon={<MapPin className="w-3.5 h-3.5" />}    k="Domicile" v={c.domicile} />
          <Fact icon={<Calendar className="w-3.5 h-3.5" />}  k="Founded" v={String(c.founded)} />
          <Fact icon={<Shield className="w-3.5 h-3.5" />}    k="Per-loss retention" v={`$${c.retentionPerLossM}M`} />
        </div>
        <div className="mt-4 pt-4 border-t border-brand-100">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2">Lines covered</div>
          <div className="flex flex-wrap gap-1.5">
            {c.linesCovered.map((l) => <span key={l} className="qi-chip">{l}</span>)}
          </div>
        </div>
      </Card>

      {/* KPI strip */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat k="Surplus" v={`$${c.surplusM}M`} sub="capital + retained earnings" tone="brand" />
        <Stat k="GWP YTD" v={`$${c.premiumWrittenM}M`} sub={`${c.ceded}% ceded to reinsurance`} />
        <Stat k="RBC ratio" v={`${c.rbcRatio}%`} sub="well-capitalised" tone="emerald" />
        <Stat k="Net retained loss ratio" v={`${lossRatio.toFixed(0)}%`} sub={`$${totalRetained.toFixed(1)}M retained / $${c.premiumWrittenM}M`} tone={lossRatio > 70 ? "rose" : undefined} />
      </div>

      {/* Tower */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3 inline-flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5" /> Reinsurance tower
        </div>
        <div className="space-y-2">
          {[...CAPTIVE_TOWER].reverse().map((l) => (
            <div key={l.layer} className="qi-card p-4">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="text-sm font-bold text-ink">{l.layer}</div>
                    <span className="font-mono text-[11px] text-ink-soft">${l.attachM}M xs ${l.limitM}M</span>
                  </div>
                  {l.insuredCarrier && (
                    <div className="text-[11px] text-ink-mute mt-0.5">
                      Reinsurer: <CompanyLink name={l.insuredCarrier} fallbackClass="text-ink-soft font-semibold" />
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div>
                    <div className="text-ink-mute text-[10px]">Captive retains</div>
                    <div className={cn("font-bold tabular-nums", l.retainedByCaptive === 100 ? "text-brand-700" : "text-ink")}>
                      {l.retainedByCaptive}%
                    </div>
                  </div>
                  <div>
                    <div className="text-ink-mute text-[10px]">Premium paid</div>
                    <div className="text-ink font-semibold tabular-nums">${l.premiumPaidM.toFixed(1)}M</div>
                  </div>
                </div>
              </div>
              <div className="mt-3 h-2 rounded-full bg-ink-line/40 overflow-hidden flex">
                <div style={{ width: `${l.retainedByCaptive}%`, background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }} />
                <div style={{ width: `${100 - l.retainedByCaptive}%`, background: "linear-gradient(90deg,#9c4dcc,#9c4dcc)" }} />
              </div>
              <div className="mt-1 flex items-center justify-between text-[10px] text-ink-mute">
                <span>Captive retention</span>
                <span>Reinsurance</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Losses + dividends */}
      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-5">
        <Card className="p-0 overflow-hidden">
          <div className="px-5 py-3 border-b border-brand-100 flex items-center justify-between">
            <div className="text-sm font-bold text-ink inline-flex items-center gap-2"><AlertTriangle className="w-3.5 h-3.5 text-ink-mute" /> Loss history</div>
            <div className="text-[11px] text-ink-mute">Gross ${totalGross.toFixed(1)}M · Retained ${totalRetained.toFixed(1)}M · Ceded ${totalCeded.toFixed(1)}M</div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                  <th className="text-left px-3 py-2">Loss #</th>
                  <th className="text-left px-3 py-2">Date</th>
                  <th className="text-left px-3 py-2">Type</th>
                  <th className="text-left px-3 py-2">Source</th>
                  <th className="text-right px-3 py-2">Gross</th>
                  <th className="text-right px-3 py-2">Retained</th>
                  <th className="text-right px-3 py-2">Ceded</th>
                  <th className="text-left px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {CAPTIVE_LOSSES.map((l) => (
                  <tr key={l.id} className="border-t border-brand-100">
                    <td className="px-3 py-2 font-mono text-[11px] text-ink-soft">{l.id}</td>
                    <td className="px-3 py-2 text-[11px]">{new Date(l.date).toLocaleDateString()}</td>
                    <td className="px-3 py-2">{l.type}</td>
                    <td className="px-3 py-2 text-[11px] text-ink-soft">{l.source}</td>
                    <td className="px-3 py-2 text-right tabular-nums">${l.grossLossM.toFixed(1)}M</td>
                    <td className="px-3 py-2 text-right tabular-nums text-brand-700 font-semibold">${l.retainedM.toFixed(1)}M</td>
                    <td className="px-3 py-2 text-right tabular-nums text-ink-soft">${l.cededM.toFixed(1)}M</td>
                    <td className="px-3 py-2">
                      <span className={cn(
                        "inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold",
                        l.status === "Open" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-700",
                      )}>
                        {l.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5 mb-3">
            <TrendingUp className="w-3.5 h-3.5" /> Surplus + dividends ($M)
          </div>
          <DividendChart data={CAPTIVE_DIVIDENDS} />
          <div className="mt-3 text-[11px] text-ink-mute">
            Dividends returned to parent vs. captive surplus accumulation. 2023 paused after a large loss year.
          </div>
        </Card>
      </div>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "rose" | "emerald" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "rose" ? "text-rose-700" : tone === "emerald" ? "text-emerald-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}

function Fact({ icon, k, v }: { icon: React.ReactNode; k: string; v: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
        {icon} {k}
      </div>
      <div className="mt-1 text-sm font-bold text-ink">{v}</div>
    </div>
  );
}

function DividendChart({ data }: { data: { year: number; dividend: number; surplus: number }[] }) {
  const W = 320, H = 160, pad = 28;
  const maxSurplus = Math.max(...data.map((d) => d.surplus));
  const maxDividend = Math.max(...data.map((d) => d.dividend), 3);
  const xStep = (W - pad * 2) / (data.length - 1);
  const surplusY = (v: number) => pad + (H - pad - 24) * (1 - v / maxSurplus);
  const surplusPath = data.map((d, i) => `${i === 0 ? "M" : "L"}${pad + xStep * i},${surplusY(d.surplus).toFixed(1)}`).join(" ");
  const barW = xStep * 0.4;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      <defs>
        <linearGradient id="cap-surp" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6a1b9a" />
          <stop offset="100%" stopColor="#9c4dcc" />
        </linearGradient>
      </defs>
      {/* Dividend bars */}
      {data.map((d, i) => {
        const x = pad + xStep * i - barW / 2;
        const h = (d.dividend / maxDividend) * 36;
        return (
          <g key={d.year}>
            <rect x={x} y={H - pad - h} width={barW} height={h} rx="2" fill="#9c4dcc" opacity={0.7} />
            <text x={pad + xStep * i} y={H - 8} textAnchor="middle" fontSize="9" fill="#94A3B8">{d.year}</text>
          </g>
        );
      })}
      {/* Surplus line */}
      <path d={surplusPath} fill="none" stroke="url(#cap-surp)" strokeWidth="2.5" strokeLinecap="round" />
      {data.map((d, i) => (
        <g key={d.year}>
          <circle cx={pad + xStep * i} cy={surplusY(d.surplus)} r="3.5" fill="#6a1b9a" stroke="#fff" strokeWidth="1.5" />
          <text x={pad + xStep * i} y={surplusY(d.surplus) - 8} textAnchor="middle" fontSize="9" fill="#0F172A" fontWeight="700">{d.surplus}</text>
        </g>
      ))}
      {/* Legend */}
      <g transform={`translate(${pad}, ${pad - 12})`}>
        <rect width="9" height="9" rx="2" fill="#9c4dcc" opacity="0.7" />
        <text x="14" y="8" fontSize="9" fill="#475569">Dividend</text>
        <line x1="74" y1="4" x2="92" y2="4" stroke="#6a1b9a" strokeWidth="2" strokeLinecap="round" />
        <text x="98" y="8" fontSize="9" fill="#475569">Surplus</text>
      </g>
    </svg>
  );
}
