"use client";

import Link from "next/link";
import { ArrowRight, ArrowDown, ArrowUp, Database, ExternalLink, Sparkles, Play } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { AnnotateButton } from "@/components/workspace/AnnotateButton";
import type { LifecycleStage } from "@/lib/content/stages";
import { componentById } from "@/lib/content/components";
import { cn } from "@/lib/cn";

type Props = {
  stage: LifecycleStage;
  overlayOn?: boolean;
  compact?: boolean;
};

export function StageDetail({ stage, overlayOn = false, compact = false }: Props) {
  return (
    <Card className={cn("p-5 md:p-7", compact && "shadow-none border-0 !p-0 !rounded-none")}>
      <div className="flex items-start gap-4">
        <IconTile icon={<stage.icon />} band="strategy" size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-700 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-full">
              Stage {stage.order} of 8
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">{stage.name}</h2>
          <p className="text-ink-soft mt-1.5 leading-relaxed">{stage.description}</p>

          <div
            className="mt-3 p-3 rounded-xl text-sm text-brand-800 flex items-start gap-2 border"
            style={{ background: "#FAF7FF", borderColor: "#DDD6FE" }}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span><b className="font-semibold">Narration:</b> {stage.narration}</span>
          </div>
        </div>
      </div>

      {/* Run this stage */}
      <div className="mt-6">
        <Link
          href={`/flow/${stage.id}/try`}
          className="group qi-card p-4 flex items-center gap-3 hover:shadow-cardHover hover:-translate-y-0.5 transition"
        >
          <span
            className="w-10 h-10 rounded-tile text-white flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
          >
            <Play className="w-4 h-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-ink">Run this stage as a feature</div>
            <div className="text-xs text-ink-soft">Interactive form — enter inputs, see outputs, thread into the next stage.</div>
          </div>
          <ArrowRight className="w-4 h-4 text-ink-mute" />
        </Link>
      </div>

      {/* Annotate */}
      <div className="mt-3">
        <AnnotateButton target={{ type: "stage", id: stage.id }} />
      </div>

      {/* Data in / out */}
      <div className="mt-7 grid md:grid-cols-2 gap-4">
        <Card className="p-5">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-semibold text-ink-mute">
            <ArrowDown className="w-3.5 h-3.5 text-ink" /> Data in
          </div>
          <ul className="mt-3 space-y-2">
            {stage.inputs.map((i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-ink">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-ink-mute shrink-0" />
                {i}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-semibold text-brand-700">
            <ArrowUp className="w-3.5 h-3.5 text-brand-600" /> Data out
          </div>
          <ul className="mt-3 space-y-2">
            {stage.outputs.map((o) => (
              <li key={o} className="flex items-start gap-2 text-sm text-ink">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                {o}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Data points — sample records captured at this stage */}
      <Section
        title={
          <span className="inline-flex items-center gap-2">
            <Database className="w-3.5 h-3.5" /> Sample records captured at this stage
            <span className="text-[10px] font-medium text-ink-mute normal-case tracking-normal">
              · {stage.dataTable.rows.length} records · {stage.dataTable.columns.length} fields
            </span>
          </span>
        }
      >
        <div className="qi-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-brand-50/60">
                <tr className="text-left">
                  <th className="px-3 py-2 w-10 text-[10px] uppercase tracking-wider font-semibold text-ink-mute">#</th>
                  {stage.dataTable.columns.map((c) => (
                    <th
                      key={c.key}
                      className="px-3 py-2 text-[10px] uppercase tracking-wider font-semibold text-ink-mute whitespace-nowrap"
                    >
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stage.dataTable.rows.map((row, idx) => (
                  <tr
                    key={idx}
                    className={cn(
                      "border-t border-ink-line/60 align-top",
                      idx % 2 === 1 && "bg-brand-50/20",
                    )}
                  >
                    <td className="px-3 py-2 text-[11px] tabular-nums text-ink-mute">{idx + 1}</td>
                    {stage.dataTable.columns.map((c, ci) => (
                      <td
                        key={c.key}
                        className={cn(
                          "px-3 py-2 break-words",
                          ci === 0 ? "font-semibold text-ink whitespace-nowrap" : "text-ink-soft",
                        )}
                      >
                        {row[c.key] ?? "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* KPIs */}
      <Section title="KPIs & benchmarks">
        <div className="grid sm:grid-cols-2 gap-3">
          {stage.kpis.map((k) => (
            <Card key={k.name} className="p-4">
              <div className="text-sm font-semibold text-ink">{k.name}</div>
              <div className="text-xs text-ink-soft mt-1">{k.definition}</div>
              <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand-700 bg-brand-50 border border-brand-100 rounded-full px-2 py-0.5">
                {k.benchmark}
              </div>
              <div className="text-[10px] text-ink-mute mt-2">Source: {k.source}</div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Systems */}
      <Section title="Systems used">
        <div className="flex flex-wrap gap-2">
          {stage.systems.map((t) => (
            <a
              key={t.name}
              href={t.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white border border-ink-line hover:border-brand-300 hover:bg-brand-50 text-sm text-ink-soft hover:text-brand-700 transition"
            >
              {t.name}
              <span className="text-[10px] text-ink-mute">· {t.category}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </Section>

      {/* Insurtech overlay */}
      {overlayOn && stage.insurtech.length > 0 && (
        <Section title={
          <span className="inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            Insurtech overlay
          </span>
        }>
          <div className="grid sm:grid-cols-2 gap-3">
            {stage.insurtech.map((i) => (
              <a
                key={i.name}
                href={i.url}
                target="_blank"
                rel="noreferrer"
                className="group qi-card p-4 flex items-start gap-3 hover:shadow-cardHover hover:-translate-y-0.5 transition"
              >
                <span
                  className="w-9 h-9 rounded-tile flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
                >
                  {i.name[0]}
                </span>
                <div className="min-w-0">
                  <div className="font-semibold text-ink text-sm truncate">{i.name}</div>
                  <div className="text-xs text-ink-soft mt-0.5 leading-snug">{i.role}</div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-ink-mute group-hover:text-brand-700 shrink-0 mt-1" />
              </a>
            ))}
          </div>
        </Section>
      )}

      {/* Linked components */}
      <Section title="Feeds from value-chain components">
        <div className="grid sm:grid-cols-2 gap-3">
          {stage.fromComponentIds.map((id) => {
            const c = componentById(id);
            if (!c) return null;
            return (
              <Link
                key={id}
                href={`/chain?c=${id}`}
                className="qi-card p-4 flex items-start gap-3 hover:shadow-cardHover hover:-translate-y-0.5 transition"
              >
                <IconTile icon={<c.icon />} band={c.band} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-ink">#{c.order} · {c.name}</div>
                  <div className="text-xs text-ink-soft mt-0.5 line-clamp-1">{c.blurb}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-ink-mute shrink-0 mt-1" />
              </Link>
            );
          })}
        </div>
      </Section>
    </Card>
  );
}

function Section({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <div className="text-xs uppercase tracking-wider text-ink-mute font-semibold mb-3">{title}</div>
      {children}
    </section>
  );
}
