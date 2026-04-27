"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { KanbanBoard, type KanbanItem } from "@/components/ops/KanbanBoard";
import { WHOLESALE_SUBMISSIONS, WHOLESALE_STAGES } from "@/lib/content/wholesaler-ops";
import { CompanyLink } from "@/components/directory/CompanyLink";

export default function Page() {
  const [q, setQ] = useState("");

  const items = useMemo<KanbanItem<typeof WHOLESALE_STAGES[number]["id"]>[]>(() => {
    return WHOLESALE_SUBMISSIONS
      .filter((s) => q.trim() === "" || s.insured.toLowerCase().includes(q.toLowerCase()) || s.retailerName.toLowerCase().includes(q.toLowerCase()))
      .map((s) => ({
        id: s.id,
        stage: s.status,
        title: s.insured,
        subtitle: `${s.lob} · ${s.state} · from ${s.retailerName}`,
        meta: [
          { k: "Premium", v: `$${s.premiumEstimate.toLocaleString()}` },
          { k: "Markets", v: String(s.marketsApproached.length) },
          { k: "Quotes", v: String(s.quotesIn) },
          { k: "SL tax", v: `$${s.surplusLinesTax.toLocaleString()}` },
        ],
        badges: [
          { label: s.diligentSearchOk ? "Diligent search ✓" : "Need affidavit", tone: s.diligentSearchOk ? { bg: "#DCFCE7", fg: "#15803D" } : { bg: "#FEE2E2", fg: "#B91C1C" } },
        ],
      }));
  }, [q]);

  const noAffidavit = WHOLESALE_SUBMISSIONS.filter((s) => !s.diligentSearchOk).length;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/wholesaler" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Wholesale hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Wholesale · Submissions</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Submissions pipeline</h1>
          <p className="text-ink-soft mt-1.5">5 stages from retail-broker inbox to bound. Each card flags diligent-search affidavit status.</p>
        </div>
        {noAffidavit > 0 && (
          <Card className="p-3 border-amber-200 bg-amber-50/40">
            <div className="text-[11px] font-semibold text-amber-900 inline-flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              {noAffidavit} submission{noAffidavit === 1 ? "" : "s"} need diligent-search affidavit
            </div>
          </Card>
        )}
      </div>

      <div className="qi-card p-3">
        <Input icon={<Search className="w-4 h-4" />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by insured or retail broker…" />
      </div>

      <div className="grid grid-cols-5 gap-2">
        {WHOLESALE_STAGES.map((s) => {
          const count = items.filter((i) => i.stage === s.id).length;
          return (
            <Card key={s.id} className="p-3 text-center">
              <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: s.tone.bg, color: s.tone.fg }}>
                {s.label}
              </span>
              <div className="mt-1 text-2xl font-bold text-ink tabular-nums">{count}</div>
            </Card>
          );
        })}
      </div>

      <KanbanBoard stages={[...WHOLESALE_STAGES]} items={items} />

      {/* Detail table for context */}
      <Card className="p-0 overflow-hidden">
        <div className="px-4 py-3 border-b border-brand-100 text-[11px] uppercase tracking-wider font-semibold text-ink-mute">
          Submissions table
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                <th className="text-left px-3 py-2">Insured</th>
                <th className="text-left px-3 py-2">Retailer</th>
                <th className="text-left px-3 py-2">LoB</th>
                <th className="text-left px-3 py-2">State</th>
                <th className="text-right px-3 py-2">Premium</th>
                <th className="text-left px-3 py-2">Markets approached</th>
                <th className="text-left px-3 py-2">Diligent search</th>
              </tr>
            </thead>
            <tbody>
              {WHOLESALE_SUBMISSIONS.map((s) => (
                <tr key={s.id} className="border-t border-brand-100 hover:bg-brand-50/40 transition">
                  <td className="px-3 py-2.5 font-semibold">
                    <Link href={`/wholesaler/pipeline/${s.id}`} className="hover:text-brand-700 hover:underline">{s.insured}</Link>
                  </td>
                  <td className="px-3 py-2.5"><CompanyLink name={s.retailerName} fallbackClass="text-ink" /></td>
                  <td className="px-3 py-2.5">{s.lob}</td>
                  <td className="px-3 py-2.5">{s.state}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">${s.premiumEstimate.toLocaleString()}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex flex-wrap gap-1">
                      {s.marketsApproached.map((m) => (
                        <span key={m} className="text-[10px]"><CompanyLink name={m} fallbackClass="text-ink-soft" /></span>
                      ))}
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    {s.diligentSearchOk
                      ? <span className="inline-flex items-center gap-1 text-emerald-700 text-[11px] font-semibold"><CheckCircle2 className="w-3 h-3" /> On file</span>
                      : <span className="inline-flex items-center gap-1 text-rose-700 text-[11px] font-semibold"><AlertTriangle className="w-3 h-3" /> Missing</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
