"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { MessageSquarePlus, Send, X, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useSession } from "@/lib/session";
import { useWorkspace, type AnnotationTarget } from "@/lib/workspace";
import { cn } from "@/lib/cn";

type Props = {
  target: AnnotationTarget;
  className?: string;
};

export function AnnotateButton({ target, className }: Props) {
  const [open, setOpen] = useState(false);
  const [body, setBody] = useState("");
  const [justPosted, setJustPosted] = useState(false);

  const user = useSession((s) => s.user);
  const workspaceId = useWorkspace((s) => s.currentWorkspaceId);
  const addAnnotation = useWorkspace((s) => s.addAnnotation);
  // Select the raw array (stable reference) and filter via useMemo so the
  // store selector doesn't return a fresh array on every render.
  const allAnnotations = useWorkspace((s) => s.annotations);
  const annotations = useMemo(
    () =>
      allAnnotations.filter(
        (a) =>
          a.workspaceId === workspaceId &&
          a.target.type === target.type &&
          a.target.id === target.id,
      ),
    [allAnnotations, workspaceId, target.type, target.id],
  );

  if (!user || !workspaceId) {
    return null;
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = body.trim();
    if (!text) return;
    addAnnotation(workspaceId!, user!.email, target, text);
    setBody("");
    setJustPosted(true);
    setTimeout(() => setJustPosted(false), 2200);
  }

  return (
    <div className={cn("w-full", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "w-full rounded-xl border p-3 flex items-center gap-3 text-left transition",
          open
            ? "bg-brand-50 border-brand-300"
            : "bg-white border-ink-line hover:border-brand-300 hover:bg-brand-50/60",
        )}
      >
        <span
          className="w-9 h-9 rounded-tile text-white flex items-center justify-center shrink-0"
          style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
        >
          <MessageSquarePlus className="w-4 h-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-ink">
            {open ? "Write an annotation" : "Annotate this"}
          </div>
          <div className="text-xs text-ink-soft">
            {annotations.length > 0
              ? `${annotations.length} pinned in this workspace`
              : "Pin a note for your team — saved to your workspace."}
          </div>
        </div>
        {open ? <X className="w-4 h-4 text-ink-mute" /> : <ArrowRight className="w-4 h-4 text-ink-mute" />}
      </button>

      {open && (
        <div className="mt-3 rounded-xl border border-brand-100 bg-white p-3">
          {justPosted && (
            <div className="mb-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-3 py-2 flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5" /> Annotation saved to your workspace.
              <Link href="/workspace" className="ml-auto qi-link text-[11px]">View all →</Link>
            </div>
          )}

          <form onSubmit={submit} className="space-y-2">
            <textarea
              autoFocus
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Draft a note for the team — why this matters, what to watch, what to try."
              className="w-full rounded-lg border border-ink-line bg-white p-3 text-sm text-ink focus:outline-none focus:border-brand-500 focus:shadow-ring resize-y min-h-[100px]"
            />
            <div className="flex items-center justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => { setOpen(false); setBody(""); }}>
                Cancel
              </Button>
              <Button type="submit" disabled={!body.trim()}>
                <Send className="w-4 h-4" /> Post
              </Button>
            </div>
          </form>

          {annotations.length > 0 && (
            <div className="mt-3 pt-3 border-t border-brand-100">
              <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute mb-2">
                Pinned here
              </div>
              <ul className="space-y-2">
                {annotations.slice(0, 3).map((a) => (
                  <li key={a.id} className="text-xs text-ink bg-brand-50/40 border border-brand-100 rounded-lg p-2">
                    <div className="text-[10px] text-ink-mute mb-0.5">
                      {a.authorEmail} · {new Date(a.createdAt).toLocaleDateString()}
                    </div>
                    <div className="line-clamp-2">{a.body}</div>
                  </li>
                ))}
              </ul>
              {annotations.length > 3 && (
                <Link href="/workspace" className="mt-2 block qi-link text-[11px]">
                  View all {annotations.length} →
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
