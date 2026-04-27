"use client";

import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

export type Stage<S extends string> = { id: S; label: string; tone: { bg: string; fg: string } };

export type KanbanItem<S extends string> = {
  id: string;
  stage: S;
  title: string;
  subtitle?: string;
  meta?: { k: string; v: string }[];
  badges?: { label: string; tone?: { bg: string; fg: string } }[];
};

export function KanbanBoard<S extends string>({
  stages, items, onItemClick,
}: {
  stages: Stage<S>[];
  items: KanbanItem<S>[];
  onItemClick?: (id: string) => void;
}) {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(240px, 1fr))` }}>
        {stages.map((s) => {
          const list = items.filter((i) => i.stage === s.id);
          return (
            <div key={s.id} className="rounded-card bg-brand-50/30 border border-brand-100 p-2 min-w-0">
              <div className="flex items-center gap-2 px-2 py-1.5">
                <span className="inline-flex items-center h-6 px-2 rounded-full text-[10px] font-bold" style={{ background: s.tone.bg, color: s.tone.fg }}>
                  {s.label}
                </span>
                <span className="text-[11px] font-semibold text-ink-mute ml-auto">{list.length}</span>
              </div>
              <div className="space-y-2 mt-1">
                {list.map((it) => (
                  <Card
                    key={it.id}
                    interactive={!!onItemClick}
                    onClick={onItemClick ? () => onItemClick(it.id) : undefined}
                    className="p-3 bg-white"
                  >
                    <div className="text-sm font-semibold text-ink leading-tight">{it.title}</div>
                    {it.subtitle && <div className="text-[11px] text-ink-mute mt-0.5 line-clamp-1">{it.subtitle}</div>}

                    {it.meta && (
                      <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1 text-[10px]">
                        {it.meta.map((m) => (
                          <div key={m.k} className="flex items-center justify-between gap-1">
                            <span className="text-ink-mute">{m.k}</span>
                            <span className="text-ink font-semibold truncate">{m.v}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {it.badges && it.badges.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {it.badges.map((b, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center h-5 px-1.5 rounded text-[9px] font-bold"
                            style={b.tone ? { background: b.tone.bg, color: b.tone.fg } : { background: "#EDE9FE", color: "#581585" }}
                          >
                            {b.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </Card>
                ))}
                {list.length === 0 && (
                  <div className="text-[11px] text-ink-mute italic px-2 py-3 text-center">empty</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
