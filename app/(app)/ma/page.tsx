"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Filter, BarChart3, Target, FileText, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DEALS, DEAL_STAGES, COMPS, type DealStage } from "@/lib/content/ma-data";
import { cn } from "@/lib/cn";

const STAGE_TONE: Record<DealStage, { bg: string; fg: string }> = {
  Sourced:       { bg: "#EDE9FE", fg: "#581585" },
  IOI:           { bg: "#DBEAFE", fg: "#1D4ED8" },
  LOI:           { bg: "#FEF3C7", fg: "#B45309" },
  Diligence:     { bg: "#FCE7F3", fg: "#BE185D" },
  Negotiation:   { bg: "#FED7AA", fg: "#9A3412" },
  Closing:       { bg: "#DCFCE7", fg: "#15803D" },
  Integration:   { bg: "#D1FAE5", fg: "#047857" },
  "Closed Lost": { bg: "#F3F4F6", fg: "#475569" },
};

export default function Page() {
  const [filter, setFilter] = useState<"ALL" | DealStage>("ALL");
  const filtered = useMemo(
    () => filter === "ALL" ? DEALS : DEALS.filter((d) => d.stage === filter),
    [filter],
  );

  const active = DEALS.filter((d) => d.stage !== "Closed Lost" && d.stage !== "Integration");
  const totalActive = active.reduce((s, d) => s + d.evMillions, 0);
  const integration = DEALS.filter((d) => d.stage === "Integration").length;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">M&amp;A · Deal pipeline</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
            Insurance M&amp;A doesn't fit in your generic deal CRM.
          </h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Source, IOI / LOI, run multi-workstream diligence, build the term sheet, close,
            integrate — with insurance-specific comps and valuation always one click away.
            Built for insurance carve-outs and roll-ups, not SaaS.
          </p>
        </div>
        <Button><Plus className="w-4 h-4" /> New deal</Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat k="Active deals" v={String(active.length)} sub="excluding Integration / Lost" tone="brand" />
        <Stat k="Active EV" v={`$${(totalActive / 1000).toFixed(2)}B`} sub="aggregate enterprise value" />
        <Stat k="In integration" v={String(integration)} sub="closed deals being integrated" />
        <Stat k="Closed YTD" v={"3"} sub="2 strategic, 1 lost" tone="emerald" />
      </div>

      {/* Cross-cuts */}
      <div className="grid sm:grid-cols-3 gap-3">
        <Link href="/ma#comps">
          <Card interactive className="p-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-tile bg-brand-50 text-brand-700 flex items-center justify-center"><BarChart3 className="w-4 h-4" /></span>
              <div>
                <div className="text-sm font-bold text-ink">Comps</div>
                <div className="text-[11px] text-ink-soft">Recent transaction multiples</div>
              </div>
            </div>
          </Card>
        </Link>
        <Link href="/templates?cat=Diligence">
          <Card interactive className="p-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-tile bg-brand-50 text-brand-700 flex items-center justify-center"><FileText className="w-4 h-4" /></span>
              <div>
                <div className="text-sm font-bold text-ink">Diligence templates</div>
                <div className="text-[11px] text-ink-soft">Financial / Actuarial / Reg / Tech</div>
              </div>
            </div>
          </Card>
        </Link>
        <Link href="/templates/tpl-ma-target-landscape">
          <Card interactive className="p-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-tile bg-brand-50 text-brand-700 flex items-center justify-center"><Target className="w-4 h-4" /></span>
              <div>
                <div className="text-sm font-bold text-ink">Target landscape</div>
                <div className="text-[11px] text-ink-soft">Memo template — sub-sector scan</div>
              </div>
            </div>
          </Card>
        </Link>
      </div>

      {/* Stage filter */}
      <div className="qi-card p-3 flex items-center gap-2 flex-wrap">
        <Filter className="w-3.5 h-3.5 text-ink-mute" />
        <button
          onClick={() => setFilter("ALL")}
          className={cn(
            "h-8 px-3 rounded-full text-[11px] font-semibold border transition",
            filter === "ALL" ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
          )}
        >
          All <span className="text-[10px] tabular-nums opacity-80 ml-1">{DEALS.length}</span>
        </button>
        {DEAL_STAGES.map((s) => {
          const tone = STAGE_TONE[s];
          const count = DEALS.filter((d) => d.stage === s).length;
          const active = filter === s;
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                "h-8 px-3 rounded-full text-[11px] font-semibold border transition inline-flex items-center gap-1.5",
                active ? "border-transparent" : "bg-white border-ink-line hover:border-brand-300",
              )}
              style={active ? { background: tone.bg, color: tone.fg, borderColor: tone.fg } : undefined}
            >
              {s}
              <span className="text-[10px] tabular-nums opacity-80">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Deals */}
      <div className="space-y-2">
        {filtered.map((d) => {
          const tone = STAGE_TONE[d.stage];
          return (
            <Link key={d.id} href={`/ma/${d.id}`}>
              <Card interactive className="p-4">
                <div className="flex items-start gap-3 flex-wrap">
                  <span
                    className="w-10 h-10 rounded-tile text-white flex items-center justify-center font-bold shrink-0"
                    style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
                  >
                    {d.target.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="text-sm font-bold text-ink">{d.target}</div>
                      <span className="qi-chip !h-5 !px-2 !text-[10px]">{d.targetType}</span>
                      <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{d.stage}</span>
                      <span className="text-[10px] text-ink-mute">{d.process}</span>
                    </div>
                    <div className="text-[11px] text-ink-mute mt-0.5">{d.hq} · {d.buyer} buyer · {d.team.join(", ")}</div>
                    <div className="text-[12px] text-ink-soft mt-1">{d.thesis}</div>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-[11px] shrink-0">
                    <Cell k="EV" v={`$${d.evMillions}M`} accent />
                    {d.multiplePB && <Cell k="P/B" v={`${d.multiplePB}x`} />}
                    {d.multipleEvGwp && <Cell k="EV/GWP" v={`${d.multipleEvGwp}x`} />}
                    {d.multipleEvEbitda && <Cell k="EV/EBITDA" v={`${d.multipleEvEbitda}x`} />}
                    <Cell k="Days in stage" v={`${d.daysInStage}d`} />
                    <Cell k="Next" v={d.nextMilestone} />
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Comps */}
      <Card id="comps" className="p-0 overflow-hidden">
        <div className="px-5 py-3 border-b border-brand-100 flex items-center justify-between">
          <div className="text-sm font-bold text-ink inline-flex items-center gap-2">
            <TrendingUp className="w-3.5 h-3.5 text-ink-mute" />
            Recent comparable transactions
          </div>
          <div className="text-[11px] text-ink-mute">Last 24 months · {COMPS.length} closed</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                <th className="text-left px-3 py-2">Target</th>
                <th className="text-left px-3 py-2">Buyer</th>
                <th className="text-left px-3 py-2">Type</th>
                <th className="text-left px-3 py-2">Closed</th>
                <th className="text-right px-3 py-2">EV</th>
                <th className="text-right px-3 py-2">P/B</th>
                <th className="text-right px-3 py-2">EV/GWP</th>
                <th className="text-right px-3 py-2">EV/EBITDA</th>
              </tr>
            </thead>
            <tbody>
              {COMPS.map((c) => (
                <tr key={c.id} className="border-t border-brand-100 hover:bg-brand-50/40 transition">
                  <td className="px-3 py-2.5 font-semibold">{c.target}</td>
                  <td className="px-3 py-2.5">{c.buyer}</td>
                  <td className="px-3 py-2.5"><span className="qi-chip !h-5 !px-2 !text-[10px]">{c.type}</span></td>
                  <td className="px-3 py-2.5 text-[11px]">{new Date(c.closedAt).toLocaleDateString()}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">${c.evMillions}M</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{c.multiplePB ? `${c.multiplePB}x` : "—"}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{c.multipleEvGwp ? `${c.multipleEvGwp}x` : "—"}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{c.multipleEvEbitda ? `${c.multipleEvEbitda}x` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "emerald" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "emerald" ? "text-emerald-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}

function Cell({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-ink-mute text-[10px]">{k}</div>
      <div className={`font-semibold tabular-nums ${accent ? "text-brand-700" : "text-ink"} truncate max-w-[140px]`} title={v}>{v}</div>
    </div>
  );
}
