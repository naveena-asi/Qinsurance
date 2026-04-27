"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, Building2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { LIFECYCLE } from "@/lib/valueChain";
import { DEMO_EVENTS, DEMO_POLICY_ID, DEMO_INSURED, DEMO_CARRIER } from "@/lib/content/demo-flow";
import { cn } from "@/lib/cn";

type Props = {
  autoStart?: boolean;
  className?: string;
};

export function DemoFlow({ className }: Props) {
  const [index, setIndex] = useState(0);

  const event = DEMO_EVENTS[index];
  const progress = ((index + 1) / DEMO_EVENTS.length) * 100;

  return (
    <Card className={cn("p-5 md:p-6", className)}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            className="w-11 h-11 rounded-tile flex items-center justify-center text-white shrink-0"
            style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
          >
            <Sparkles className="w-5 h-5" />
          </span>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-700 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-full">
                Live demo
              </span>
              <span className="text-[11px] text-ink-mute inline-flex items-center gap-1">
                <Building2 className="w-3 h-3" /> {DEMO_CARRIER}
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-ink mt-1">
              Policy {DEMO_POLICY_ID} · {DEMO_INSURED}
            </h3>
            <p className="text-sm text-ink-soft">
              Follow one commercial property policy through all 8 lifecycle stages.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            aria-label="Previous step"
            title="Previous step"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-ink-line text-ink-soft hover:border-brand-300 hover:text-brand-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIndex((i) => Math.min(DEMO_EVENTS.length - 1, i + 1))}
            disabled={index === DEMO_EVENTS.length - 1}
            aria-label="Next step"
            title="Next step"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-ink-line text-ink-soft hover:border-brand-300 hover:text-brand-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stage pipeline */}
      <div className="mt-5 rounded-card bg-brand-50/40 border border-brand-100 p-4 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[600px] gap-1">
          {LIFECYCLE.map((s, i) => {
            const done = i < index;
            const active = i === index;
            return (
              <div key={s.id} className="flex items-center flex-1 last:flex-none">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="flex flex-col items-center gap-1 min-w-0 transition"
                >
                  <span
                    className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold transition",
                      active && "text-white ring-4 ring-brand-200/60",
                      done && "bg-emerald-500 text-white",
                      !done && !active && "bg-white text-ink-mute border border-ink-line",
                    )}
                    style={active ? { background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" } : undefined}
                  >
                    {s.order}
                  </span>
                  <span className={cn("text-[10px] whitespace-nowrap", (active || done) ? "text-ink font-semibold" : "text-ink-mute")}>
                    {s.name}
                  </span>
                </button>
                {i < LIFECYCLE.length - 1 && (
                  <div className="flex-1 h-[2px] mx-1 rounded-full bg-ink-line relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-500"
                      style={{
                        width: i < index ? "100%" : i === index ? "50%" : "0%",
                        background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)",
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-1 rounded-full bg-brand-100 overflow-hidden">
          <div
            className="h-full rounded-full transition-[width] duration-500"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)",
            }}
          />
        </div>
      </div>

      {/* Event detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={event.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="mt-5 grid lg:grid-cols-[1.1fr_1fr] gap-4"
        >
          {/* Narration */}
          <Card className="p-5 bg-white">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">
              Step {index + 1} of {DEMO_EVENTS.length} · {event.timestamp}
            </div>
            <h4 className="mt-1 text-lg font-bold text-ink">{event.title}</h4>
            <p className="text-sm text-ink-soft mt-2 leading-relaxed">{event.narration}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {event.systems.map((s) => (
                <span key={s} className="qi-chip">{s}</span>
              ))}
            </div>
          </Card>

          {/* Inputs / outputs */}
          <Card className="p-5 bg-white">
            <div className="grid grid-cols-2 gap-5">
              <DataColumn title="Data in" items={event.inputs} tone="ink" />
              <DataColumn title="Data out" items={event.outputs} tone="brand" />
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    </Card>
  );
}

function DataColumn({
  title, items, tone,
}: {
  title: string;
  items: { label: string; value: string }[];
  tone: "ink" | "brand";
}) {
  return (
    <div>
      <div className={cn(
        "text-[11px] uppercase tracking-wider font-semibold mb-2",
        tone === "brand" ? "text-brand-700" : "text-ink-mute",
      )}>
        {title}
      </div>
      <dl className="space-y-2">
        {items.map((it) => (
          <div key={it.label} className="text-sm">
            <dt className="text-ink-mute text-[11px]">{it.label}</dt>
            <dd className={cn(
              "font-semibold leading-tight",
              tone === "brand" ? "text-brand-800" : "text-ink",
            )}>{it.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
