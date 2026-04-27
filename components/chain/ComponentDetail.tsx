"use client";

import Link from "next/link";
import { ExternalLink, ArrowRight, Sparkles, PlayCircle } from "lucide-react";
import { IconTile } from "@/components/ui/IconTile";
import { BandBadge } from "@/components/ui/BandBadge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { AnnotateButton } from "@/components/workspace/AnnotateButton";
import { featuresForComponent } from "@/lib/component-features";
import type { ValueChainComponent } from "@/lib/content/components";

export function ComponentDetail({
  component,
  overlayOn,
  onClose,
}: {
  component: ValueChainComponent;
  overlayOn: boolean;
  onClose?: () => void;
}) {
  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="flex items-start gap-4">
        <IconTile icon={<component.icon />} band={component.band} size="lg" />
        <div className="min-w-0 flex-1 pr-10">
          <div className="flex items-center gap-2 mb-1.5">
            <BandBadge band={component.band} />
            <span className="text-xs text-ink-mute">Component #{component.order} of 11</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-ink">{component.name}</h2>
          <p className="text-ink-soft mt-1.5 leading-relaxed">{component.description}</p>
        </div>
      </div>

      {/* Operational features for this component */}
      <FeaturesBlock componentId={component.id} />

      {/* Annotate */}
      <div className="mt-3">
        <AnnotateButton target={{ type: "component", id: component.id }} />
      </div>

      {/* Activities */}
      <Section title="Key activities">
        <ul className="space-y-2">
          {component.activities.map((a) => (
            <li key={a} className="flex items-start gap-2.5 text-sm text-ink">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
              {a}
            </li>
          ))}
        </ul>
      </Section>

      {/* KPIs */}
      <Section title="KPIs & benchmarks">
        <div className="grid sm:grid-cols-2 gap-3">
          {component.kpis.map((k) => (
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

      {/* Tools */}
      <Section title="Tools used in practice">
        <div className="flex flex-wrap gap-2">
          {component.tools.map((t) => (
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
      {overlayOn && component.insurtech.length > 0 && (
        <Section title={
          <span className="inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-600" />
            Insurtech overlay
          </span>
        }>
          <div className="grid sm:grid-cols-2 gap-3">
            {component.insurtech.map((i) => (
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

      {/* Data flow deep-link */}
      <Section title="Data flow link">
        <Link
          href={`/flow?stage=${component.mapsToStageId}`}
          className="qi-card p-4 flex items-center justify-between hover:shadow-cardHover hover:-translate-y-0.5 transition"
        >
          <div>
            <div className="text-xs uppercase tracking-wider text-ink-mute font-semibold">Maps to lifecycle stage</div>
            <div className="text-ink font-semibold capitalize mt-0.5">{component.mapsToStageId.replace("-", " ")}</div>
          </div>
          <Button variant="secondary" size="md" onClick={onClose}>
            See data flow <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </Section>
    </div>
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

function FeaturesBlock({ componentId }: { componentId: string }) {
  const features = featuresForComponent(componentId);
  if (features.length === 0) return null;
  return (
    <Section title={
      <span className="inline-flex items-center gap-2">
        <PlayCircle className="w-4 h-4 text-brand-600" />
        Run this component
      </span>
    }>
      <div className="grid sm:grid-cols-2 gap-3">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <Link
              key={f.href + f.title}
              href={f.href}
              className="group qi-card p-4 flex items-start gap-3 hover:shadow-cardHover hover:-translate-y-0.5 transition"
            >
              <span
                className="w-10 h-10 rounded-tile text-white flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
              >
                <Icon className="w-4 h-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-ink">{f.title}</div>
                <div className="text-xs text-ink-soft mt-0.5 leading-snug">{f.blurb}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-ink-mute shrink-0 mt-1 group-hover:translate-x-0.5 transition" />
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
