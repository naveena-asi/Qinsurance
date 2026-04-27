"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CheckCircle2, Circle, MessageCircle, Trash2, ExternalLink, Send } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useWorkspace, type Annotation } from "@/lib/workspace";
import { componentById } from "@/lib/content/components";
import { stageById } from "@/lib/content/stages";
import { cn } from "@/lib/cn";

export function AnnotationsList({ workspaceId, viewerEmail }: { workspaceId: string; viewerEmail: string }) {
  const all = useWorkspace((s) => s.annotations);
  const annotations = useMemo(
    () => all.filter((a) => a.workspaceId === workspaceId),
    [all, workspaceId],
  );
  return (
    <div className="space-y-3">
      {annotations.map((a) => (
        <AnnotationCard key={a.id} a={a} viewerEmail={viewerEmail} />
      ))}
    </div>
  );
}

function AnnotationCard({ a, viewerEmail }: { a: Annotation; viewerEmail: string }) {
  const resolve = useWorkspace((s) => s.resolveAnnotation);
  const remove = useWorkspace((s) => s.deleteAnnotation);
  const addComment = useWorkspace((s) => s.addComment);
  const [draft, setDraft] = useState("");
  const [expanded, setExpanded] = useState(a.comments.length > 0);

  const t = targetInfo(a.target);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = draft.trim();
    if (!body) return;
    addComment(a.id, viewerEmail, body);
    setDraft("");
  }

  return (
    <Card className={cn("p-4 transition", a.resolved && "opacity-70")}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => resolve(a.id)}
          className="mt-0.5 shrink-0 text-emerald-600 hover:scale-105 transition"
          aria-label={a.resolved ? "Reopen annotation" : "Resolve annotation"}
        >
          {a.resolved ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5 text-ink-mute hover:text-emerald-600" />}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center flex-wrap gap-2">
            <span className="qi-chip">{t?.label ?? "Unknown target"}</span>
            {a.resolved && (
              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                Resolved
              </span>
            )}
            <span className="text-[11px] text-ink-mute">
              by {a.authorEmail} · {new Date(a.createdAt).toLocaleDateString()}
            </span>
            {t && (
              <Link href={t.href} className="ml-auto text-[11px] text-brand-700 font-semibold inline-flex items-center gap-1 hover:text-brand-900">
                Open <ExternalLink className="w-3 h-3" />
              </Link>
            )}
          </div>

          <div className="mt-2 text-sm text-ink leading-relaxed whitespace-pre-wrap">{a.body}</div>

          <div className="mt-3 flex items-center gap-3 text-[11px]">
            <button
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1 text-ink-soft hover:text-brand-700 transition"
            >
              <MessageCircle className="w-3 h-3" />
              {a.comments.length === 0 ? "Add comment" : `${a.comments.length} comment${a.comments.length === 1 ? "" : "s"}`}
            </button>
            <button
              onClick={() => remove(a.id)}
              className="inline-flex items-center gap-1 text-ink-mute hover:text-red-600 transition ml-auto"
            >
              <Trash2 className="w-3 h-3" /> Delete
            </button>
          </div>

          {expanded && (
            <div className="mt-3 space-y-2">
              {a.comments.map((c) => (
                <div key={c.id} className="rounded-xl bg-brand-50/40 border border-brand-100 p-3">
                  <div className="text-[11px] text-ink-mute mb-1">
                    <span className="font-semibold text-ink">{c.authorEmail}</span> · {new Date(c.createdAt).toLocaleString()}
                  </div>
                  <div className="text-sm text-ink whitespace-pre-wrap">{c.body}</div>
                </div>
              ))}

              <form onSubmit={submit} className="flex items-center gap-2">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Reply…"
                  className="qi-input flex-1"
                />
                <Button type="submit" size="md" disabled={!draft.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

function targetInfo(target: Annotation["target"]) {
  if (target.type === "component") {
    const c = componentById(target.id);
    if (!c) return null;
    return { label: `Component · ${c.name}`, href: `/chain?c=${c.id}` };
  }
  const s = stageById(target.id);
  if (!s) return null;
  return { label: `Stage · ${s.name}`, href: `/flow?stage=${s.id}` };
}
