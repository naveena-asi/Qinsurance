"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Circle, Clock, ListChecks } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DUE_DILIGENCE, type DueDiligenceItem } from "@/lib/content/mga-ops";
import { cn } from "@/lib/cn";

const STATUS_TONE: Record<DueDiligenceItem["status"], { bg: string; fg: string; label: string; icon: React.ComponentType<{ className?: string }> }> = {
  OPEN:        { bg: "#FEE2E2", fg: "#B91C1C", label: "Open",        icon: Circle },
  IN_PROGRESS: { bg: "#FEF3C7", fg: "#B45309", label: "In progress", icon: Clock },
  COMPLETE:    { bg: "#DCFCE7", fg: "#15803D", label: "Complete",    icon: CheckCircle2 },
};

const CATEGORY_TONE: Record<DueDiligenceItem["category"], { bg: string; fg: string }> = {
  Financial:   { bg: "#EDE9FE", fg: "#581585" },
  Regulatory:  { bg: "#DBEAFE", fg: "#1D4ED8" },
  Operational: { bg: "#FEF3C7", fg: "#B45309" },
  Reinsurance: { bg: "#FCE7F3", fg: "#BE185D" },
  Legal:       { bg: "#F3F4F6", fg: "#475569" },
};

export default function Page() {
  const [items, setItems] = useState(DUE_DILIGENCE);

  function cycle(id: string) {
    setItems((list) => list.map((i) => {
      if (i.id !== id) return i;
      const next: DueDiligenceItem["status"] =
        i.status === "OPEN" ? "IN_PROGRESS" :
        i.status === "IN_PROGRESS" ? "COMPLETE" :
        "OPEN";
      return { ...i, status: next };
    }));
  }

  const counts = items.reduce((m, i) => ({ ...m, [i.status]: (m[i.status] ?? 0) + 1 }), {} as Record<DueDiligenceItem["status"], number>);
  const pct = Math.round(((counts.COMPLETE ?? 0) / items.length) * 100);

  const groups = ["Financial", "Regulatory", "Operational", "Reinsurance", "Legal"] as const;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/mga" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> MGA hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">MGA · Due diligence</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Fronting carrier due diligence</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            13-item checklist that runs every time we onboard a new fronting carrier. Cycles
            <b> Open → In progress → Complete</b> per item.
          </p>
        </div>
        <Card className="p-4 min-w-[220px]">
          <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">Completion</div>
          <div className="mt-1 text-3xl font-bold text-brand-700 tabular-nums">{pct}%</div>
          <div className="mt-2 h-2 rounded-full bg-ink-line/60 overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }} />
          </div>
          <div className="mt-2 text-[11px] text-ink-mute">
            {counts.COMPLETE ?? 0} done · {counts.IN_PROGRESS ?? 0} in progress · {counts.OPEN ?? 0} open
          </div>
        </Card>
      </div>

      {groups.map((cat) => {
        const list = items.filter((i) => i.category === cat);
        if (list.length === 0) return null;
        const tone = CATEGORY_TONE[cat];
        return (
          <Card key={cat} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex items-center h-6 px-2.5 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                  {cat}
                </span>
                <span className="text-[11px] text-ink-mute">
                  {list.filter((i) => i.status === "COMPLETE").length} of {list.length} complete
                </span>
              </div>
              <ListChecks className="w-4 h-4 text-ink-mute" />
            </div>
            <div className="space-y-2">
              {list.map((it) => {
                const s = STATUS_TONE[it.status];
                const Icon = s.icon;
                return (
                  <div
                    key={it.id}
                    className={cn(
                      "rounded-card border p-3 flex items-start gap-3 transition",
                      it.status === "COMPLETE" ? "bg-emerald-50/30 border-emerald-100" :
                      it.status === "IN_PROGRESS" ? "bg-amber-50/30 border-amber-100" :
                      "bg-white border-ink-line",
                    )}
                  >
                    <button
                      onClick={() => cycle(it.id)}
                      className="shrink-0 mt-0.5 transition hover:scale-110"
                      style={{ color: s.fg }}
                      aria-label="Toggle status"
                    >
                      <Icon className="w-5 h-5" />
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="text-sm font-bold text-ink">{it.item}</div>
                        <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: s.bg, color: s.fg }}>{s.label}</span>
                      </div>
                      <div className="text-[11px] text-ink-soft mt-0.5">{it.detail}</div>
                      <div className="mt-2 flex items-center gap-3 text-[10px] text-ink-mute">
                        <span><b className="text-ink">Owner:</b> {it.owner}</span>
                        {it.dueAt && <span><b className="text-ink">Due:</b> {new Date(it.dueAt).toLocaleDateString()}</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
