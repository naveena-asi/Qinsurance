"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronsUpDown, Plus, Settings, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { useWorkspace } from "@/lib/workspace";
import { useSession } from "@/lib/session";

export function WorkspaceSwitcher() {
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  const workspaces = useWorkspace((s) => s.workspaces);
  const currentId = useWorkspace((s) => s.currentWorkspaceId);
  const switchWs = useWorkspace((s) => s.switchWorkspace);
  const createWs = useWorkspace((s) => s.createWorkspace);
  const user = useSession((s) => s.user);

  const current = workspaces.find((w) => w.id === currentId);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  if (!current || !user) return null;

  function onCreate(e: React.FormEvent) {
    e.preventDefault();
    const name = draft.trim();
    if (!name || !user) return;
    const ws = createWs(name, user.email);
    switchWs(ws.id);
    setDraft("");
    setCreating(false);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 h-9 pl-2.5 pr-2 rounded-full bg-white border border-ink-line hover:border-brand-300 transition"
      >
        <span
          className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[11px] font-bold"
          style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
        >
          {current.name[0].toUpperCase()}
        </span>
        <span className="text-[13px] font-semibold text-ink max-w-[140px] truncate">{current.name}</span>
        <PlanBadge plan={current.plan} />
        <ChevronsUpDown className="w-3.5 h-3.5 text-ink-mute" />
      </button>

      {open && (
        <div className="absolute left-0 mt-2 w-72 qi-card p-2 z-40">
          <div className="px-3 py-2 text-[10px] uppercase tracking-wider font-semibold text-ink-mute">
            Your workspaces
          </div>

          <div className="space-y-0.5">
            {workspaces.map((w) => {
              const active = w.id === currentId;
              return (
                <button
                  key={w.id}
                  onClick={() => { switchWs(w.id); setOpen(false); }}
                  className={cn(
                    "w-full flex items-center gap-2 px-3 h-10 rounded-lg transition text-left",
                    active ? "bg-brand-50" : "hover:bg-brand-50/60",
                  )}
                >
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-bold shrink-0"
                    style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
                  >
                    {w.name[0].toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold text-ink truncate">{w.name}</span>
                    <span className="text-[10px] text-ink-mute">{w.members.length} member{w.members.length === 1 ? "" : "s"} · {w.plan.toLowerCase()}</span>
                  </span>
                  {active && <Check className="w-4 h-4 text-brand-700" />}
                </button>
              );
            })}
          </div>

          <div className="my-1 h-px bg-brand-100" />

          {!creating ? (
            <>
              <button
                onClick={() => setCreating(true)}
                className="w-full flex items-center gap-2 px-3 h-9 rounded-lg text-[13px] text-ink-soft hover:bg-brand-50 hover:text-brand-700 transition"
              >
                <Plus className="w-4 h-4" /> Create workspace
              </button>
              <Link
                href="/workspace"
                onClick={() => setOpen(false)}
                className="w-full flex items-center gap-2 px-3 h-9 rounded-lg text-[13px] text-ink-soft hover:bg-brand-50 hover:text-brand-700 transition"
              >
                <Settings className="w-4 h-4" /> Workspace settings
              </Link>
              <Link
                href="/pricing"
                onClick={() => setOpen(false)}
                className="w-full flex items-center gap-2 px-3 h-9 rounded-lg text-[13px] text-brand-700 hover:bg-brand-50 transition"
              >
                <Sparkles className="w-4 h-4" /> Upgrade plan
              </Link>
            </>
          ) : (
            <form onSubmit={onCreate} className="p-2 space-y-2">
              <input
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="New workspace name"
                className="qi-input !h-9"
              />
              <div className="flex items-center gap-2">
                <button type="submit" className="qi-btn-primary !h-9 !px-3 !text-[12px]">Create</button>
                <button type="button" onClick={() => setCreating(false)} className="qi-btn-ghost !h-9 !px-3 !text-[12px]">Cancel</button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

function PlanBadge({ plan }: { plan: "FREE" | "TEAM" | "ENTERPRISE" }) {
  const label = plan === "FREE" ? "Free" : plan === "TEAM" ? "Team" : "Ent";
  return (
    <span
      className={cn(
        "text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full border",
        plan === "FREE" && "bg-white text-ink-soft border-ink-line",
        plan === "TEAM" && "bg-brand-50 text-brand-700 border-brand-200",
        plan === "ENTERPRISE" && "text-white border-transparent",
      )}
      style={plan === "ENTERPRISE" ? { background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" } : undefined}
    >
      {label}
    </span>
  );
}
