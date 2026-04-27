"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Info, RefreshCcw, TrendingDown, TrendingUp, Gauge, Scale } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { PRESETS } from "@/lib/content/reinsurance";
import { computeCession, fmtMoneyM, fmtPct, type CessionInputs } from "@/lib/reinsurance-math";

export function CessionSimulator() {
  const [presetId, setPresetId] = useState<string>("regional");
  const initial = PRESETS.find((p) => p.id === "regional")!;

  const [inputs, setInputs] = useState<CessionInputs>({
    gpwMillions: initial.gpwMillions,
    lossRatioPct: initial.lossRatioPct,
    expenseRatioPct: initial.expenseRatioPct,
    cedePct: initial.cedePct,
    cedingCommissionPct: initial.cedingCommissionPct,
    startingSurplusMillions: initial.startingSurplusMillions,
    startingRbcPct: initial.startingRbcPct,
  });

  const r = useMemo(() => computeCession(inputs), [inputs]);

  function applyPreset(id: string) {
    const p = PRESETS.find((x) => x.id === id);
    if (!p) return;
    setPresetId(id);
    setInputs({
      gpwMillions: p.gpwMillions,
      lossRatioPct: p.lossRatioPct,
      expenseRatioPct: p.expenseRatioPct,
      cedePct: p.cedePct,
      cedingCommissionPct: p.cedingCommissionPct,
      startingSurplusMillions: p.startingSurplusMillions,
      startingRbcPct: p.startingRbcPct,
    });
  }

  function patch<K extends keyof CessionInputs>(k: K, v: CessionInputs[K]) {
    setPresetId("");
    setInputs((s) => ({ ...s, [k]: v }));
  }

  return (
    <Card className="p-5 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            className="w-11 h-11 rounded-tile flex items-center justify-center text-white shrink-0"
            style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
          >
            <Scale className="w-5 h-5" />
          </span>
          <div>
            <div className="text-[11px] uppercase tracking-wider font-semibold text-brand-700 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-full inline-flex">
              Cession simulator
            </div>
            <h3 className="text-lg md:text-xl font-bold text-ink mt-1">
              Move the slider. Watch the balance sheet respond.
            </h3>
            <p className="text-sm text-ink-soft">
              Quota-share math, illustrative. Tune GPW, loss ratio, expense ratio, ceding commission.
            </p>
          </div>
        </div>

        <Button variant="secondary" onClick={() => applyPreset("regional")}>
          <RefreshCcw className="w-4 h-4" /> Reset
        </Button>
      </div>

      {/* Presets */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-ink-mute">Presets</span>
        {PRESETS.map((p) => {
          const active = presetId === p.id;
          return (
            <button
              key={p.id}
              onClick={() => applyPreset(p.id)}
              className={cn(
                "h-8 px-3 rounded-full text-[11px] font-semibold border transition text-left",
                active
                  ? "bg-brand-600 text-white border-brand-600 shadow-[0_6px_14px_rgba(106,27,154,0.28)]"
                  : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
              title={p.blurb}
            >
              {p.name}
            </button>
          );
        })}
      </div>

      {/* Ceded slider */}
      <div className="rounded-card bg-brand-50/40 border border-brand-100 p-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Ceded share</div>
            <div className="text-3xl font-bold text-ink mt-1">{inputs.cedePct.toFixed(0)}%</div>
          </div>
          <div className="text-xs text-ink-mute text-right">
            0% = fully retained · 100% = fully fronted
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={inputs.cedePct}
          onChange={(e) => patch("cedePct", Number(e.target.value))}
          className="mt-3 w-full accent-brand-600"
          aria-label="Ceded share"
        />
        <div className="mt-1 flex items-center justify-between text-[10px] text-ink-mute">
          <span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
        </div>
      </div>

      {/* Inputs */}
      <div className="grid md:grid-cols-4 gap-3">
        <NumberField label="Gross premium written (GPW)" unit="M" value={inputs.gpwMillions} min={1} max={50000} step={10} onChange={(v) => patch("gpwMillions", v)} />
        <NumberField label="Loss ratio" unit="%" value={inputs.lossRatioPct} min={0} max={150} step={0.5} onChange={(v) => patch("lossRatioPct", v)} />
        <NumberField label="Expense ratio" unit="%" value={inputs.expenseRatioPct} min={0} max={60} step={0.5} onChange={(v) => patch("expenseRatioPct", v)} />
        <NumberField label="Ceding commission" unit="%" value={inputs.cedingCommissionPct} min={0} max={50} step={0.5} onChange={(v) => patch("cedingCommissionPct", v)} />
      </div>

      {/* Flow bars */}
      <div className="grid md:grid-cols-2 gap-4">
        <FlowBar
          title="Premium flow"
          icon="premium"
          gross={r.gpw}
          cededLabel="Ceded premium"
          ceded={r.cededPremium}
          retainedLabel="Net retained premium"
          retained={r.netPremium}
          extraNote={`Ceding commission: ${fmtMoneyM(r.cedingCommission)}`}
        />
        <FlowBar
          title="Loss flow"
          icon="loss"
          gross={r.grossLoss}
          cededLabel="Ceded loss"
          ceded={r.cededLoss}
          retainedLabel="Net retained loss"
          retained={r.netLoss}
          extraNote={`Gross loss ratio: ${fmtPct(inputs.lossRatioPct, 1)}`}
        />
      </div>

      {/* Balance sheet */}
      <div className="grid md:grid-cols-4 gap-3">
        <Tile
          label="Combined ratio"
          value={fmtPct(r.netCombinedRatio * 100, 1)}
          sub={
            r.combinedRatioShiftPts >= 0
              ? `${r.combinedRatioShiftPts.toFixed(1)} pts improvement`
              : `${Math.abs(r.combinedRatioShiftPts).toFixed(1)} pts worse`
          }
          direction={r.combinedRatioShiftPts >= 0 ? "down" : "up"}
          tone={r.combinedRatioShiftPts >= 0 ? "good" : "bad"}
          gross={`${(r.grossCombinedRatio * 100).toFixed(1)}% gross`}
          threshold={100}
          currentValue={r.netCombinedRatio * 100}
        />
        <Tile
          label="Surplus relief"
          value={fmtMoneyM(r.surplusReliefMillions)}
          sub={`New surplus: ${fmtMoneyM(r.newSurplusMillions)}`}
          direction="up"
          tone="good"
        />
        <Tile
          label="RBC ratio"
          value={fmtPct(r.newRbcPct, 0)}
          sub={`From ${fmtPct(inputs.startingRbcPct, 0)} · illustrative`}
          direction="up"
          tone="good"
        />
        <Tile
          label="Net retained loss ratio"
          value={fmtPct((r.netLoss / Math.max(1e-9, r.netPremium)) * 100, 1)}
          sub={`Gross: ${fmtPct(inputs.lossRatioPct, 1)}`}
          direction="down"
          tone="good"
        />
      </div>

      {/* Caveat */}
      <div className="rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs p-3 flex items-start gap-2">
        <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
        <span>
          <b>Illustrative only.</b> Quota-share arithmetic with simplified surplus-relief and RBC
          proxies. Not a substitute for a proper actuarial model or regulatory filing. Use for
          explanation and board-deck intuition.
        </span>
      </div>
    </Card>
  );
}

function NumberField({
  label, unit, value, min, max, step, onChange,
}: {
  label: string; unit: "M" | "%"; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-1.5">{label}</div>
      <div className="flex items-center gap-2">
        {unit === "M" && <span className="text-ink-mute text-sm">$</span>}
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
          className="qi-input"
        />
        <span className="text-xs text-ink-mute">{unit === "M" ? "M" : "%"}</span>
      </div>
    </label>
  );
}

function FlowBar({
  title, icon, gross, cededLabel, ceded, retainedLabel, retained, extraNote,
}: {
  title: string;
  icon: "premium" | "loss";
  gross: number;
  cededLabel: string; ceded: number;
  retainedLabel: string; retained: number;
  extraNote?: string;
}) {
  const grossSafe = Math.max(1e-9, gross);
  const cededPct = (ceded / grossSafe) * 100;
  const retainedPct = (retained / grossSafe) * 100;
  const gradient = icon === "premium"
    ? "linear-gradient(90deg,#6a1b9a 0%,#9c4dcc 100%)"
    : "linear-gradient(90deg,#9c4dcc 0%,#F472B6 100%)";
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-ink inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-brand-600" />
          {title}
        </div>
        <div className="text-xs text-ink-mute">Gross: <span className="font-semibold text-ink">{fmtMoneyM(gross)}</span></div>
      </div>

      {/* Split bar */}
      <div className="mt-3 h-9 rounded-full overflow-hidden bg-ink-line/40 flex">
        <motion.div
          className="h-full flex items-center justify-start pl-3 text-white text-[11px] font-semibold"
          initial={false}
          animate={{ width: `${cededPct}%` }}
          transition={{ type: "spring", stiffness: 180, damping: 26 }}
          style={{ background: gradient }}
        >
          {cededPct > 15 ? `${cededPct.toFixed(0)}% ceded` : ""}
        </motion.div>
        <motion.div
          className="h-full flex items-center justify-end pr-3 text-ink text-[11px] font-semibold bg-white"
          initial={false}
          animate={{ width: `${retainedPct}%` }}
          transition={{ type: "spring", stiffness: 180, damping: 26 }}
        >
          {retainedPct > 15 ? `${retainedPct.toFixed(0)}% retained` : ""}
        </motion.div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
        <div>
          <div className="text-ink-mute">{cededLabel}</div>
          <div className="text-ink font-bold text-base">{fmtMoneyM(ceded)}</div>
        </div>
        <div>
          <div className="text-ink-mute">{retainedLabel}</div>
          <div className="text-ink font-bold text-base">{fmtMoneyM(retained)}</div>
        </div>
      </div>

      {extraNote && <div className="mt-3 text-[11px] text-ink-mute">{extraNote}</div>}
    </Card>
  );
}

function Tile({
  label, value, sub, direction, tone, threshold, currentValue, gross,
}: {
  label: string; value: string; sub: string;
  direction: "up" | "down"; tone: "good" | "bad";
  threshold?: number; currentValue?: number; gross?: string;
}) {
  const toneColor = tone === "good" ? "#16A34A" : "#DC2626";
  const bg = tone === "good" ? "#DCFCE7" : "#FEE2E2";
  const Arrow = direction === "up" ? TrendingUp : TrendingDown;
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">{label}</div>
        <span
          className="inline-flex items-center justify-center w-7 h-7 rounded-full"
          style={{ background: bg, color: toneColor }}
        >
          <Arrow className="w-3.5 h-3.5" />
        </span>
      </div>
      <div className="mt-2 text-2xl font-bold text-ink tabular-nums">{value}</div>
      <div className="text-xs text-ink-soft mt-1">{sub}</div>

      {threshold && typeof currentValue === "number" && (
        <div className="mt-3 relative h-1.5 rounded-full bg-ink-line/60 overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              width: `${Math.min(100, (currentValue / (threshold * 1.5)) * 100)}%`,
              background: currentValue <= threshold ? "#16A34A" : "#DC2626",
            }}
          />
          <div
            className="absolute top-0 bottom-0 w-px bg-red-400"
            style={{ left: `${(threshold / (threshold * 1.5)) * 100}%` }}
            title="Break-even 100%"
          />
        </div>
      )}
      {gross && <div className="text-[10px] text-ink-mute mt-1">{gross}</div>}
    </Card>
  );
}
