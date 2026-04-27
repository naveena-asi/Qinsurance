"use client";

import Link from "next/link";
import { ArrowLeft, Layers, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { RETROS, TREATIES } from "@/lib/content/desk-data";
import { CompanyLink } from "@/components/directory/CompanyLink";

export default function Page() {
  const total = RETROS.reduce((s, r) => s + r.expectedPremium, 0);

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/reinsurer" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Reinsurer hub
      </Link>

      <div>
        <div className="qi-chip mb-3">Reinsurer · Retrocessions</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Retrocessions</h1>
        <p className="text-ink-soft mt-1.5">Risk you cede out of your treaty book to retrocessionaires (your reinsurance panel).</p>
      </div>

      <Card className="p-4">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Total expected premium ceded</div>
        <div className="mt-1 text-2xl font-bold text-brand-700 tabular-nums">${(total / 1e6).toFixed(2)}M</div>
      </Card>

      <div className="space-y-3">
        {RETROS.map((r) => {
          const source = TREATIES.find((t) => t.id === r.fromTreaty);
          return (
            <Card key={r.id} className="p-5">
              <div className="flex items-start gap-3">
                <span
                  className="w-10 h-10 rounded-tile text-white flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
                >
                  <Layers className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-bold text-ink">{r.id}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold bg-brand-50 text-brand-700 border border-brand-100">
                      {r.cededShare}% ceded
                    </span>
                  </div>
                  <div className="mt-1 text-sm text-ink-soft">
                    From <Link href="/reinsurer/treaties" className="font-mono text-brand-700 hover:underline">{r.fromTreaty}</Link>
                    {source && <span className="text-ink-mute"> · {source.lob}</span>}
                  </div>
                  <div className="mt-1 text-sm">
                    Retrocedent: <CompanyLink name={r.retroPartner} className="font-semibold" fallbackClass="text-ink font-semibold" />
                  </div>
                  <div className="mt-1 text-[11px] text-ink-mute">{r.layer}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10px] text-ink-mute">Expected premium</div>
                  <div className="text-lg font-bold text-ink tabular-nums">${(r.expectedPremium / 1e6).toFixed(2)}M</div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
