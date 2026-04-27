"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, AlertTriangle, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TREATY_RENEWALS, type TreatyRenewal } from "@/lib/content/mga-deep";
import { programById } from "@/lib/content/mga-ops";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const STATUS_TONE: Record<TreatyRenewal["status"], { bg: string; fg: string }> = {
  Approaching:     { bg: "#FEF3C7", fg: "#B45309" },
  "In Negotiation":{ bg: "#DBEAFE", fg: "#1D4ED8" },
  Quoted:          { bg: "#FCE7F3", fg: "#BE185D" },
  Bound:           { bg: "#DCFCE7", fg: "#15803D" },
  Lapsed:          { bg: "#FEE2E2", fg: "#B91C1C" },
};

export default function Page() {
  const today = new Date();
  const enriched = useMemo(() => {
    return TREATY_RENEWALS
      .map((r) => {
        const d = new Date(r.renewalDate);
        const days = Math.round((d.getTime() - today.getTime()) / 86400000);
        return { ...r, days, date: d };
      })
      .sort((a, b) => a.days - b.days);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const buckets = [
    { label: "Lapsed",         test: (d: number) => d < 0 },
    { label: "Next 30 days",   test: (d: number) => d >= 0 && d <= 30 },
    { label: "31–90 days",     test: (d: number) => d > 30 && d <= 90 },
    { label: "91–180 days",    test: (d: number) => d > 90 && d <= 180 },
    { label: "180+ days",      test: (d: number) => d > 180 },
  ];

  const grouped = buckets.map((b) => ({ ...b, rows: enriched.filter((r) => b.test(r.days)) }))
    .filter((g) => g.rows.length > 0);

  const totalCeded = enriched.filter((r) => r.status !== "Lapsed").reduce((s, r) => s + r.expectedPremium * r.cededShare / 100, 0);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/mga" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> MGA hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">MGA · Treaty renewals</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Treaty renewal calendar</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Reinsurance treaties up for renewal across all programs. Status, days-to-renewal, ceded share, and the broker handling placement.
          </p>
        </div>
        <Card className="p-4 min-w-[220px]">
          <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">Annualised ceded premium at risk</div>
          <div className="mt-1 text-2xl font-bold text-brand-700 tabular-nums">${(totalCeded / 1e6).toFixed(1)}M</div>
        </Card>
      </div>

      {grouped.map((b) => (
        <Card key={b.label} className="p-0 overflow-hidden">
          <div className="px-5 py-3 border-b border-brand-100 flex items-center justify-between">
            <div className="text-sm font-bold text-ink inline-flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-ink-mute" />
              {b.label}
            </div>
            <div className="text-[11px] text-ink-mute">
              {b.rows.length} treat{b.rows.length === 1 ? "y" : "ies"} · ${(b.rows.reduce((s, r) => s + r.expectedPremium * r.cededShare / 100, 0) / 1e6).toFixed(2)}M ceded
            </div>
          </div>
          <div className="divide-y divide-brand-100">
            {b.rows.map((r) => {
              const program = programById(r.programId);
              const tone = STATUS_TONE[r.status];
              const urgent = r.days >= 0 && r.days <= 30 && r.status !== "Bound";
              return (
                <div key={r.id} className={cn("p-4 transition", urgent && "bg-rose-50/30")}>
                  <div className="flex items-start gap-3 flex-wrap">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="text-sm font-bold text-ink">{program?.name ?? r.programId}</div>
                        <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                          {r.status}
                        </span>
                        {urgent && (
                          <span className="inline-flex items-center gap-1 h-5 px-2 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                            <AlertTriangle className="w-3 h-3" /> {r.days}d
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-[12px] text-ink-soft">
                        Reinsurer: <CompanyLink name={r.reinsurer} className="font-semibold" fallbackClass="text-ink font-semibold" />
                        {r.brokerName && <span className="text-ink-mute"> · via {r.brokerName}</span>}
                      </div>
                      {r.notes && <div className="text-[11px] text-ink-mute mt-1.5">{r.notes}</div>}
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-[11px] shrink-0">
                      <Cell k="Renewal" v={r.date.toLocaleDateString()} />
                      <Cell k="Days" v={r.days < 0 ? `${Math.abs(r.days)} ago` : `${r.days}d`} />
                      <Cell k="Ceded prem" v={`$${(r.expectedPremium * r.cededShare / 1e8).toFixed(2)}M`} />
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Link href={`/mga/programs/${r.programId}`}>
                        <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]">Program <ArrowRight className="w-3 h-3" /></Button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      ))}
    </div>
  );
}

function Cell({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-ink-mute text-[10px]">{k}</div>
      <div className="text-ink font-semibold whitespace-nowrap">{v}</div>
    </div>
  );
}
