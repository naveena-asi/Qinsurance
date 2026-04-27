"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, Scale, ShieldCheck, Users, TrendingUp } from "lucide-react";
import type { SubSector } from "@/lib/content/sectors";
import { formatReIntensity } from "@/lib/content/sectors";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";

export function SectorDetail({ sector }: { sector: SubSector }) {
  const bm = sector.businessModel;
  return (
    <div className="p-6 md:p-8">
      <div className="flex items-start gap-4">
        <IconTile icon={<ShieldCheck />} band="risk" size="lg" />
        <div className="min-w-0 flex-1 pr-10">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-700 bg-brand-50 border border-brand-100 inline-flex px-2 py-0.5 rounded-full">
            {parentLabel(sector.parent)}
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">{sector.name}</h2>
          <p className="text-ink-soft mt-1.5 leading-relaxed">{sector.tagline}</p>
        </div>
      </div>

      <Section title="Products">
        <div className="flex flex-wrap gap-2">
          {sector.products.map((p) => (
            <span key={p} className="qi-chip">{p}</span>
          ))}
        </div>
      </Section>

      <Section title="Risk characteristics">
        <ul className="space-y-2">
          {sector.riskCharacteristics.map((r) => (
            <li key={r} className="flex items-start gap-2.5 text-sm text-ink">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
              {r}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Business model">
        <div className="grid sm:grid-cols-2 gap-3">
          <Card className="p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-semibold text-ink-mute">
              <Scale className="w-3.5 h-3.5" /> Loss ratio (typical)
            </div>
            <div className="mt-2 text-2xl font-bold text-ink">
              {bm.lossRatioPct[0]}–{bm.lossRatioPct[1]}%
            </div>
            <Meter from={bm.lossRatioPct[0]} to={bm.lossRatioPct[1]} max={120} tone="risk" />
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-semibold text-ink-mute">
              <BarChart3 className="w-3.5 h-3.5" /> Combined ratio
            </div>
            <div className="mt-2 text-2xl font-bold text-ink">
              {bm.combinedRatioPct[0]}–{bm.combinedRatioPct[1]}%
            </div>
            <Meter from={bm.combinedRatioPct[0]} to={bm.combinedRatioPct[1]} max={160} tone="financial" threshold={100} />
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-semibold text-ink-mute">
              <TrendingUp className="w-3.5 h-3.5" /> 5y CAGR · US GWP
            </div>
            <div className="mt-2 text-2xl font-bold text-ink">
              {bm.growthCAGRPct.toFixed(1)}%
            </div>
            <div className="text-xs text-ink-soft">US GWP ≈ ${bm.usGwpBillions.toLocaleString()}B</div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-semibold text-ink-mute">
              <ShieldCheck className="w-3.5 h-3.5" /> Reinsurance intensity
            </div>
            <div className="mt-2 text-2xl font-bold text-ink">{formatReIntensity(bm.reinsuranceIntensity)}</div>
            <div className="text-xs text-ink-soft">Treaty + facultative typical; see the Reinsurance module for mechanics.</div>
          </Card>
        </div>
      </Section>

      <Section title="Distribution mix">
        <DistributionBar mix={bm.distributionMix} />
      </Section>

      <Section title="Regulatory notes">
        <ul className="space-y-2">
          {sector.regulatoryNotes.map((n) => (
            <li key={n} className="flex items-start gap-2.5 text-sm text-ink">
              <Users className="w-3.5 h-3.5 text-brand-600 mt-1 shrink-0" />
              {n}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Compare with other sectors">
        <Link href={`/sectors/compare?ids=${sector.id}`}>
          <Card className="p-4 flex items-center justify-between hover:shadow-cardHover hover:-translate-y-0.5 transition">
            <div>
              <div className="text-xs uppercase tracking-wider text-ink-mute font-semibold">Open compare mode</div>
              <div className="text-ink font-semibold mt-0.5">Side-by-side vs. 1–2 other sub-sectors</div>
            </div>
            <Button variant="secondary" size="md">
              Open <ArrowRight className="w-4 h-4" />
            </Button>
          </Card>
        </Link>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <div className="text-xs uppercase tracking-wider text-ink-mute font-semibold mb-3">{title}</div>
      {children}
    </section>
  );
}

function parentLabel(p: SubSector["parent"]) {
  return ({ COMMERCIAL: "Commercial P&C", PERSONAL: "Personal P&C", LH: "Life & Health", SPECIALTY: "Specialty" } as const)[p];
}

function Meter({ from, to, max, tone, threshold }: { from: number; to: number; max: number; tone: "risk" | "financial"; threshold?: number }) {
  const leftPct = (from / max) * 100;
  const widthPct = Math.max(2, ((to - from) / max) * 100);
  const thresholdPct = threshold ? (threshold / max) * 100 : null;
  const bar = tone === "risk"
    ? "linear-gradient(90deg,#10B981,#9c4dcc)"
    : "linear-gradient(90deg,#6a1b9a,#9c4dcc)";
  return (
    <div className="mt-2 relative h-2 w-full rounded-full bg-ink-line/60 overflow-hidden">
      <div
        className="absolute top-0 bottom-0 rounded-full"
        style={{ left: `${leftPct}%`, width: `${widthPct}%`, background: bar }}
      />
      {thresholdPct !== null && (
        <div
          className="absolute top-0 bottom-0 w-px bg-red-400"
          style={{ left: `${thresholdPct}%` }}
          title="Break-even (100%)"
        />
      )}
    </div>
  );
}

export function DistributionBar({ mix }: { mix: { agent: number; broker: number; direct: number; embedded: number } }) {
  const segs = [
    { label: "Agent",    pct: mix.agent,    color: "#6a1b9a" },
    { label: "Broker",   pct: mix.broker,   color: "#9c4dcc" },
    { label: "Direct",   pct: mix.direct,   color: "#9c4dcc" },
    { label: "Embedded", pct: mix.embedded, color: "#F59E0B" },
  ];
  return (
    <div>
      <div className="flex h-4 rounded-full overflow-hidden bg-ink-line/40">
        {segs.map((s) => (
          <div key={s.label} style={{ width: `${s.pct}%`, background: s.color }} title={`${s.label} ${s.pct}%`} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {segs.map((s) => (
          <div key={s.label} className="flex items-center gap-2 text-xs">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
            <span className="text-ink-soft">{s.label}</span>
            <span className="ml-auto font-semibold text-ink">{s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
