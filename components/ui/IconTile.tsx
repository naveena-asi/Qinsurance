import * as React from "react";
import { cn } from "@/lib/cn";
import { tokens, type BandKey } from "@/lib/tokens";

type Size = "sm" | "md" | "lg";

type Props = {
  icon: React.ReactNode;
  band?: BandKey;
  size?: Size;
  className?: string;
};

const sizes: Record<Size, string> = {
  sm: "w-9 h-9 rounded-[8px]",
  md: "w-11 h-11 rounded-tile",
  lg: "w-14 h-14 rounded-[12px]",
};

const iconSizes: Record<Size, string> = {
  sm: "[&>svg]:w-4 [&>svg]:h-4",
  md: "[&>svg]:w-5 [&>svg]:h-5",
  lg: "[&>svg]:w-6 [&>svg]:h-6",
};

export function IconTile({ icon, band = "presale", size = "md", className }: Props) {
  const { tile, icon: iconColor } = tokens.bands[band];
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center shrink-0",
        sizes[size],
        iconSizes[size],
        className,
      )}
      style={{ background: tile, color: iconColor }}
    >
      {icon}
    </span>
  );
}
