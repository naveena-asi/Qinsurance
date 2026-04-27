import * as React from "react";
import { cn } from "@/lib/cn";
import { tokens, type BandKey } from "@/lib/tokens";

const labels: Record<BandKey, string> = {
  presale: "Pre-sale",
  risk: "Risk & Policy",
  financial: "Financial",
  service: "Service",
  strategy: "Strategy",
};

export function BandBadge({ band, className }: { band: BandKey; className?: string }) {
  const { tile, icon } = tokens.bands[band];
  return (
    <span
      className={cn(
        "inline-flex items-center h-6 px-2 rounded-full text-[11px] font-semibold",
        className,
      )}
      style={{ background: tile, color: icon }}
    >
      {labels[band]}
    </span>
  );
}
