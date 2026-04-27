"use client";

import { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import type { LucideIcon } from "lucide-react";

export function StageFrame({
  order, title, eyebrow, subtitle, icon, children,
}: {
  order: number;
  title: string;
  eyebrow?: string;
  subtitle?: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  const Icon = icon;
  return (
    <Card className="p-5 md:p-7">
      <div className="flex items-start gap-4">
        <IconTile icon={<Icon />} band="strategy" size="lg" />
        <div className="flex-1 min-w-0">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-brand-700 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-full inline-flex">
            {eyebrow ?? `Stage ${order} of 8`}
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">{title}</h2>
          {subtitle && <p className="text-ink-soft mt-1.5 leading-relaxed">{subtitle}</p>}
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </Card>
  );
}

export function FieldGroup({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-1.5">{label}</div>
      {children}
      {hint && <div className="mt-1 text-[11px] text-ink-mute">{hint}</div>}
    </label>
  );
}

export function KVGrid({ items }: { items: { k: string; v: string }[] }) {
  return (
    <div className="grid sm:grid-cols-2 gap-2">
      {items.map((it) => (
        <div key={it.k} className="qi-card p-3">
          <div className="text-[10px] uppercase tracking-wider text-ink-mute font-semibold">{it.k}</div>
          <div className="mt-1 text-sm font-semibold text-ink break-words">{it.v}</div>
        </div>
      ))}
    </div>
  );
}

export function fmtUsd(v: number | undefined): string {
  if (v === undefined || !Number.isFinite(v)) return "—";
  return v.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}
