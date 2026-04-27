import * as React from "react";
import { cn } from "@/lib/cn";

type Props = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className, compact }: Props) {
  return (
    <div className={cn("inline-flex items-center gap-2 select-none", className)}>
      <LogoMark />
      {!compact && (
        <div className="leading-none">
          <div className="text-ink font-bold tracking-tight text-[17px]">
            QINSURANCE
          </div>
          <div className="text-[9px] font-semibold tracking-[0.14em] text-brand-700 mt-0.5">
            THE VISUAL OPERATING PICTURE
          </div>
        </div>
      )}
    </div>
  );
}

function LogoMark() {
  return (
    <svg
      width="28"
      height="22"
      viewBox="0 0 28 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="qi-gradient" x1="0" y1="0" x2="28" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8633B8" />
          <stop offset="1" stopColor="#581585" />
        </linearGradient>
      </defs>
      {[2, 6, 10, 14, 18, 22].map((x, i) => {
        const h = [8, 14, 20, 16, 12, 6][i];
        return (
          <rect
            key={x}
            x={x}
            y={20 - h}
            width="3"
            height={h}
            rx="1.5"
            fill="url(#qi-gradient)"
          />
        );
      })}
    </svg>
  );
}
