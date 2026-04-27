"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STAGES } from "@/lib/content/stages";
import { cn } from "@/lib/cn";

type Props = {
  index: number;
  setIndex: (i: number | ((prev: number) => number)) => void;
  /** kept for back-compat with parent state; auto-play UI removed */
  playing: boolean;
  setPlaying: (p: boolean | ((prev: boolean) => boolean)) => void;
  speed: number;
  setSpeed: (n: number) => void;
};

export function LifecyclePipeline({ index, setIndex, setPlaying }: Props) {
  const stage = STAGES[index];
  const progress = ((index + 1) / STAGES.length) * 100;

  return (
    <div className="qi-card p-4 md:p-5">
      {/* Header row — current stage name + blurb on the left, transport on the right */}
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-brand-700 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-full">
              Stage {index + 1} of {STAGES.length}
            </span>
            <span className="text-base font-bold text-ink truncate">{stage.name}</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={stage.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="text-[12.5px] text-ink-soft leading-snug mt-1 line-clamp-2"
            >
              {stage.blurb}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <IconBtn
            label="Previous stage"
            onClick={() => { setPlaying(false); setIndex((i) => Math.max(0, i - 1)); }}
            disabled={index === 0}
          >
            <ChevronLeft className="w-4 h-4" />
          </IconBtn>
          <IconBtn
            label="Next stage"
            onClick={() => { setPlaying(false); setIndex((i) => Math.min(STAGES.length - 1, i + 1)); }}
            disabled={index === STAGES.length - 1}
          >
            <ChevronRight className="w-4 h-4" />
          </IconBtn>
        </div>
      </div>

      {/* Pipeline */}
      <div className="mt-4 overflow-x-auto">
        <div className="min-w-[640px]">
          <PipelineSVG activeIndex={index} onSelect={(i) => { setIndex(i); setPlaying(false); }} />
        </div>
      </div>

      {/* Narration + progress */}
      <div className="mt-3 flex items-center gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id + "-narr"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-[11px] text-ink-mute italic truncate flex-1 min-w-0"
          >
            {stage.narration}
          </motion.div>
          <div className="flex items-center gap-2 shrink-0 w-40">
            <div className="flex-1 h-1.5 rounded-full bg-brand-100 overflow-hidden">
              <div
                className="h-full rounded-full transition-[width] duration-500"
                style={{ width: `${progress}%`, background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }}
              />
            </div>
            <div className="text-[10px] text-ink-mute tabular-nums w-9 text-right">{Math.round(progress)}%</div>
          </div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function IconBtn({
  children, onClick, disabled, label,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex items-center justify-center w-8 h-8 rounded-full border transition",
        disabled
          ? "bg-white text-ink-mute border-ink-line opacity-50 cursor-not-allowed"
          : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
      )}
    >
      {children}
    </button>
  );
}

function PipelineSVG({
  activeIndex, onSelect,
}: {
  activeIndex: number;
  onSelect: (i: number) => void;
}) {
  const W = 720;
  const H = 76;
  const pad = 32;
  const step = (W - pad * 2) / (STAGES.length - 1);
  const r = 13;
  const labelY = 56;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" aria-label="Policy lifecycle pipeline">
      <defs>
        <linearGradient id="lc-edge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"  stopColor="#6a1b9a" />
          <stop offset="100%" stopColor="#9c4dcc" />
        </linearGradient>
        <linearGradient id="lc-node-active" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8633B8" />
          <stop offset="100%" stopColor="#581585" />
        </linearGradient>
        <linearGradient id="lc-node-done" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      {/* Edges */}
      {STAGES.slice(0, -1).map((s, i) => {
        const x1 = pad + step * i + r + 2;
        const x2 = pad + step * (i + 1) - r - 2;
        const y = 24;
        const completed = i < activeIndex;
        const active = i === activeIndex;
        return (
          <g key={`e-${s.id}`}>
            <line x1={x1} y1={y} x2={x2} y2={y} stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
            <line
              x1={x1}
              y1={y}
              x2={completed ? x2 : active ? (x1 + x2) / 2 : x1}
              y2={y}
              stroke="url(#lc-edge)"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ transition: "all 550ms ease-out" }}
            />
          </g>
        );
      })}

      {/* Nodes */}
      {STAGES.map((s, i) => {
        const cx = pad + step * i;
        const cy = 24;
        const completed = i < activeIndex;
        const active = i === activeIndex;
        const fill = active ? "url(#lc-node-active)" : completed ? "url(#lc-node-done)" : "#FFFFFF";
        const stroke = active ? "#6a1b9a" : completed ? "#10B981" : "#CBD5E1";
        return (
          <g
            key={s.id}
            onClick={() => onSelect(i)}
            style={{ cursor: "pointer" }}
            aria-label={`Stage ${s.order}: ${s.name}`}
          >
            {active && (
              <circle cx={cx} cy={cy} r={r + 5} fill="none" stroke="#9c4dcc" strokeWidth="1.5" opacity="0.55" />
            )}
            <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={active ? 2 : 1.5} />
            {completed ? (
              <path
                d={`M ${cx - 4.5} ${cy} l 3 3 l 6 -6`}
                stroke="#FFFFFF"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={active ? "#FFFFFF" : "#94A3B8"}>
                {s.order}
              </text>
            )}
            <text
              x={cx}
              y={labelY}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight={active ? 700 : 600}
              fill={active ? "#0F172A" : completed ? "#475569" : "#94A3B8"}
            >
              {shortName(s.name)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function shortName(name: string): string {
  return name
    .replace(" & Administer", "")
    .replace(" & Collect", "")
    .replace(" / Retain", "")
    .replace(" cession", "");
}
