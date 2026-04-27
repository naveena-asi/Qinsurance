"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  ArrowLeft, ArrowRight, ListChecks, FileText, MapPin, Building2, Calendar,
  CheckCircle2, Clock, Circle, AlertTriangle,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { dealById, DD_ITEMS, COMPS, type DDItem, type DDWorkstream } from "@/lib/content/ma-data";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const STATUS_TONE: Record<DDItem["status"], { bg: string; fg: string; icon: React.ComponentType<{ className?: string }> }> = {
  Open:          { bg: "#F3F4F6", fg: "#475569", icon: Circle },
  "In Progress": { bg: "#FEF3C7", fg: "#B45309", icon: Clock },
  Complete:      { bg: "#DCFCE7", fg: "#15803D", icon: CheckCircle2 },
  Blocked:       { bg: "#FEE2E2", fg: "#B91C1C", icon: AlertTriangle },
};

const WS_TONE: Record<DDWorkstream, { bg: string; fg: string }> = {
  Financial:   { bg: "#EDE9FE", fg: "#581585" },
  Actuarial:   { bg: "#DBEAFE", fg: "#1D4ED8" },
  Regulatory:  { bg: "#FEF3C7", fg: "#B45309" },
  Technology:  { bg: "#FCE7F3", fg: "#BE185D" },
  Claims:      { bg: "#FEE2E2", fg: "#B91C1C" },
  Distribution:{ bg: "#DCFCE7", fg: "#15803D" },
  Legal:       { bg: "#F3E8FF", fg: "#7E22CE" },
  HR:          { bg: "#E0F2FE", fg: "#0369A1" },
};

const WORKSTREAMS: DDWorkstream[] = ["Financial", "Actuarial", "Regulatory", "Technology", "Claims", "Distribution", "Legal", "HR"];

