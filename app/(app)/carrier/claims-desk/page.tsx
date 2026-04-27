"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle, Filter, ArrowRight, UserCheck, Inbox } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CLAIM_QUEUE, ADJUSTERS, type ClaimQueueItem } from "@/lib/content/desk-data";
import { cn } from "@/lib/cn";

const STATUS_COLORS: Record<ClaimQueueItem["status"], { bg: string; fg: string }> = {
  "FNOL Triage":      { bg: "#EDE9FE", fg: "#581585" },
  "Coverage Review":  { bg: "#FEF3C7", fg: "#B45309" },
  "Investigation":    { bg: "#DBEAFE", fg: "#1D4ED8" },
  "Negotiation":      { bg: "#FCE7F3", fg: "#BE185D" },
  "Awaiting Auth":    { bg: "#FED7AA", fg: "#9A3412" },
  "Subrogation":      { bg: "#DCFCE7", fg: "#15803D" },
};

const PRIORITY_TONE = {
  high: { bg: "#FEE2E2", fg: "#B91C1C" },
  med:  { bg: "#FEF3C7", fg: "#B45309" },
  low:  { bg: "#DCFCE7", fg: "#15803D" },
} as const;

export default function Page() {
  const [filter, setFilter] = useState<"ALL" | ClaimQueueItem["priority"]>("ALL");

  const filtered = useMemo(
    () => CLAIM_QUEUE.filter((c) => filter === "ALL" || c.priority === filter),
    [filter],
  );

  const totalReserve = CLAIM_QUEUE.reduce((s, c) => s + c.reserve, 0);
  const fraudFlags = CLAIM_QUEUE.filter((c) => c.fraudScore > 0.3).length;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/carrier" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Carrier hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Carrier · Adjuster desk</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Adjuster desk</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Open claims by stage. Triage FNOLs, review coverage, investigate, negotiate, settle. Adjuster caseload at a glance.
          </p>
        </div>
        <div className="text-right">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Total reserves</div>
          <div className="text-2xl font-bold text-brand-700 tabular-nums">${totalReserve.toLocaleString()}</div>
          {fraudFlags > 0 && (
            <div className="mt-1 text-[11px] text-rose-700 inline-flex items-center gap-1 justify-end">
              <AlertTriangle className="w-3 h-3" /> {fraudFlags} fraud-flagged
            </div>
          )}
        </div>
      </div>

      {/* Adjuster caseload */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3 inline-flex items-center gap-1.5">
          <UserCheck className="w-3.5 h-3.5" /> Adjuster caseload
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {ADJUSTERS.map((a) => {
            const utilization = (a.caseload / a.capacity) * 100;
            return (
              <div key={a.id} className="qi-card p-3">
                <div className="text-sm font-bold text-ink">{a.id}</div>
                <div className="text-[11px] text-ink-mute">{a.specialty}</div>
                <div className="mt-2 flex items-end justify-between text-xs">
                  <span className="text-ink-soft">Caseload</span>
                  <span className="text-ink font-semibold">{a.caseload} / {a.capacity}</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-ink-line/60 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, utilization)}%`,
                      background: utilization > 90 ? "#EF4444" : utilization > 75 ? "#F59E0B" : "linear-gradient(90deg,#6a1b9a,#9c4dcc)",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Priority filter */}
      <div className="qi-card p-3 flex items-center gap-2 flex-wrap">
        <Filter className="w-3.5 h-3.5 text-ink-mute" />
        <span className="text-[11px] text-ink-mute mr-1">Priority</span>
        {(["ALL", "high", "med", "low"] as const).map((p) => (
          <button
            key={p}
            onClick={() => setFilter(p)}
            className={cn(
              "h-7 px-2.5 rounded-full text-[11px] font-semibold border transition capitalize",
              filter === p ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
            )}
          >
            {p === "ALL" ? "All" : p}
          </button>
        ))}
      </div>

      {/* Claims */}
      <div className="space-y-2">
        {filtered.map((c) => {
          const stoneTone = STATUS_COLORS[c.status];
          const priorityTone = PRIORITY_TONE[c.priority];
          return (
            <Card key={c.id} className="p-4">
              <div className="flex items-start gap-3 flex-wrap">
                <span
                  className="w-10 h-10 rounded-tile flex items-center justify-center text-white shrink-0"
                  style={{ background: c.severity === "Heavy" ? "linear-gradient(135deg,#EF4444,#DC2626)" : c.severity === "Moderate" ? "linear-gradient(135deg,#F59E0B,#D97706)" : "linear-gradient(135deg,#10B981,#059669)" }}
                >
                  <AlertTriangle className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-bold text-ink">{c.id}</span>
                    <span className="text-sm font-semibold text-ink">{c.insured}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: stoneTone.bg, color: stoneTone.fg }}>
                      {c.status}
                    </span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: priorityTone.bg, color: priorityTone.fg }}>
                      {c.priority}
                    </span>
                    {c.fraudScore > 0.3 && (
                      <span className="inline-flex items-center gap-1 h-5 px-2 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                        <AlertTriangle className="w-3 h-3" /> SIU
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-ink-mute mt-0.5">
                    {c.lob} · {c.lossType} · {c.state} · policy {c.policyNumber}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <div className="text-[10px] text-ink-mute">Reserve</div>
                    <div className="text-sm font-bold text-ink tabular-nums">${c.reserve.toLocaleString()}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-ink-mute">Open</div>
                    <div className="text-sm font-semibold text-ink tabular-nums">{c.age}d</div>
                  </div>
                  <Link href="/flow/claims/try"><Button size="md" className="!h-8 !px-2.5">Open <ArrowRight className="w-3.5 h-3.5" /></Button></Link>
                </div>
              </div>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <Card className="p-8 text-center">
            <Inbox className="w-6 h-6 mx-auto text-ink-mute" />
            <div className="mt-2 text-ink font-semibold">No claims at this priority</div>
          </Card>
        )}
      </div>
    </div>
  );
}
