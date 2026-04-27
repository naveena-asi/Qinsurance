"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Send, Download } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { BORDEREAUX, PROGRAMS, programById } from "@/lib/content/mga-ops";
import { cn } from "@/lib/cn";

export default function Page() {
  const grouped = useMemo(() => {
    const m = new Map<string, typeof BORDEREAUX>();
    for (const b of BORDEREAUX) {
      const arr = m.get(b.month) ?? [];
      arr.push(b);
      m.set(b.month, arr);
    }
    return Array.from(m.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, []);

  const totals = useMemo(() => {
    return BORDEREAUX.reduce(
      (acc, b) => ({
        gwp: acc.gwp + b.premiumWritten,
        ceded: acc.ceded + b.cededPremium,
        comm: acc.comm + b.cedingCommission,
        loss: acc.loss + b.cededLoss,
      }),
      { gwp: 0, ceded: 0, comm: 0, loss: 0 },
    );
  }, []);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/mga" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> MGA hub
      </Link>

      <div>
        <div className="qi-chip mb-3">MGA · Bordereaux</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Bordereaux</h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          Monthly cession reports to fronting carriers and reinsurers. Bordereau lifecycle:
          <b> Draft → Submitted → Reconciled</b>. Format: Lloyd's market standard.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat k="YTD GWP" v={`$${(totals.gwp / 1e6).toFixed(2)}M`} tone="brand" />
        <Stat k="YTD ceded premium" v={`$${(totals.ceded / 1e6).toFixed(2)}M`} />
        <Stat k="YTD ceding comm" v={`$${(totals.comm / 1e6).toFixed(2)}M`} tone="emerald" />
        <Stat k="YTD ceded loss" v={`$${(totals.loss / 1e6).toFixed(2)}M`} tone="rose" />
      </div>

      {grouped.map(([month, rows]) => (
        <Card key={month} className="p-0 overflow-hidden">
          <div className="px-4 py-3 border-b border-brand-100 flex items-center justify-between">
            <div className="text-sm font-bold text-ink">{month}</div>
            <div className="text-[11px] text-ink-mute">{rows.length} program{rows.length === 1 ? "" : "s"}</div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                  <th className="text-left px-3 py-2">Program</th>
                  <th className="text-right px-3 py-2">Policies</th>
                  <th className="text-right px-3 py-2">GWP</th>
                  <th className="text-right px-3 py-2">Ceded prem</th>
                  <th className="text-right px-3 py-2">Ceding comm</th>
                  <th className="text-right px-3 py-2">Claims</th>
                  <th className="text-right px-3 py-2">Ceded loss</th>
                  <th className="text-left px-3 py-2">Status</th>
                  <th className="text-right px-3 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((b) => {
                  const p = programById(b.programId);
                  return (
                    <tr key={b.id} className="border-t border-brand-100 hover:bg-brand-50/40 transition">
                      <td className="px-3 py-2.5">
                        <Link href={`/mga/programs/${b.programId}`} className="font-semibold text-ink hover:text-brand-700">
                          {p?.name ?? b.programId}
                        </Link>
                        <div className="text-[10px] text-ink-mute">{p?.fronting.carrierName}</div>
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums">{b.policiesBound.toLocaleString()}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums">${b.premiumWritten.toLocaleString()}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums">${b.cededPremium.toLocaleString()}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-emerald-700">${b.cedingCommission.toLocaleString()}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums">{b.claimsReported}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-rose-700">${b.cededLoss.toLocaleString()}</td>
                      <td className="px-3 py-2.5">
                        <StatusPill status={b.status} />
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button className="qi-btn-ghost !h-7 !px-2" title="Download CSV"><Download className="w-3.5 h-3.5" /></button>
                          {b.status === "Draft" && (
                            <button className="qi-btn-primary !h-7 !px-2 !text-[11px]"><Send className="w-3.5 h-3.5" /> Submit</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      ))}
    </div>
  );
}

function Stat({ k, v, tone }: { k: string; v: string; tone?: "brand" | "emerald" | "rose" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "emerald" ? "text-emerald-700" : tone === "rose" ? "text-rose-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
    </Card>
  );
}

function StatusPill({ status }: { status: "Draft" | "Submitted" | "Reconciled" }) {
  const map = {
    Draft:      { bg: "#FEF3C7", fg: "#B45309" },
    Submitted:  { bg: "#DBEAFE", fg: "#1D4ED8" },
    Reconciled: { bg: "#DCFCE7", fg: "#15803D" },
  } as const;
  const m = map[status];
  return <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: m.bg, color: m.fg }}>{status}</span>;
}