export default function Page() {
  const params = useParams<{ dealId: string }>();
  const deal = dealById(params.dealId);
  const [items, setItems] = useState(DD_ITEMS);

  if (!deal) return notFound();

  const completion = (items.filter((i) => i.status === "Complete").length / items.length) * 100;
  const blocked = items.filter((i) => i.status === "Blocked").length;

  const compsForType = COMPS.filter((c) => c.type === deal.targetType).slice(0, 4);

  function cycle(id: string) {
    setItems((s) => s.map((i) => i.id !== id ? i : {
      ...i,
      status:
        i.status === "Open" ? "In Progress" :
        i.status === "In Progress" ? "Complete" :
        i.status === "Complete" ? "Blocked" :
        "Open",
    }));
  }

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/ma" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> All deals
      </Link>

      {/* Hero */}
      <Card className="p-6">
        <div className="flex items-start gap-4 flex-wrap">
          <span
            className="w-14 h-14 rounded-2xl text-white flex items-center justify-center text-xl font-bold shrink-0"
            style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
          >
            {deal.target.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold tracking-tight text-ink">{deal.target}</h1>
              <span className="inline-flex items-center h-6 px-2 rounded-full text-[10px] font-bold" style={{ background: WS_TONE.Financial.bg, color: WS_TONE.Financial.fg }}>{deal.targetType}</span>
              <span className="inline-flex items-center h-6 px-2 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">{deal.stage}</span>
            </div>
            <div className="mt-2 flex items-center flex-wrap gap-3 text-[11px] text-ink-mute">
              <span className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" /> {deal.hq}</span>
              <span className="inline-flex items-center gap-1"><Building2 className="w-3 h-3" /> {deal.buyer} buyer · {deal.process}</span>
              <span className="inline-flex items-center gap-1"><Calendar className="w-3 h-3" /> {deal.daysInStage} days in stage</span>
            </div>
            <p className="mt-3 text-sm text-ink leading-relaxed">{deal.thesis}</p>
            <div className="mt-2 text-[11px] text-ink-soft">
              <b className="text-ink">Next milestone:</b> {deal.nextMilestone} · <b className="text-ink">Team:</b> {deal.team.join(", ")}
            </div>
          </div>
        </div>
      </Card>

      {/* Valuation */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat k="Enterprise value" v={`$${deal.evMillions}M`} sub="indicative" tone="brand" />
        {deal.multiplePB && <Stat k="P/B" v={`${deal.multiplePB}x`} sub="vs. industry 1.4–1.7" />}
        {deal.multipleEvGwp && <Stat k="EV / GWP" v={`${deal.multipleEvGwp}x`} sub="vs. comps 4–7x" />}
        {deal.multipleEvEbitda && <Stat k="EV / EBITDA" v={`${deal.multipleEvEbitda}x`} sub="vs. comps 8–10x" />}
      </div>

      {/* Diligence checklist */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div className="text-sm font-bold text-ink inline-flex items-center gap-2">
            <ListChecks className="w-4 h-4 text-ink-mute" /> Diligence checklist
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">Completion</div>
              <div className="text-base font-bold text-brand-700 tabular-nums">{completion.toFixed(0)}%</div>
            </div>
            {blocked > 0 && (
              <span className="inline-flex items-center gap-1 h-6 px-2 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                <AlertTriangle className="w-3 h-3" /> {blocked} blocked
              </span>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 rounded-full bg-ink-line/40 overflow-hidden mb-5">
          <div className="h-full rounded-full" style={{ width: `${completion}%`, background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }} />
        </div>

        {/* Workstreams */}
        <div className="space-y-4">
          {WORKSTREAMS.map((ws) => {
            const tone = WS_TONE[ws];
            const wsItems = items.filter((i) => i.workstream === ws);
            const wsComplete = wsItems.filter((i) => i.status === "Complete").length;
            return (
              <div key={ws}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                    {ws}
                  </span>
                  <span className="text-[11px] text-ink-mute">{wsComplete} / {wsItems.length} complete</span>
                </div>
                <div className="space-y-1.5">
                  {wsItems.map((i) => {
                    const sTone = STATUS_TONE[i.status];
                    const Icon = sTone.icon;
                    return (
                      <div
                        key={i.id}
                        className={cn(
                          "qi-card p-3 flex items-start gap-3",
                          i.status === "Blocked" && "border-rose-200 bg-rose-50/20",
                        )}
                      >
                        <button
                          onClick={() => cycle(i.id)}
                          className="shrink-0 mt-0.5 transition hover:scale-110"
                          style={{ color: sTone.fg }}
                          aria-label="Cycle status"
                        >
                          <Icon className="w-4 h-4" />
                        </button>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <div className="text-sm font-bold text-ink">{i.item}</div>
                            <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: sTone.bg, color: sTone.fg }}>{i.status}</span>
                          </div>
                          <div className="text-[11px] text-ink-soft mt-0.5">{i.detail}</div>
                          <div className="mt-1 text-[10px] text-ink-mute">
                            Owner: <b className="text-ink">{i.owner}</b>
                            {i.dueAt && <> · due {new Date(i.dueAt).toLocaleDateString()}</>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Comparable transactions filtered to type */}
      {compsForType.length > 0 && (
        <Card className="p-0 overflow-hidden">
          <div className="px-5 py-3 border-b border-brand-100 text-sm font-bold text-ink">
            Comparable {deal.targetType} transactions
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                  <th className="text-left px-3 py-2">Target</th>
                  <th className="text-left px-3 py-2">Buyer</th>
                  <th className="text-left px-3 py-2">Closed</th>
                  <th className="text-right px-3 py-2">EV</th>
                  <th className="text-right px-3 py-2">P/B</th>
                  <th className="text-right px-3 py-2">EV/GWP</th>
                  <th className="text-right px-3 py-2">EV/EBITDA</th>
                  <th className="text-left px-3 py-2">Rationale</th>
                </tr>
              </thead>
              <tbody>
                {compsForType.map((c) => (
                  <tr key={c.id} className="border-t border-brand-100">
                    <td className="px-3 py-2 font-semibold">{c.target}</td>
                    <td className="px-3 py-2"><CompanyLink name={c.buyer} fallbackClass="text-ink" /></td>
                    <td className="px-3 py-2 text-[11px]">{new Date(c.closedAt).toLocaleDateString()}</td>
                    <td className="px-3 py-2 text-right tabular-nums">${c.evMillions}M</td>
                    <td className="px-3 py-2 text-right tabular-nums">{c.multiplePB ? `${c.multiplePB}x` : "—"}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{c.multipleEvGwp ? `${c.multipleEvGwp}x` : "—"}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{c.multipleEvEbitda ? `${c.multipleEvEbitda}x` : "—"}</td>
                    <td className="px-3 py-2 text-[11px] text-ink-soft">{c.rationale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Linked templates */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3">Templates that pair with this deal</div>
        <div className="grid md:grid-cols-3 gap-2">
          {[
            { id: "tpl-dd-financial",    label: "Financial DD checklist" },
            { id: "tpl-dd-actuarial",    label: "Actuarial DD checklist" },
            { id: "tpl-ma-comps",        label: "Comps model" },
            { id: "tpl-ma-synergy",      label: "Synergy model" },
            { id: "tpl-ma-target-landscape", label: "Target landscape memo" },
          ].map((t) => (
            <Link key={t.id} href={`/templates/${t.id}`} className="qi-card p-3 flex items-center gap-2 hover:shadow-cardHover hover:-translate-y-0.5 transition">
              <FileText className="w-3.5 h-3.5 text-brand-600 shrink-0" />
              <span className="text-sm font-semibold text-ink">{t.label}</span>
              <ArrowRight className="w-3 h-3 text-ink-mute ml-auto" />
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" }) {
  const c = tone === "brand" ? "text-brand-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}
