"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, Mail, Pause, Plus, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { APPOINTMENTS, type AppointmentStatus, type ProducerType } from "@/lib/content/carrier-deep";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const STATUS_TONE: Record<AppointmentStatus, { bg: string; fg: string }> = {
  Active:     { bg: "#DCFCE7", fg: "#15803D" },
  Pending:    { bg: "#FEF3C7", fg: "#B45309" },
  Suspended:  { bg: "#FEE2E2", fg: "#B91C1C" },
  Terminated: { bg: "#F3F4F6", fg: "#475569" },
};

const TYPE_TONE: Record<ProducerType, { bg: string; fg: string }> = {
  "Independent agent": { bg: "#EDE9FE", fg: "#581585" },
  "Captive agent":     { bg: "#DBEAFE", fg: "#1D4ED8" },
  "Retail broker":     { bg: "#FCE7F3", fg: "#BE185D" },
  "Wholesale broker":  { bg: "#FEF3C7", fg: "#B45309" },
  MGA:                 { bg: "#DCFCE7", fg: "#15803D" },
};

const FILTERS: ("ALL" | AppointmentStatus)[] = ["ALL", "Active", "Pending", "Suspended", "Terminated"];

export default function Page() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"ALL" | AppointmentStatus>("ALL");

  const filtered = useMemo(() => {
    return APPOINTMENTS
      .filter((a) => filter === "ALL" || a.status === filter)
      .filter((a) => q.trim() === "" || a.partnerName.toLowerCase().includes(q.toLowerCase()) || a.partnerType.toLowerCase().includes(q.toLowerCase()));
  }, [q, filter]);

  const totals = useMemo(() => {
    const active = APPOINTMENTS.filter((a) => a.status === "Active");
    return {
      activeCount: active.length,
      ytd: active.reduce((s, a) => s + a.ytdWrittenPremium, 0),
      pending: APPOINTMENTS.filter((a) => a.status === "Pending").length,
      suspended: APPOINTMENTS.filter((a) => a.status === "Suspended").length,
    };
  }, []);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/carrier" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Carrier hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Carrier · Appointments</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Producer appointments</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            All agents, brokers, wholesalers, and MGAs we've appointed. Production volume, loss ratio, contract dates.
          </p>
        </div>
        <Button variant="secondary"><Plus className="w-4 h-4" /> New appointment</Button>
      </div>

      <div className="grid sm:grid-cols-4 gap-3">
        <Stat k="Active appointments" v={String(totals.activeCount)} sub="across all types" tone="brand" />
        <Stat k="YTD written premium" v={`$${(totals.ytd / 1e6).toFixed(1)}M`} sub="from active producers" />
        <Stat k="Pending" v={String(totals.pending)} sub="awaiting onboarding" />
        <Stat k="Suspended" v={String(totals.suspended)} sub="needs review" tone={totals.suspended > 0 ? "rose" : undefined} />
      </div>

      <div className="qi-card p-3 flex flex-col md:flex-row gap-3">
        <Input icon={<Search className="w-4 h-4" />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search partner name or type…" />
        <div className="flex items-center gap-1.5 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "h-8 px-3 rounded-full text-[11px] font-semibold border transition whitespace-nowrap",
                filter === f ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {f === "ALL" ? "All" : f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map((a) => {
          const sTone = STATUS_TONE[a.status];
          const tTone = TYPE_TONE[a.partnerType];
          return (
            <Card key={a.id} className={cn("p-4", a.status === "Suspended" && "border-rose-200 bg-rose-50/20")}>
              <div className="flex items-start gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <CompanyLink name={a.partnerName} className="text-sm font-bold" fallbackClass="text-sm font-bold text-ink" />
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tTone.bg, color: tTone.fg }}>
                      {a.partnerType}
                    </span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: sTone.bg, color: sTone.fg }}>
                      {a.status}
                    </span>
                    {a.contingentEligible && (
                      <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold bg-brand-50 text-brand-700 border border-brand-100">
                        Contingent eligible
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-[11px] text-ink-mute">
                    States: <span className="text-ink-soft">{a.states.length === 1 && a.states[0] === "All 50" ? "All 50" : a.states.join(" · ")}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {a.lobs.map((l) => <span key={l} className="qi-chip !h-5 !px-2 !text-[10px]">{l}</span>)}
                  </div>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-[11px] shrink-0">
                  <Cell k="Commission" v={`${a.commissionPct}%`} />
                  <Cell k="YTD WP" v={`$${(a.ytdWrittenPremium / 1e6).toFixed(2)}M`} />
                  <Cell k="Loss ratio" v={a.ytdWrittenPremium ? `${(a.ytdLossRatio * 100).toFixed(0)}%` : "—"} tone={a.ytdLossRatio > 0.75 ? "rose" : a.ytdLossRatio < 0.6 && a.ytdWrittenPremium > 0 ? "emerald" : undefined} />
                  <Cell k="Renewal" v={new Date(a.contractRenewal).toLocaleDateString()} />
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <a href={`mailto:${a.contactEmail}`} className="qi-btn-ghost !h-8 !px-2"><Mail className="w-3.5 h-3.5" /></a>
                  {a.status === "Active" && <Button variant="secondary" size="md" className="!h-8 !px-2"><Pause className="w-3.5 h-3.5" /></Button>}
                  {a.status === "Suspended" && <Button size="md" className="!h-8 !px-2.5 !text-[11px]"><AlertTriangle className="w-3.5 h-3.5" /> Review</Button>}
                </div>
              </div>
            </Card>
          );
        })}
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

function Cell({ k, v, tone }: { k: string; v: string; tone?: "rose" | "emerald" }) {
  const c = tone === "rose" ? "text-rose-700" : tone === "emerald" ? "text-emerald-700" : "text-ink";
  return (
    <div>
      <div className="text-ink-mute text-[10px]">{k}</div>
      <div className={`font-semibold tabular-nums ${c}`}>{v}</div>
    </div>
  );
}
