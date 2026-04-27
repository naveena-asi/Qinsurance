"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Sparkles, AlertTriangle, FileText, Users, MessageCircle, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Notif = {
  id: string;
  kind: "annotation" | "lead" | "claim" | "renewal" | "workspace" | "system";
  title: string;
  body: string;
  at: string;          // ISO
  href?: string;
  read: boolean;
};

const SEED: Notif[] = [
  { id: "n-1",  kind: "claim",      title: "Claim CL-2026-44817 paid",       body: "Pinnacle P&C disbursed $22,840 by ACH for the hail loss.",                      at: new Date(Date.now() - 1000 * 60 * 22).toISOString(),                  href: "/insured/claims", read: false },
  { id: "n-2",  kind: "annotation", title: "P. Raman replied to your annotation",     body: "On Underwriting: 'Agreed — let's tighten the sprinkler rule for TIV > $2M.'",      at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),              href: "/workspace",      read: false },
  { id: "n-3",  kind: "lead",       title: "New lead matched to BlueLine Cyber MGA",  body: "Veridian Robotics ($28.5K est.) — 87/100 match score.",                              at: new Date(Date.now() - 1000 * 60 * 60 * 7).toISOString(),              href: "/leads/ld_seed_002", read: false },
  { id: "n-4",  kind: "renewal",    title: "3 renewals expire in next 14 days",       body: "Northwood Manufacturing, Skyline Coffee, and Aspen Mountain Lodge.",                  at: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),             href: "/broker/renewals", read: true },
  { id: "n-5",  kind: "workspace",  title: "T. Martinez joined Pinnacle P&C",         body: "Accepted your invite as Editor.",                                                    at: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),             href: "/workspace",      read: true },
  { id: "n-6",  kind: "system",     title: "Bordereaux for Mar 2026 reconciled",      body: "Cyber for SMB Tech · Pinnacle P&C confirmed remittance.",                            at: new Date(Date.now() - 1000 * 60 * 60 * 38).toISOString(),             href: "/mga/bordereaux", read: true },
  { id: "n-7",  kind: "claim",      title: "Veridian Robotics — phishing claim approved", body: "BlueLine Cyber approved $78,000.",                                              at: new Date(Date.now() - 1000 * 60 * 60 * 50).toISOString(),             href: "/insured/claims", read: true },
];

const ICON: Record<Notif["kind"], { icon: React.ComponentType<{ className?: string }>; bg: string; fg: string }> = {
  annotation: { icon: MessageCircle,    bg: "#EDE9FE", fg: "#581585" },
  lead:       { icon: Sparkles,         bg: "#FCE7F3", fg: "#BE185D" },
  claim:      { icon: AlertTriangle,    bg: "#FEE2E2", fg: "#B91C1C" },
  renewal:    { icon: FileText,         bg: "#FEF3C7", fg: "#B45309" },
  workspace:  { icon: Users,            bg: "#DBEAFE", fg: "#1D4ED8" },
  system:     { icon: Bell,             bg: "#DCFCE7", fg: "#15803D" },
};

export default function Page() {
  const [items, setItems] = useState(SEED);

  function markAllRead() {
    setItems((s) => s.map((n) => ({ ...n, read: true })));
  }
  function toggleRead(id: string) {
    setItems((s) => s.map((n) => n.id === id ? { ...n, read: !n.read } : n));
  }

  const unread = items.filter((n) => !n.read).length;

  return (
    <div className="px-6 py-8 max-w-3xl mx-auto space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="qi-chip mb-3">Notifications</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Inbox</h1>
          <p className="text-ink-soft mt-1.5">{unread} unread · annotations, leads, claims, renewals, workspace.</p>
        </div>
        {unread > 0 && (
          <Button variant="secondary" onClick={markAllRead}>
            <CheckCircle2 className="w-4 h-4" /> Mark all read
          </Button>
        )}
      </div>

      <div className="space-y-2">
        {items.map((n) => {
          const m = ICON[n.kind];
          const Icon = m.icon;
          return (
            <div
              key={n.id}
              onClick={() => toggleRead(n.id)}
              className={cn(
                "group qi-card p-4 flex items-start gap-3 cursor-pointer transition",
                !n.read && "border-l-4 border-l-brand-500",
              )}
            >
              <span
                className="w-9 h-9 rounded-tile flex items-center justify-center shrink-0"
                style={{ background: m.bg, color: m.fg }}
              >
                <Icon className="w-4 h-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className={cn("text-sm leading-tight", n.read ? "text-ink" : "text-ink font-bold")}>{n.title}</div>
                  {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />}
                </div>
                <div className="text-[12px] text-ink-soft mt-0.5">{n.body}</div>
                <div className="mt-1 flex items-center justify-between gap-3 text-[11px] text-ink-mute">
                  <span>{relativeTime(n.at)}</span>
                  {n.href && (
                    <Link href={n.href} className="qi-link text-[11px]" onClick={(e) => e.stopPropagation()}>
                      Open →
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function relativeTime(iso: string): string {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
