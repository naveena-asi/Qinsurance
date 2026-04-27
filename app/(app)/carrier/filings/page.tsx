"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Filter, Plus, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FILINGS, type FilingStatus } from "@/lib/content/carrier-deep";
import { cn } from "@/lib/cn";

const STATUS_TONE: Record<FilingStatus, { bg: string; fg: string }> = {
  Draft:           { bg: "#F3F4F6", fg: "#475569" },
  Submitted:       { bg: "#EDE9FE", fg: "#581585" },
  "Under Review":  { bg: "#FEF3C7", fg: "#B45309" },
  "Public Comment":{ bg: "#DBEAFE", fg: "#1D4ED8" },
  Approved:        { bg: "#DCFCE7", fg: "#15803D" },
  Effective:       { bg: "#D1FAE5", fg: "#047857" },
  Disapproved:     { bg: "#FEE2E2", fg: "#B91C1C" },
  Withdrawn:       { bg: "#F3F4F6", fg: "#475569" },
};

const STATUSES: FilingStatus[] = ["Draft", "Submitted", "Under Review", "Public Comment", "Approved", "Effective", "Disapproved", "Withdrawn"];

export default function Page() {
  const [filter, setFilter] = useState<FilingStatus | "ALL">("ALL");

  const filtered = useMemo(() => filter === "ALL" ? FILINGS : FILINGS.filter((f) => f.status === filter), [filter]);

  const counts = STATUSES.reduce((m, s) => ({ ...m, [s]: FILINGS.filter((f) => f.status === s).length }), {} as Record<FilingStatus, number>);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/carrier" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Carrier hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Carrier · SERFF filings</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Regulatory filings</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Rate, rule, and form filings to state DOIs via SERFF. Track every filing's status and reviewer notes.
          </p>
        </div>
        <Button><Plus className="w-4 h-4" /> New filing</Button>
      </div>

      {/* Stage funnel */}
      <Card className="p-4">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3 inline-flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5" /> Pipeline by status
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setFilter("ALL")}
            className={cn(
              "h-8 px-3 rounded-full text-[11px] font-semibold border transition",
              filter === "ALL" ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
            )}
          >
            All <span className="text-[10px] tabular-nums opacity-80 ml-1">{FILINGS.length}</span>
          </button>
          {STATUSES.map((s) => {
            const t = STATUS_TONE[s];
            const active = filter === s;
            return (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={cn(
                  "inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-[11px] font-semibold border transition",
                  active ? "border-transparent" : "bg-white border-ink-line hover:border-brand-300",
                )}
                style={active ? { background: t.bg, color: t.fg, borderColor: t.fg } : undefined}
              >
                {s}
                <span className="text-[10px] tabular-nums opacity-80">{counts[s]}</span>
              </button>
            );
          })}
        </div>
      </Card>

      <div className="space-y-3">
        {filtered.map((f) => {
          const tone = STATUS_TONE[f.status];
          return (
            <Card key={f.id} className="p-5">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-bold text-ink">{f.id}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{f.status}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold bg-brand-50 text-brand-700 border border-brand-100">{f.kind}</span>
                  </div>
                  <div className="mt-1 text-base font-bold text-ink">{f.title}</div>
                  <div className="text-sm text-ink-soft mt-1">{f.description}</div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-[11px] shrink-0">
                  <Cell k="State" v={f.state} />
                  <Cell k="LoB" v={f.lob} />
                  <Cell k="Submitted" v={new Date(f.submittedAt).toLocaleDateString()} />
                  {f.effectiveAt ? <Cell k="Effective" v={new Date(f.effectiveAt).toLocaleDateString()} /> : <Cell k="Days in status" v={`${f.daysInStatus}d`} />}
                </div>
              </div>

              {f.reviewer && (
                <div className="mt-3 text-[11px] text-ink-mute">
                  Reviewer: <span className="text-ink font-semibold">{f.reviewer}</span>
                </div>
              )}

              {f.notes.length > 0 && (
                <div className="mt-3 pt-3 border-t border-brand-100 space-y-1">
                  {f.notes.map((n, i) => (
                    <div key={i} className="text-[12px] text-ink-soft flex items-start gap-2">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-ink-mute shrink-0" />
                      {n}
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 flex items-center justify-end gap-2">
                <a href="https://www.serff.com" target="_blank" rel="noreferrer" className="qi-btn-ghost !h-8 !px-3 !text-[11px]">
                  Open in SERFF <ExternalLink className="w-3 h-3" />
                </a>
                {f.status === "Draft" && <Button size="md" className="!h-8 !px-3 !text-[11px]">Submit to DOI</Button>}
                {f.status === "Under Review" && <Button variant="secondary" size="md" className="!h-8 !px-3 !text-[11px]">Send response</Button>}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function Cell({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-ink-mute text-[10px]">{k}</div>
      <div className="text-ink font-semibold whitespace-nowrap">{v}</div>
    </div>
  );
}
