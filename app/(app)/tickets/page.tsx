"use client";

import { useMemo, useState } from "react";
import { Filter, Search, Plus, AlertTriangle, Clock, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { TICKETS, type TicketStatus, type TicketPriority } from "@/lib/content/round6-data";
import { cn } from "@/lib/cn";

const STATUS_TONE: Record<TicketStatus, { bg: string; fg: string }> = {
  Open:                  { bg: "#EDE9FE", fg: "#581585" },
  "In Progress":         { bg: "#FEF3C7", fg: "#B45309" },
  "Waiting on Customer": { bg: "#DBEAFE", fg: "#1D4ED8" },
  Resolved:              { bg: "#DCFCE7", fg: "#15803D" },
  Closed:                { bg: "#F3F4F6", fg: "#475569" },
};

const PRIORITY_TONE: Record<TicketPriority, { bg: string; fg: string }> = {
  P1: { bg: "#FEE2E2", fg: "#B91C1C" },
  P2: { bg: "#FEF3C7", fg: "#B45309" },
  P3: { bg: "#DBEAFE", fg: "#1D4ED8" },
  P4: { bg: "#F3F4F6", fg: "#475569" },
};

export default function Page() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"ALL" | TicketStatus>("ALL");
  const [priority, setPriority] = useState<"ALL" | TicketPriority>("ALL");

  const filtered = useMemo(() => {
    return TICKETS
      .filter((t) => filter === "ALL" || t.status === filter)
      .filter((t) => priority === "ALL" || t.priority === priority)
      .filter((t) => q.trim() === "" || t.subject.toLowerCase().includes(q.toLowerCase()) || t.requester.toLowerCase().includes(q.toLowerCase()));
  }, [q, filter, priority]);

  const open = TICKETS.filter((t) => t.status === "Open").length;
  const inProgress = TICKETS.filter((t) => t.status === "In Progress").length;
  const slaBreaches = TICKETS.filter((t) => t.ageHours > t.slaHours && t.status !== "Resolved" && t.status !== "Closed").length;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Service desk</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Tickets</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Customer service queue — billing, coverage, claims, login issues, policy changes. SLA + priority routing.
          </p>
        </div>
        <Button><Plus className="w-4 h-4" /> New ticket</Button>
      </div>

      <div className="grid sm:grid-cols-4 gap-3">
        <Stat k="Open" v={String(open)} sub="awaiting first reply" tone="brand" />
        <Stat k="In progress" v={String(inProgress)} sub="being worked" />
        <Stat k="SLA breaches" v={String(slaBreaches)} sub="over SLA hours" tone={slaBreaches > 0 ? "rose" : "emerald"} />
        <Stat k="Avg first response" v={"42m"} sub="last 7 days" />
      </div>

      <div className="qi-card p-3 flex flex-col md:flex-row gap-3">
        <Input icon={<Search className="w-4 h-4" />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search subject or requester…" />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-3.5 h-3.5 text-ink-mute" />
        <span className="text-[11px] text-ink-mute mr-1">Status</span>
        {(["ALL", "Open", "In Progress", "Waiting on Customer", "Resolved", "Closed"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "h-7 px-2.5 rounded-full text-[11px] font-semibold border transition",
              filter === s ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
            )}
          >
            {s === "ALL" ? "All" : s}
          </button>
        ))}
        <span className="text-[11px] text-ink-mute mx-2">·</span>
        <span className="text-[11px] text-ink-mute mr-1">Priority</span>
        {(["ALL", "P1", "P2", "P3", "P4"] as const).map((p) => (
          <button
            key={p}
            onClick={() => setPriority(p)}
            className={cn(
              "h-7 px-2.5 rounded-full text-[11px] font-semibold border transition",
              priority === p ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
            )}
          >
            {p === "ALL" ? "All" : p}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map((t) => {
          const sTone = STATUS_TONE[t.status];
          const pTone = PRIORITY_TONE[t.priority];
          const slaBreach = t.ageHours > t.slaHours && t.status !== "Resolved" && t.status !== "Closed";
          return (
            <Card key={t.id} className={cn("p-4", slaBreach && "border-rose-200 bg-rose-50/20")}>
              <div className="flex items-start gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-bold text-ink">{t.id}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: sTone.bg, color: sTone.fg }}>{t.status}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: pTone.bg, color: pTone.fg }}>{t.priority}</span>
                    <span className="qi-chip !h-5 !px-2 !text-[10px]">{t.category}</span>
                    {slaBreach && (
                      <span className="inline-flex items-center gap-1 h-5 px-2 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                        <AlertTriangle className="w-3 h-3" /> SLA breach
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-sm font-bold text-ink">{t.subject}</div>
                  <div className="text-[12px] text-ink-soft mt-0.5">{t.requester} · {t.requesterEmail}{t.policyNumber && <> · <span className="font-mono">{t.policyNumber}</span></>}</div>
                  <div className="text-[12px] text-ink-mute mt-1">{t.preview}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10px] text-ink-mute">Assigned</div>
                  <div className="text-sm font-semibold text-ink">{t.assignedTo}</div>
                  <div className={cn("mt-1 text-[11px] inline-flex items-center gap-1", slaBreach ? "text-rose-700" : "text-ink-mute")}>
                    <Clock className="w-3 h-3" /> {t.ageHours}h / {t.slaHours}h SLA
                  </div>
                  <div className="text-[10px] text-ink-mute mt-0.5">{t.lastUpdate}</div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "rose" | "emerald" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "rose" ? "text-rose-700" : tone === "emerald" ? "text-emerald-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}
