"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { KanbanBoard, type KanbanItem } from "@/components/ops/KanbanBoard";
import { PIPELINE_STAGES, SUBMISSIONS, type PipelineStage } from "@/lib/content/carrier-ops";
import { cn } from "@/lib/cn";

export default function Page() {
  const [q, setQ] = useState("");
  const [lobFilter, setLobFilter] = useState<string>("ALL");

  const lobs = useMemo(() => {
    const set = new Set<string>();
    SUBMISSIONS.forEach((s) => set.add(s.lob));
    return ["ALL", ...Array.from(set).sort()];
  }, []);

  const items: KanbanItem<PipelineStage>[] = useMemo(() => {
    return SUBMISSIONS
      .filter((s) => (lobFilter === "ALL" ? true : s.lob === lobFilter))
      .filter((s) => q.trim() === "" || s.insured.toLowerCase().includes(q.toLowerCase()) || s.agent.toLowerCase().includes(q.toLowerCase()))
      .map((s) => ({
        id: s.id,
        stage: s.stage,
        title: s.insured,
        subtitle: `${s.lob} · ${s.state} · ${s.agent}`,
        meta: [
          { k: "Premium", v: `$${s.premium.toLocaleString()}` },
          { k: "UW", v: s.underwriter },
          { k: "Days open", v: String(s.daysOpen) },
          ...(s.hitProb ? [{ k: "Hit prob", v: `${s.hitProb}%` }] : []),
        ],
        badges: [
          { label: s.agentType },
          ...(s.reason ? [{ label: "lost: " + s.reason.slice(0, 28) + (s.reason.length > 28 ? "…" : ""), tone: { bg: "#FEE2E2", fg: "#B91C1C" } }] : []),
        ],
      }));
  }, [q, lobFilter]);

  const totalPremium = useMemo(() => SUBMISSIONS.filter((s) => s.stage !== "LOST").reduce((sum, s) => sum + s.premium, 0), []);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/carrier" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Carrier hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Carrier · Pipeline</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Submissions pipeline</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Every inbound submission across the 5 stages. Click a card to open it (next milestone).
            Track hit probability, days open, and underwriter assignment.
          </p>
        </div>
        <div className="text-right">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Active pipeline value</div>
          <div className="text-2xl font-bold text-brand-700 tabular-nums">${(totalPremium / 1000).toFixed(0)}K</div>
        </div>
      </div>

      {/* Filters */}
      <div className="qi-card p-3 flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex-1 min-w-0">
          <Input
            icon={<Search className="w-4 h-4" />}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by insured or agent…"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-ink-mute" />
          <span className="text-[11px] text-ink-mute mr-1">LoB</span>
          {lobs.slice(0, 8).map((l) => (
            <button
              key={l}
              onClick={() => setLobFilter(l)}
              className={cn(
                "h-7 px-2.5 rounded-full text-[10px] font-semibold border transition",
                lobFilter === l ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {l === "ALL" ? "All" : l}
            </button>
          ))}
        </div>
      </div>

      {/* Stage counts */}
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

      {/* Board */}
      <KanbanBoard stages={PIPELINE_STAGES} items={items} />
    </div>
  );
}
