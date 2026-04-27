"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { KanbanBoard, type KanbanItem } from "@/components/ops/KanbanBoard";
import { ACCOUNTS, PIPELINE_STAGES, type AccountStage } from "@/lib/content/broker-ops";

export default function Page() {
  const [q, setQ] = useState("");

  const items: KanbanItem<AccountStage>[] = useMemo(() => {
    return ACCOUNTS
      .filter((a) => q.trim() === "" || a.insured.toLowerCase().includes(q.toLowerCase()) || a.industry.toLowerCase().includes(q.toLowerCase()))
      .map((a) => ({
        id: a.id,
        stage: a.stage,
        title: a.insured,
        subtitle: `${a.industry} · ${a.state}`,
        meta: [
          { k: "Est. prem", v: `$${a.premiumEstimate.toLocaleString()}` },
          { k: "Owner", v: a.primaryContact },
          { k: "Markets", v: `${a.marketsApproached}` },
          { k: "Quotes", v: `${a.quotesIn}` },
        ],
        badges: a.nextAction ? [{ label: a.nextAction.slice(0, 28) + (a.nextAction.length > 28 ? "…" : "") }] : undefined,
      }));
  }, [q]);

  const totals = useMemo(() => {
    const inFlight = ACCOUNTS.filter((a) => a.stage !== "LOST" && a.stage !== "BOUND");
    return {
      count: inFlight.length,
      premium: inFlight.reduce((s, a) => s + a.premiumEstimate, 0),
    };
  }, []);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/broker" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Broker hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Broker · Pipeline</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Account pipeline</h1>
          <p className="text-ink-soft mt-1.5">Prospects through marketing through bound. Track markets approached + quotes in.</p>
        </div>
        <div className="text-right">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Active pipeline value</div>
          <div className="text-2xl font-bold text-brand-700 tabular-nums">${(totals.premium / 1000).toFixed(0)}K</div>
          <div className="text-[11px] text-ink-mute">{totals.count} accounts in flight</div>
        </div>
      </div>

      <div className="qi-card p-3">
        <Input icon={<Search className="w-4 h-4" />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search accounts…" />
      </div>

      <div className="grid grid-cols-5 gap-2">
        {PIPELINE_STAGES.map((s) => {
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

      <KanbanBoard stages={PIPELINE_STAGES} items={items} />
    </div>
  );
}
