"use client";

import Link from "next/link";
import { ArrowLeft, BarChart3, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { PORTFOLIO_BY_LOB, PORTFOLIO_BY_STATE, PORTFOLIO_BY_CHANNEL, LOSS_RATIO_TIMESERIES } from "@/lib/content/carrier-ops";

export default function Page() {
  const totalPremium = PORTFOLIO_BY_LOB.reduce((s, x) => s + x.premiumM, 0);
  const weightedLossRatio = PORTFOLIO_BY_LOB.reduce((s, x) => s + x.premiumM * x.lossRatio, 0) / totalPremium;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/carrier" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Carrier hub
      </Link>

      <div>
        <div className="qi-chip mb-3">Carrier · Portfolio analytics</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Portfolio analytics</h1>
        <p className="text-ink-soft mt-1.5">Premium and loss-ratio decomposition by line of business, state, and channel.</p>
      </div>

      {/* KPI strip */}
      <div className="grid sm:grid-cols-3 gap-3">
        <Stat k="Total US GWP" v={`$${totalPremium}M`} sub="across 7 LoBs" tone="brand" />
        <Stat k="Weighted loss ratio" v={`${(weightedLossRatio * 100).toFixed(1)}%`} sub="all LoBs combined" />
        <Stat k="Trailing 8Q trend" v={"−9 pts"} sub="loss ratio improvement" tone="emerald" />
      </div>

      {/* By LoB */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">By line of business</div>
            <div className="text-sm text-ink-soft">Premium share + loss ratio. Width = premium share.</div>
          </div>
          <BarChart3 className="w-4 h-4 text-ink-mute" />
        </div>
        <div className="space-y-2.5">
          {PORTFOLIO_BY_LOB.map((row) => (
            <BarRow
              key={row.lob}
              label={row.lob}
              valueLeft={`$${row.premiumM}M`}
              valueRight={`${(row.lossRatio * 100).toFixed(0)}% LR`}
              widthPct={row.share * 100}
              tone={row.lossRatio > 0.7 ? "warn" : row.lossRatio > 0.65 ? "neutral" : "good"}
            />
          ))}
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">By state</div>
          <div className="mt-4 space-y-2.5">
            {PORTFOLIO_BY_STATE.map((row) => {
              const max = Math.max(...PORTFOLIO_BY_STATE.map((r) => r.premiumM));
              return (
                <BarRow
                  key={row.state}
                  label={row.state}
                  valueLeft={`$${row.premiumM}M`}
                  valueRight={`${(row.lossRatio * 100).toFixed(0)}% LR`}
                  widthPct={(row.premiumM / max) * 100}
                  tone={row.lossRatio > 0.7 ? "warn" : "neutral"}
                />
              );
            })}
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">By channel</div>
          <div className="mt-4 space-y-2.5">
            {PORTFOLIO_BY_CHANNEL.map((row) => {
              const max = Math.max(...PORTFOLIO_BY_CHANNEL.map((r) => r.premiumM));
              return (
                <BarRow
                  key={row.channel}
                  label={row.channel}
                  valueLeft={`$${row.premiumM}M`}
                  valueRight={`${(row.lossRatio * 100).toFixed(0)}% LR`}
                  widthPct={(row.premiumM / max) * 100}
                  tone={row.lossRatio > 0.7 ? "warn" : "neutral"}
                />
              );
            })}
          </div>
        </Card>
      </div>

      {/* Trend */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Loss-ratio trend (8 quarters)</div>
          <span className="inline-flex items-center gap-1 text-emerald-700 text-[11px] font-semibold">
            <TrendingDown className="w-3.5 h-3.5" />
            improving
          </span>
        </div>
        <Trendline points={LOSS_RATIO_TIMESERIES} />
      </Card>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "emerald" }) {
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${tone === "brand" ? "text-brand-700" : tone === "emerald" ? "text-emerald-700" : "text-ink"}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}

function BarRow({ label, valueLeft, valueRight, widthPct, tone }: { label: string; valueLeft: string; valueRight: string; widthPct: number; tone: "good" | "neutral" | "warn" }) {
  const grad = tone === "good"
    ? "linear-gradient(90deg,#10B981,#9c4dcc)"
    : tone === "warn"
      ? "linear-gradient(90deg,#F59E0B,#EF4444)"
      : "linear-gradient(90deg,#6a1b9a,#9c4dcc)";
  return (
    <div>
      <div className="flex items-end justify-between text-xs mb-1">
        <span className="text-ink font-semibold">{label}</span>
        <span className="text-ink-soft tabular-nums">
          {valueLeft} <span className="text-ink-mute mx-1">·</span> {valueRight}
        </span>
      </div>
      <div className="h-2.5 rounded-full bg-ink-line/50 overflow-hidden">
        <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${widthPct}%`, background: grad }} />
      </div>
    </div>
  );
}

function Trendline({ points }: { points: { quarter: string; lossRatio: number }[] }) {
  const W = 720, H = 160, pad = 28;
  const min = 0.55, max = 0.75;
  const x = (i: number) => pad + (W - pad * 2) * (i / (points.length - 1));
  const y = (v: number) => pad + (H - pad * 2) * (1 - (v - min) / (max - min));
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.lossRatio).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      <defs>
        <linearGradient id="trend" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6a1b9a" />
          <stop offset="100%" stopColor="#9c4dcc" />
        </linearGradient>
      </defs>
      <line x1={pad} x2={W - pad} y1={H - pad} y2={H - pad} stroke="#E2E8F0" />
      <path d={path} fill="none" stroke="url(#trend)" strokeWidth="2.5" strokeLinecap="round" />
      {points.map((p, i) => (
        <g key={p.quarter}>
          <circle cx={x(i)} cy={y(p.lossRatio)} r="4" fill="#6a1b9a" stroke="#fff" strokeWidth="2" />
          <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="9" fill="#94A3B8">{p.quarter}</text>
          <text x={x(i)} y={y(p.lossRatio) - 10} textAnchor="middle" fontSize="9" fill="#0F172A" fontWeight="700">{(p.lossRatio * 100).toFixed(0)}%</text>
        </g>
      ))}
    </svg>
  );
}
