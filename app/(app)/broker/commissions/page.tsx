"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Filter, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { COMMISSIONS, CONTINGENT_TIERS, type CommissionRow } from "@/lib/content/broker-deep";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const TONE: Record<CommissionRow["status"], { bg: string; fg: string }> = {
  Accrued:                  { bg: "#EDE9FE", fg: "#581585" },
  Invoiced:                 { bg: "#FEF3C7", fg: "#B45309" },
  Paid:                     { bg: "#DCFCE7", fg: "#15803D" },
  "Pending Reconciliation": { bg: "#FCE7F3", fg: "#BE185D" },
};

export default function Page() {
  const [filter, setFilter] = useState<"ALL" | CommissionRow["status"]>("ALL");

  const filtered = useMemo(() => filter === "ALL" ? COMMISSIONS : COMMISSIONS.filter((c) => c.status === filter), [filter]);

  const totals = useMemo(() => {
    const earned = COMMISSIONS.reduce((s, c) => s + c.earned, 0);
    const paid = COMMISSIONS.reduce((s, c) => s + c.paidYTD, 0);
    const contingent = COMMISSIONS.reduce((s, c) => s + c.contingent, 0);
    return { earned, paid, contingent, outstanding: earned - paid };
  }, []);

  // Group by carrier
  const byCarrier = useMemo(() => {
    const m = new Map<string, { earned: number; paid: number; count: number }>();
    for (const c of COMMISSIONS) {
      const v = m.get(c.carrier) ?? { earned: 0, paid: 0, count: 0 };
      v.earned += c.earned; v.paid += c.paidYTD; v.count += 1;
      m.set(c.carrier, v);
    }
    return Array.from(m.entries()).sort((a, b) => b[1].earned - a[1].earned);
  }, []);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/broker" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Broker hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Broker · Commissions</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Commissions tracker</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            YTD earned + paid commissions across every appointed market, plus contingent-commission accruals.
          </p>
        </div>
        <Button variant="secondary"><Download className="w-4 h-4" /> Export CSV</Button>
      </div>

      {/* KPI strip */}
      <div className="grid sm:grid-cols-4 gap-3">
        <Stat k="YTD earned" v={`$${totals.earned.toLocaleString()}`} sub={`${COMMISSIONS.length} policies`} tone="brand" />
        <Stat k="Paid" v={`$${totals.paid.toLocaleString()}`} sub="received from carriers" tone="emerald" />
        <Stat k="Outstanding" v={`$${totals.outstanding.toLocaleString()}`} sub="invoiced + accrued" />
        <Stat k="Contingent (accrued)" v={`$${totals.contingent.toLocaleString()}`} sub="performance bonus" />
      </div>

      {/* By carrier */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3">By carrier</div>
        <div className="space-y-2.5">
          {byCarrier.map(([carrier, v]) => {
            const max = Math.max(...byCarrier.map(([, x]) => x.earned));
            const pct = (v.earned / max) * 100;
            return (
              <div key={carrier}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <CompanyLink name={carrier} className="font-semibold" fallbackClass="text-ink font-semibold" />
                  <span className="text-ink-soft tabular-nums">
                    ${v.earned.toLocaleString()} <span className="text-ink-mute mx-1">·</span> {v.count} polic{v.count === 1 ? "y" : "ies"} <span className="text-ink-mute mx-1">·</span> {v.paid > 0 ? `${((v.paid / v.earned) * 100).toFixed(0)}% paid` : "0% paid"}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-ink-line/40 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }} />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Contingent tiers */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5 mb-3">
          <TrendingUp className="w-3.5 h-3.5" /> Contingent commission tiers
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {CONTINGENT_TIERS.map((t) => (
            <div key={t.carrier} className="qi-card p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <CompanyLink name={t.carrier} className="text-sm font-bold" fallbackClass="text-sm font-bold text-ink" />
                  <div className="text-[11px] text-ink-soft mt-0.5">{t.threshold}</div>
                </div>
                <span className="text-[11px] font-bold text-brand-700 bg-brand-50 border border-brand-100 rounded-full px-2 py-0.5">+{t.bps} bps</span>
              </div>
              <div className="mt-2 text-xs text-ink-soft">YTD accrued: <span className="text-emerald-700 font-semibold tabular-nums">${t.earnedYTD.toLocaleString()}</span></div>
            </div>
          ))}
        </div>
      </Card>

      {/* Status filter */}
      <div className="qi-card p-3 flex items-center gap-2 flex-wrap">
        <Filter className="w-3.5 h-3.5 text-ink-mute" />
        <span className="text-[11px] text-ink-mute mr-1">Status</span>
        {(["ALL", "Accrued", "Invoiced", "Paid", "Pending Reconciliation"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "h-7 px-2.5 rounded-full text-[11px] font-semibold border transition",
              filter === s ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
            )}
          >
            {s === "ALL" ? "All" : s}
          </button>
        ))}
      </div>

      {/* Detail table */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                <th className="text-left px-3 py-2">Policy #</th>
                <th className="text-left px-3 py-2">Insured</th>
                <th className="text-left px-3 py-2">Carrier</th>
                <th className="text-left px-3 py-2">LoB</th>
                <th className="text-right px-3 py-2">Premium</th>
                <th className="text-right px-3 py-2">Rate</th>
                <th className="text-right px-3 py-2">Earned</th>
                <th className="text-right px-3 py-2">Paid YTD</th>
                <th className="text-left px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const tone = TONE[c.status];
                return (
                  <tr key={c.id} className="border-t border-brand-100 hover:bg-brand-50/40 transition">
                    <td className="px-3 py-2.5"><span className="font-mono text-[11px] text-ink-soft">{c.policyNumber}</span></td>
                    <td className="px-3 py-2.5 font-semibold">{c.insured}</td>
                    <td className="px-3 py-2.5"><CompanyLink name={c.carrier} fallbackClass="text-ink" /></td>
                    <td className="px-3 py-2.5">{c.lob}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums">${c.premium.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{c.rate}%</td>
                    <td className="px-3 py-2.5 text-right tabular-nums font-semibold">${c.earned.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-emerald-700">${c.paidYTD.toLocaleString()}</td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{c.status}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "emerald" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "emerald" ? "text-emerald-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}
