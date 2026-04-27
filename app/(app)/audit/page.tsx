"use client";

import { useMemo, useState } from "react";
import {
  Activity, CheckCircle2, XCircle, LogIn, LogOut, Plus, Edit3, Trash2, Send, Share2, Code,
  Search, Download,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { AUDIT_EVENTS, type AuditEvent } from "@/lib/content/round6-data";
import { cn } from "@/lib/cn";

const ACTION_ICON: Record<AuditEvent["action"], React.ComponentType<{ className?: string }>> = {
  Login:    LogIn,
  Logout:   LogOut,
  Create:   Plus,
  Update:   Edit3,
  Delete:   Trash2,
  Approve:  CheckCircle2,
  Decline:  XCircle,
  Export:   Download,
  Share:    Share2,
  "API call": Code,
};

const ACTION_TONE: Record<AuditEvent["action"], { bg: string; fg: string }> = {
  Login:    { bg: "#DBEAFE", fg: "#1D4ED8" },
  Logout:   { bg: "#F3F4F6", fg: "#475569" },
  Create:   { bg: "#EDE9FE", fg: "#581585" },
  Update:   { bg: "#FEF3C7", fg: "#B45309" },
  Delete:   { bg: "#FEE2E2", fg: "#B91C1C" },
  Approve:  { bg: "#DCFCE7", fg: "#15803D" },
  Decline:  { bg: "#FEE2E2", fg: "#B91C1C" },
  Export:   { bg: "#FCE7F3", fg: "#BE185D" },
  Share:    { bg: "#F3E8FF", fg: "#7E22CE" },
  "API call":{ bg: "#E0F2FE", fg: "#0369A1" },
};

export default function Page() {
  const [q, setQ] = useState("");
  const [actor, setActor] = useState<"ALL" | AuditEvent["actorRole"]>("ALL");
  const [action, setAction] = useState<"ALL" | AuditEvent["action"]>("ALL");

  const filtered = useMemo(() => {
    return AUDIT_EVENTS
      .filter((e) => actor === "ALL" || e.actorRole === actor)
      .filter((e) => action === "ALL" || e.action === action)
      .filter((e) => q.trim() === "" || e.detail.toLowerCase().includes(q.toLowerCase()) || e.actor.toLowerCase().includes(q.toLowerCase()) || e.resourceId.toLowerCase().includes(q.toLowerCase()));
  }, [q, actor, action]);

  // Group by date
  const grouped = useMemo(() => {
    const m = new Map<string, AuditEvent[]>();
    for (const e of filtered) {
      const d = e.at.slice(0, 10);
      const arr = m.get(d) ?? [];
      arr.push(e);
      m.set(d, arr);
    }
    return Array.from(m.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Activity</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Audit log</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Every action across the platform — who did what, when, against which resource, from where.
          </p>
        </div>
        <Button variant="secondary"><Download className="w-4 h-4" /> Export CSV</Button>
      </div>

      <div className="qi-card p-3 flex flex-col md:flex-row gap-3">
        <Input icon={<Search className="w-4 h-4" />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search detail, actor, resource ID…" />
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] text-ink-mute mr-1">Actor</span>
          {(["ALL", "Admin", "Underwriter", "Adjuster", "Broker", "MGA", "Reinsurer", "Customer", "System"] as const).map((a) => (
            <button
              key={a}
              onClick={() => setActor(a)}
              className={cn(
                "h-7 px-2.5 rounded-full text-[11px] font-semibold border transition",
                actor === a ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {a === "ALL" ? "All" : a}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] text-ink-mute mr-1">Action</span>
          {(["ALL", "Login", "Create", "Update", "Approve", "Decline", "Export", "Share", "API call"] as const).map((a) => (
            <button
              key={a}
              onClick={() => setAction(a)}
              className={cn(
                "h-7 px-2.5 rounded-full text-[11px] font-semibold border transition",
                action === a ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {a === "ALL" ? "All" : a}
            </button>
          ))}
        </div>
      </div>

      {grouped.map(([date, events]) => (
        <Card key={date} className="p-0 overflow-hidden">
          <div className="px-5 py-2.5 border-b border-brand-100 flex items-center justify-between bg-brand-50/30">
            <div className="text-sm font-bold text-ink inline-flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-ink-mute" />
              {new Date(date).toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </div>
            <div className="text-[11px] text-ink-mute">{events.length} event{events.length === 1 ? "" : "s"}</div>
          </div>
          <div className="divide-y divide-brand-100">
            {events.map((e) => {
              const Icon = ACTION_ICON[e.action];
              const tone = ACTION_TONE[e.action];
              return (
                <div key={e.id} className="p-4 flex items-start gap-3 hover:bg-brand-50/30 transition">
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: tone.bg, color: tone.fg }}>
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-ink">{e.actor}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-ink-mute bg-ink-line/40 rounded px-1.5 py-0.5">{e.actorRole}</span>
                      <span className="text-[11px] text-ink-soft">{e.action.toLowerCase()}</span>
                      <span className="text-[11px] text-ink-mute">→</span>
                      <span className="text-[11px] text-ink-soft">{e.resource}</span>
                      <span className="font-mono text-[10px] text-ink-mute">{e.resourceId}</span>
                    </div>
                    <div className="text-[12px] text-ink-soft mt-0.5">{e.detail}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[11px] font-mono text-ink-mute tabular-nums">{e.at.slice(11, 19)}</div>
                    <div className="text-[10px] text-ink-mute mt-0.5">{e.ip}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      ))}
    </div>
  );
}
