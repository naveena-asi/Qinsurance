"use client";

import Link from "next/link";
import { ArrowLeft, BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { TREATIES } from "@/lib/content/desk-data";

export default function Page() {
  const byCedent = aggregate("cedent");
  const byLob = aggregate("lob");

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/reinsurer" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Reinsurer hub
      </Link>

      <div>
        <div className="qi-chip mb-3">Reinsurer · Portfolio</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Portfolio analytics</h1>
        <p className="text-ink-soft mt-1.5">Loss ratio by cedent, by line — across the whole assumed book.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5" /> By cedent
          </div>
          <div className="mt-4 space-y-2.5">
            {byCedent.map((row) => (
              <BarRow key={row.label} label={row.label} prem={row.prem} loss={row.loss} max={Math.max(...byCedent.map((r) => r.prem))} />
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5" /> By line of business
          </div>
          <div className="mt-4 space-y-2.5">
            {byLob.map((row) => (
              <BarRow key={row.label} label={row.label} prem={row.prem} loss={row.loss} max={Math.max(...byLob.map((r) => r.prem))} />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function aggregate(key: "cedent" | "lob") {
  const m = new Map<string, { prem: number; loss: number }>();
  for (const t of TREATIES) {
    const k = t[key];
    const v = m.get(k) ?? { prem: 0, loss: 0 };
    v.prem += t.premiumYTD;
    v.loss += t.lossYTD;
    m.set(k, v);
  }
  return Array.from(m.entries()).map(([label, v]) => ({ label, ...v })).sort((a, b) => b.prem - a.prem);
}

function BarRow({ label, prem, loss, max }: { label: string; prem: number; loss: number; max: number }) {
  const lr = prem ? (loss / prem) * 100 : 0;
  const widthPct = (prem / max) * 100;
  return (
    <div>
      <div className="flex items-end justify-between text-xs mb-1">
        <span className="text-ink font-semibold">{label}</span>
        <span className="text-ink-soft tabular-nums">
          ${(prem / 1e6).toFixed(2)}M <span className="text-ink-mute mx-1">·</span> {lr.toFixed(0)}% LR
        </span>
      </div>
      <div className="h-2.5 rounded-full bg-ink-line/50 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${widthPct}%`, background: lr > 70 ? "linear-gradient(90deg,#F59E0B,#EF4444)" : "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }} />
      </div>
    </div>
  );
}
