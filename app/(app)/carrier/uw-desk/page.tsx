"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle, Filter, Inbox, ShieldCheck, X, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { UW_QUEUE, type UWQueueItem } from "@/lib/content/desk-data";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const PRIORITY_TONE = {
  high: { bg: "#FEE2E2", fg: "#B91C1C" },
  med:  { bg: "#FEF3C7", fg: "#B45309" },
  low:  { bg: "#DCFCE7", fg: "#15803D" },
} as const;

const REASONS: UWQueueItem["reason"][] = ["Auto-refer", "Bind authority", "CAT zone exception", "Class code review", "Above retention", "Treaty review"];

export default function Page() {
  const [filter, setFilter] = useState<"ALL" | UWQueueItem["priority"]>("ALL");
  const [selectedReason, setSelectedReason] = useState<string>("ALL");

  const filtered = useMemo(() => {
    return UW_QUEUE
      .filter((q) => filter === "ALL" || q.priority === filter)
      .filter((q) => selectedReason === "ALL" || q.reason === selectedReason);
  }, [filter, selectedReason]);

  const totals = {
    high: UW_QUEUE.filter((q) => q.priority === "high").length,
    med:  UW_QUEUE.filter((q) => q.priority === "med").length,
    low:  UW_QUEUE.filter((q) => q.priority === "low").length,
    queue: UW_QUEUE.reduce((s, q) => s + q.premium, 0),
  };

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/carrier" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Carrier hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Carrier · Underwriter desk</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Underwriter desk</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Daily queue of submissions waiting on a UW decision — referrals, bind-authority overrides,
            CAT zone exceptions, treaty reviews. Take a card to make a decision.
          </p>
        </div>
        <div className="text-right">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Pipeline value in queue</div>
          <div className="text-2xl font-bold text-brand-700 tabular-nums">${(totals.queue / 1000).toFixed(0)}K</div>
        </div>
      </div>

      <div className="grid sm:grid-cols-4 gap-3">
        <Stat k="In queue" v={String(UW_QUEUE.length)} sub="awaiting UW" tone="brand" />
        <Stat k="High priority" v={String(totals.high)} sub="< 4h SLA" tone="rose" />
        <Stat k="Medium" v={String(totals.med)} sub="< 24h SLA" />
        <Stat k="Low" v={String(totals.low)} sub="< 72h SLA" />
      </div>

      <div className="qi-card p-3 flex flex-col md:flex-row gap-3">
        <div className="flex items-center gap-1.5">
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
        <div className="flex items-center gap-1.5 md:ml-auto">
          <span className="text-[11px] text-ink-mute mr-1">Reason</span>
          <select className="qi-input !h-8 !text-[11px] w-auto" value={selectedReason} onChange={(e) => setSelectedReason(e.target.value)}>
            <option value="ALL">All reasons</option>
            {REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map((q) => {
          const tone = PRIORITY_TONE[q.priority];
          return (
            <Card key={q.id} className="p-4">
              <div className="flex items-start gap-3 flex-wrap">
                <span
                  className="w-10 h-10 rounded-tile text-white flex items-center justify-center font-bold shrink-0"
                  style={{ background: q.riskScore >= 75 ? "linear-gradient(135deg,#10B981,#059669)" : q.riskScore >= 60 ? "linear-gradient(135deg,#F59E0B,#D97706)" : "linear-gradient(135deg,#EF4444,#DC2626)" }}
                >
                  {q.riskScore}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="text-sm font-bold text-ink">{q.insured}</div>
                    <span className="font-mono text-[10px] text-ink-mute">{q.id}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                      {q.priority}
                    </span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-semibold bg-brand-50 text-brand-700 border border-brand-100">
                      {q.reason}
                    </span>
                  </div>
                  <div className="text-[11px] text-ink-mute mt-0.5">
                    {q.lob} · {q.state} · from <CompanyLink name={q.broker} fallbackClass="text-ink-soft" /> · {q.age}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <div className="text-[10px] text-ink-mute">Premium</div>
                    <div className="text-sm font-bold text-ink tabular-nums">${q.premium.toLocaleString()}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="secondary" size="md" className="!h-8 !px-2"><X className="w-3.5 h-3.5" /></Button>
                    <Link href="/flow/underwrite/try"><Button size="md" className="!h-8 !px-2.5"><ShieldCheck className="w-3.5 h-3.5" /> Take</Button></Link>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <Card className="p-8 text-center">
            <Inbox className="w-6 h-6 mx-auto text-ink-mute" />
            <div className="mt-2 text-ink font-semibold">Queue clear</div>
            <div className="text-sm text-ink-soft mt-1">No submissions match this filter.</div>
          </Card>
        )}
      </div>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "rose" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "rose" ? "text-rose-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}
