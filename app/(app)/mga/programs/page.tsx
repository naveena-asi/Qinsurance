"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Plus, Pause } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PROGRAMS, type ProgramStatus } from "@/lib/content/mga-ops";
import { cn } from "@/lib/cn";

const STATUSES: { id: ProgramStatus | "ALL"; label: string }[] = [
  { id: "ALL", label: "All" },
  { id: "ACTIVE", label: "Active" },
  { id: "PENDING_CARRIER", label: "Pending carrier" },
  { id: "DRAFT", label: "Draft" },
  { id: "PAUSED", label: "Paused" },
  { id: "WIND_DOWN", label: "Wind-down" },
];

const STATUS_TONE: Record<ProgramStatus, { bg: string; fg: string }> = {
  DRAFT:           { bg: "#EDE9FE", fg: "#581585" },
  PENDING_CARRIER: { bg: "#FEF3C7", fg: "#B45309" },
  ACTIVE:          { bg: "#DCFCE7", fg: "#15803D" },
  PAUSED:          { bg: "#FEE2E2", fg: "#B91C1C" },
  WIND_DOWN:       { bg: "#F3F4F6", fg: "#475569" },
};

export default function Page() {
  const [filter, setFilter] = useState<ProgramStatus | "ALL">("ALL");
  const list = useMemo(() => filter === "ALL" ? PROGRAMS : PROGRAMS.filter((p) => p.status === filter), [filter]);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/mga" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> MGA hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">MGA · Programs</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Programs</h1>
          <p className="text-ink-soft mt-1.5">Each program = carrier paper + reinsurance panel + UW guidelines + capacity.</p>
        </div>
        <Link href="/mga/programs/new"><Button><Plus className="w-4 h-4" /> Create program</Button></Link>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {STATUSES.map((s) => {
          const active = filter === s.id;
          const count = s.id === "ALL" ? PROGRAMS.length : PROGRAMS.filter((p) => p.status === s.id).length;
          return (
            <button
              key={s.id}
              onClick={() => setFilter(s.id)}
              className={cn(
                "h-8 px-3 rounded-full text-[11px] font-semibold border transition inline-flex items-center gap-1.5",
                active ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {s.label}
              <span className={cn("text-[10px] tabular-nums", active ? "text-white/80" : "text-ink-mute")}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-3">
        {list.map((p) => {
          const tone = STATUS_TONE[p.status];
          return (
            <Link key={p.id} href={`/mga/programs/${p.id}`}>
              <Card interactive className="p-5 h-full">
                <div className="flex items-start gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="text-base font-bold text-ink truncate">{p.name}</div>
                      <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                        {p.status.replace("_", " ")}
                      </span>
                      {p.status === "PAUSED" && <Pause className="w-3 h-3 text-rose-600" />}
                    </div>
                    <div className="text-[11px] text-ink-mute mt-0.5">{p.lob} · fronted by {p.fronting.carrierName}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-ink-mute" />
                </div>

                <div className="mt-3 text-xs text-ink-soft leading-snug line-clamp-2">{p.targetMarket}</div>

                <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-[11px]">
                  <Stat k="YTD GWP" v={`$${p.livePremiumM}M`} />
                  <Stat k="Capacity" v={`$${p.fronting.capacity}M`} />
                  <Stat k="Ceded" v={`${p.fronting.cededPct}%`} />
                  <Stat k="Combined" v={p.combinedRatio ? `${p.combinedRatio}%` : "—"} />
                </div>

                {p.policiesInForce > 0 && (
                  <div className="mt-3 pt-3 border-t border-brand-100 flex items-center justify-between text-[11px]">
                    <span className="text-ink-mute">Policies in force</span>
                    <span className="text-ink font-semibold">{p.policiesInForce.toLocaleString()}</span>
                  </div>
                )}

                {p.pausedReason && (
                  <div className="mt-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-[11px] p-2">
                    <b>Paused:</b> {p.pausedReason}
                  </div>
                )}
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-ink-mute">{k}</span>
      <span className="text-ink font-semibold tabular-nums">{v}</span>
    </div>
  );
}
