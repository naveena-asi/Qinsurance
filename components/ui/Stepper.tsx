import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export type Step = { id: string; label: string };

type Props = {
  steps: Step[];
  currentIndex: number;
};

export function Stepper({ steps, currentIndex }: Props) {
  return (
    <div className="w-full flex items-center justify-center gap-3">
      {steps.map((s, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        return (
          <React.Fragment key={s.id}>
            <div className="flex flex-col items-center gap-1.5 min-w-0">
              <div
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold transition",
                  done && "bg-emerald-500 text-white",
                  active && "bg-brand-600 text-white ring-4 ring-brand-200/60",
                  !done && !active && "bg-white border border-ink-line text-ink-mute",
                )}
              >
                {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </div>
              <span
                className={cn(
                  "text-xs whitespace-nowrap",
                  (done || active) ? "text-ink font-medium" : "text-ink-mute",
                )}
              >
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "h-[2px] flex-1 max-w-16 rounded-full transition",
                  i < currentIndex ? "bg-emerald-400" : "bg-ink-line",
                )}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
