"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, ArrowUp, ArrowDown, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { programById } from "@/lib/content/mga-ops";
import { pnlForProgram } from "@/lib/content/mga-deep";

export default function Page() {
  const params = useParams<{ programId: string }>();
  const p = programById(params.programId);
  const pnl = pnlForProgram(params.programId);
  if (!p || !pnl) return notFound();

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href={`/mga/programs/${p.id}`} className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Program detail
      </Link>

      <div>
        <div className="qi-chip mb-3">MGA · Program P&amp;L</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">{p.name} — P&amp;L</h1>
        <p className="text-ink-soft mt-1.5">
          YTD economics for the MGA. Top-line GWP, ceded share to fronting carrier, MGA commission, ceding commission income, claims, expenses, net.
        </p>
      </div>

      {/* Topline */}
      <div className="grid sm:grid-cols-3 gap-3">
        <Stat k="Gross Written Premium" v={`$${pnl.gpwM.toFixed(2)}M`} sub="YTD topline" tone="brand" />
        <Stat k="Net income" v={`$${pnl.netIncomeM.toFixed(2)}M`} sub={`${(pnl.margin * 100).toFixed(1)}% margin`} tone={pnl.netIncomeM > 0 ? "emerald" : "rose"} />
        <Stat k="Loss ratio" v={`${(pnl.lossRatio * 100).toFixed(0)}%`} sub="paid + reserves / GPW" />
      </div>

      {/* Premium flow */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Premium flow</div>
        <div className="mt-4 space-y-3">
          <FlowRow label="Gross written premium" value={pnl.gpwM} bold />
          <FlowRow label={`Ceded to flow treaty (${p.fronting.cededPct}%)`} value={-pnl.cededPremiumM} negative />
          <Divider />
          <FlowRow label="Net retained premium" value={pnl.netPremiumM} bold accent />
        </div>
      </Card>

      {/* MGA economics */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">MGA revenue</div>
        <div className="mt-4 space-y-3">
          <FlowRow label={`MGA commission (${pnl.mgaCommissionPct}% of GPW)`} value={pnl.mgaCommissionM} positive />
          <FlowRow label="Ceding commission from reinsurers" value={pnl.ceedingCommissionM} positive />
          <Divider />
          <FlowRow label="Total revenue" value={pnl.mgaCommissionM + pnl.ceedingCommissionM} bold accent />
        </div>
      </Card>

      {/* Losses */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Losses (informational — flow to fronting carrier)</div>
        <div className="mt-4 space-y-3">
          <FlowRow label="Paid loss" value={-pnl.paidLossM} negative />
          <FlowRow label="Outstanding reserves (case + IBNR)" value={-pnl.reservesM} negative />
          <Divider />
          <FlowRow label="Total incurred" value={-(pnl.paidLossM + pnl.reservesM)} bold negative />
        </div>
        <div className="mt-3 text-[11px] text-ink-mute">
          Losses pass to fronting carrier per the program agreement; MGA earns commission, not loss-bearing P&amp;L.
        </div>
      </Card>

      {/* Expenses */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Operating expenses</div>
        <div className="mt-4 space-y-3">
          <FlowRow label="Acquisition cost (lead-gen, partnerships)" value={-pnl.acquisitionCostM} negative />
          <FlowRow label="Underwriting expense (people, data)" value={-pnl.uwExpenseM} negative />
          <FlowRow label="Tech platform" value={-pnl.techPlatformM} negative />
          <Divider />
          <FlowRow label="Total opex" value={-(pnl.acquisitionCostM + pnl.uwExpenseM + pnl.techPlatformM)} bold negative />
        </div>
      </Card>

      {/* Bottom line */}
      <Card className="p-5 border-brand-200 bg-gradient-to-r from-brand-50/40 via-white to-pink-50/40">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-brand-700 inline-flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5" /> MGA net income
        </div>
        <div className="mt-3 flex items-end justify-between">
          <div>
            <div className="text-[11px] text-ink-mute">Revenue − opex</div>
            <div className="text-3xl font-bold text-ink tabular-nums">${pnl.netIncomeM.toFixed(2)}M</div>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-ink-mute">Margin</div>
            <div className="text-2xl font-bold text-brand-700 tabular-nums">{(pnl.margin * 100).toFixed(1)}%</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function FlowRow({ label, value, positive, negative, accent, bold }: { label: string; value: number; positive?: boolean; negative?: boolean; accent?: boolean; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <div className="text-sm text-ink-soft inline-flex items-center gap-2">
        {positive && <ArrowUp className="w-3 h-3 text-emerald-600" />}
        {negative && <ArrowDown className="w-3 h-3 text-rose-600" />}
        {label}
      </div>
      <div className={`tabular-nums text-sm ${bold ? "font-bold" : "font-semibold"} ${
        accent ? "text-brand-700" :
        negative ? "text-rose-700" :
        positive ? "text-emerald-700" :
        "text-ink"
      }`}>
        {value < 0 ? "−" : ""}${Math.abs(value).toFixed(2)}M
      </div>
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-brand-100" />;
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "emerald" | "rose" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "emerald" ? "text-emerald-700" : tone === "rose" ? "text-rose-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}
