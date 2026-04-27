"use client";

import Link from "next/link";
import { ArrowLeft, AlertTriangle, Download } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SURPLUS_LINES_TAXES } from "@/lib/content/wholesaler-ops";
import { cn } from "@/lib/cn";

const TONE = {
  Current:  { bg: "#DCFCE7", fg: "#15803D" },
  "Due Soon": { bg: "#FEF3C7", fg: "#B45309" },
  Overdue:  { bg: "#FEE2E2", fg: "#B91C1C" },
} as const;

export default function Page() {
  const total = SURPLUS_LINES_TAXES.reduce((s, t) => s + t.ytdTaxOwed, 0);
  const overdue = SURPLUS_LINES_TAXES.filter((t) => t.status === "Overdue");
  const dueSoon = SURPLUS_LINES_TAXES.filter((t) => t.status === "Due Soon");

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/wholesaler" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Wholesale hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Wholesale · Surplus-lines tax</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Surplus-lines tax tracker</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Per-state filings. Surplus-lines brokers collect tax on every E&amp;S placement and remit per state schedule.
          </p>
        </div>
        <div className="text-right">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">YTD tax owed</div>
          <div className="text-2xl font-bold text-brand-700 tabular-nums">${total.toLocaleString()}</div>
        </div>
      </div>

      {(overdue.length > 0 || dueSoon.length > 0) && (
        <Card className="p-4 bg-amber-50/40 border-amber-200">
          <div className="flex items-start gap-2 text-sm text-amber-900">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
            <div>
              <b>{overdue.length} overdue</b> · <b>{dueSoon.length} due soon</b> — file ASAP to avoid state DOI penalties.
            </div>
          </div>
        </Card>
      )}

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                <th className="text-left px-3 py-2">State</th>
                <th className="text-right px-3 py-2">Rate</th>
                <th className="text-right px-3 py-2">YTD tax owed</th>
                <th className="text-left px-3 py-2">Filing due</th>
                <th className="text-left px-3 py-2">Status</th>
                <th className="text-right px-3 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {SURPLUS_LINES_TAXES.map((t) => {
                const tone = TONE[t.status];
                return (
                  <tr key={t.state} className={cn(
                    "border-t border-brand-100 hover:bg-brand-50/40 transition",
                    t.status === "Overdue" && "bg-rose-50/30",
                  )}>
                    <td className="px-3 py-2.5 font-bold text-ink">{t.state}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{t.rate}%</td>
                    <td className="px-3 py-2.5 text-right tabular-nums font-semibold">${t.ytdTaxOwed.toLocaleString()}</td>
                    <td className="px-3 py-2.5">{new Date(t.filingDue).toLocaleDateString()}</td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{t.status}</span>
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      <Button variant="secondary" size="md" className="!h-8 !px-2 !text-[11px]"><Download className="w-3 h-3" /> Filing pkg</Button>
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
