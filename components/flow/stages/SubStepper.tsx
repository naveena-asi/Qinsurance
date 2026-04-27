"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export type SubStep = { id: string; label: string };

export function SubStepper({
  steps, currentIndex, onJump, className,
}: {
  steps: SubStep[];
  currentIndex: number;
  onJump?: (i: number) => void;
  className?: string;
}) {
  return (
    <div className={cn("w-full flex items-center gap-1.5", className)}>
      {steps.map((s, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        return (
          <div key={s.id} className="flex items-center flex-1 last:flex-none">
            <button
              type="button"
              onClick={() => onJump?.(i)}
              disabled={!onJump}
              className="flex flex-col items-center gap-1 min-w-0"
            >
              <span
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold transition",
                  active && "text-white ring-4 ring-brand-200/60",
                  done && "bg-emerald-500 text-white",
                  !done && !active && "bg-white border border-ink-line text-ink-mute",
                )}
                style={active ? { background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" } : undefined}
              >
                {done ? <Check className="w-3 h-3" /> : i + 1}
              </span>
              <span className={cn(
                "text-[10px] whitespace-nowrap",
                (done || active) ? "text-ink font-semibold" : "text-ink-mute",
              )}>
                {s.label}
              </span>
            </button>
            {i < steps.length - 1 && (
              <div className="flex-1 h-[2px] mx-1 rounded-full bg-ink-line relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-500"
                  style={{
                    width: i < currentIndex ? "100%" : i === currentIndex ? "50%" : "0%",
                    background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)",
                  }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
