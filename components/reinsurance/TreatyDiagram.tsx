"use client";

import type { TreatyKind } from "@/lib/content/reinsurance";

type Props = { kind: TreatyKind };

export function TreatyDiagram({ kind }: Props) {
  if (kind === "QS") return <QuotaShareDiagram />;
  if (kind === "SURPLUS") return <SurplusDiagram />;
  return <XolDiagram />;
}

function QuotaShareDiagram() {
  const W = 520, H = 200;
  const cedent = 55;
  const reins = 100 - cedent;
  const risks = [120, 180, 140, 220, 160, 100]; // arbitrary "risk sizes" in px for illustrative bars
  const barY = 120;
  const gap = 18;
  const totalW = risks.reduce((a, b) => a + b, 0) + gap * (risks.length - 1);
  let x = (W - totalW) / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" aria-label="Quota share diagram">
      <defs>
        <linearGradient id="qs-cedent" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"  stopColor="#9c4dcc" />
          <stop offset="100%" stopColor="#6a1b9a" />
        </linearGradient>
        <linearGradient id="qs-reins" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9c4dcc" />
          <stop offset="100%" stopColor="#DB2777" />
        </linearGradient>
      </defs>

      <text x={W / 2} y={24} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
        Every risk split {cedent}% / {reins}%
      </text>

      {risks.map((w, i) => {
        const cx = x;
        const cedentW = (w * cedent) / 100;
        const reinsW = w - cedentW;
        const group = (
          <g key={i}>
            <rect x={cx} y={barY} width={cedentW} height="48" rx="6" fill="url(#qs-cedent)" />
            <rect x={cx + cedentW} y={barY} width={reinsW} height="48" rx="6" fill="url(#qs-reins)" />
            <text x={cx + w / 2} y={barY - 8} textAnchor="middle" fontSize="10" fill="#64748B">
              Risk {i + 1}
            </text>
          </g>
        );
        x += w + gap;
        return group;
      })}

      <g transform={`translate(${W / 2 - 140}, ${H - 28})`}>
        <rect width="12" height="12" rx="3" fill="url(#qs-cedent)" />
        <text x="18" y="10" fontSize="11" fill="#0F172A">Cedent {cedent}%</text>
        <rect x="120" width="12" height="12" rx="3" fill="url(#qs-reins)" />
        <text x="138" y="10" fontSize="11" fill="#0F172A">Reinsurer {reins}%</text>
      </g>
    </svg>
  );
}

function SurplusDiagram() {
  const W = 520, H = 200;
  const line = 80; // retention "line" — visualised as a horizontal threshold
  const risks = [
    { label: "Small ($600k)",  h: 48  }, // below line, retained 100%
    { label: "Medium ($1.5M)", h: 110 },
    { label: "Large ($3M)",    h: 150 },
    { label: "XL ($5M)",       h: 170 },
  ];
  const gap = 60;
  const barW = 60;
  let x = 60;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" aria-label="Surplus share diagram">
      <defs>
        <linearGradient id="surplus-cedent" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#6a1b9a" />
          <stop offset="100%" stopColor="#9c4dcc" />
        </linearGradient>
        <linearGradient id="surplus-reins" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#9c4dcc" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>

      <text x={W / 2} y={18} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
        Retention line — surplus above cedes pro-rata
      </text>

      {/* Retention line */}
      <line x1="30" x2={W - 30} y1={180 - line} y2={180 - line} stroke="#6a1b9a" strokeWidth="1.5" strokeDasharray="5 4" />
      <text x={W - 30} y={180 - line - 6} textAnchor="end" fontSize="10" fill="#6a1b9a" fontWeight="700">
        Retention line ($1M)
      </text>

      {risks.map((r) => {
        const cedentH = Math.min(r.h, line);
        const reinsH = Math.max(0, r.h - line);
        const cx = x;
        const group = (
          <g key={r.label}>
            <rect x={cx} y={180 - cedentH} width={barW} height={cedentH} rx="6" fill="url(#surplus-cedent)" />
            {reinsH > 0 && (
              <rect x={cx} y={180 - cedentH - reinsH} width={barW} height={reinsH} rx="6" fill="url(#surplus-reins)" />
            )}
            <text x={cx + barW / 2} y={194} textAnchor="middle" fontSize="10" fill="#64748B">
              {r.label}
            </text>
          </g>
        );
        x += barW + gap;
        return group;
      })}
    </svg>
  );
}

function XolDiagram() {
  const W = 520, H = 220;
  const layers = [
    { band: "Working",    attach: 0,   limit: 20,  color: "#E9D5FF", label: "Retained ($0 – $20M)" },
    { band: "Layer 1",    attach: 20,  limit: 30,  color: "#C4B5FD", label: "$30M xs $20M" },
    { band: "Layer 2",    attach: 50,  limit: 50,  color: "#9c4dcc", label: "$50M xs $50M" },
    { band: "Layer 3",    attach: 100, limit: 100, color: "#6a1b9a", label: "$100M xs $100M" },
    { band: "Top layer",  attach: 200, limit: 100, color: "#4C1D95", label: "$100M xs $200M" },
  ];
  const total = 300; // 0 → 300M tower
  const towerX = 200, towerW = 120, towerTop = 20, towerBottom = H - 30;
  const towerH = towerBottom - towerTop;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" aria-label="Excess of Loss tower diagram">
      <text x={W / 2} y={14} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
        Catastrophe XoL tower · $300M total
      </text>

      {/* Tower frame */}
      {layers.map((l) => {
        const y = towerBottom - ((l.attach + l.limit) / total) * towerH;
        const h = (l.limit / total) * towerH;
        return (
          <g key={l.band}>
            <rect x={towerX} y={y} width={towerW} height={h} fill={l.color} stroke="#FFFFFF" strokeWidth="1.5" />
            <text x={towerX + towerW / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={l.attach < 50 ? "#0F172A" : "#FFFFFF"}>
              {l.band}
            </text>

            {/* Annotation line */}
            <line x1={towerX + towerW} y1={y + h / 2} x2={towerX + towerW + 30} y2={y + h / 2} stroke="#94A3B8" strokeWidth="1" />
            <text x={towerX + towerW + 34} y={y + h / 2 + 4} fontSize="10" fill="#0F172A" fontWeight="600">
              {l.label}
            </text>
          </g>
        );
      })}

      {/* Attach + limit axis */}
      {[0, 50, 100, 200, 300].map((v) => {
        const y = towerBottom - (v / total) * towerH;
        return (
          <g key={v}>
            <line x1={towerX - 30} y1={y} x2={towerX} y2={y} stroke="#CBD5E1" strokeWidth="1" />
            <text x={towerX - 36} y={y + 3} textAnchor="end" fontSize="10" fill="#64748B">${v}M</text>
          </g>
        );
      })}
    </svg>
  );
}
