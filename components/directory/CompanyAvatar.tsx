"use client";

import type { Company } from "@/lib/content/directory";
import { cn } from "@/lib/cn";

type Size = "sm" | "md" | "lg";

const sizes: Record<Size, string> = {
  sm: "w-8 h-8 text-xs rounded-lg",
  md: "w-11 h-11 text-base rounded-xl",
  lg: "w-16 h-16 text-2xl rounded-2xl",
};

export function CompanyAvatar({ company, size = "md", className }: { company: Pick<Company, "name" | "brandHue">; size?: Size; className?: string }) {
  const initials = company.name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0]!)
    .join("")
    .toUpperCase();
  const h = company.brandHue;
  const bg = `linear-gradient(135deg, hsl(${h} 76% 60%) 0%, hsl(${(h + 30) % 360} 80% 50%) 100%)`;
  return (
    <span
      className={cn("inline-flex items-center justify-center font-bold text-white shrink-0", sizes[size], className)}
      style={{ background: bg }}
      aria-hidden
    >
      {initials || "?"}
    </span>
  );
}

export function TypeBadge({ type }: { type: Company["type"] }) {
  const map = {
    CARRIER:    { bg: "#EDE9FE", fg: "#581585", label: "Carrier" },
    BROKER:     { bg: "#FCE7F3", fg: "#BE185D", label: "Broker" },
    WHOLESALER: { bg: "#FEF3C7", fg: "#B45309", label: "Wholesaler" },
    MGA:        { bg: "#D1FAE5", fg: "#047857", label: "MGA" },
  } as const;
  const m = map[type];
  return (
    <span
      className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold"
      style={{ background: m.bg, color: m.fg }}
    >
      {m.label}
    </span>
  );
}
