"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { IconTile } from "@/components/ui/IconTile";
import { BandBadge } from "@/components/ui/BandBadge";
import { COMPONENTS } from "@/lib/content/components";
import { STAGES } from "@/lib/content/stages";
import { TREATIES } from "@/lib/content/reinsurance";
import { personaById, type PersonaId } from "@/lib/personas";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const params = useSearchParams();
  const personaId = params.get("p") as PersonaId | null;
  const personaName = personaById(personaId ?? undefined)?.title ?? "Insurance Professional";
  const company = params.get("co") ?? "Pinnacle P&C";
  const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div
      id="qi-print-root"
      className="mx-auto"
      style={{ width: 960, background: "#ffffff", padding: 40, color: "#0F172A" }}
    >
      {/* Cover */}
      <section className="relative overflow-hidden rounded-3xl p-10"
        style={{ background: "linear-gradient(135deg,#F5F3FF 0%,#FDF4FF 60%,#FCE7F3 100%)" }}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <div className="text-xs text-ink-mute">Qinsurance Atlas · v0.1</div>
        </div>

        <div className="mt-10">
          <div className="inline-flex items-center gap-2 h-7 px-3 rounded-full bg-white border border-brand-200 text-[11px] font-semibold text-brand-700">
            Persona report
          </div>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink">
            The US insurance industry —
            <br />
            a visual operating picture
          </h1>
          <p className="mt-3 text-ink-soft max-w-2xl">
            Prepared for <span className="font-semibold text-ink">{personaName}</span> at{" "}
            <span className="font-semibold text-ink">{company}</span>. Covers the 11-component value chain,
            the 8-stage policy lifecycle, and the reinsurance layer beneath it.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            <CoverStat k="11" v="Value-chain components" />
            <CoverStat k="8" v="Lifecycle stages" />
            <CoverStat k="22" v="Sub-sectors" />
          </div>
          <div className="mt-10 text-xs text-ink-mute">Generated {today}</div>
        </div>
      </section>

      {/* Value chain */}
      <section className="mt-12">
        <SectionHead eyebrow="Section 1" title="Value chain — 11 components" />
        <div className="grid grid-cols-4 gap-3 mt-4">
          {COMPONENTS.map((c) => (
            <div key={c.id} className="rounded-2xl border border-brand-100 p-4 bg-white">
              <div className="flex items-center gap-2.5">
                <IconTile icon={<c.icon />} band={c.band} size="sm" />
                <span className="text-[10px] font-semibold text-ink-mute">#{c.order}</span>
              </div>
              <div className="mt-2 text-sm font-semibold text-ink leading-tight">{c.name}</div>
              <div className="mt-1 text-xs text-ink-soft leading-snug">{c.blurb}</div>
              <div className="mt-3"><BandBadge band={c.band} /></div>
            </div>
          ))}
        </div>
      </section>

      {/* Lifecycle */}
      <section className="mt-12">
        <SectionHead eyebrow="Section 2" title="Policy lifecycle — 8 stages" />
        <div className="grid grid-cols-4 gap-3 mt-4">
          {STAGES.map((s) => (
            <div key={s.id} className="rounded-2xl border border-brand-100 p-4 bg-white">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full text-white text-sm font-bold flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg,#8633B8,#581585)" }}>
                  {s.order}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink">{s.name}</div>
                  <div className="text-[11px] text-ink-mute">{s.blurb}</div>
                </div>
              </div>
              <div className="mt-3 text-xs text-ink-soft leading-snug line-clamp-3">
                {s.narration}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reinsurance */}
      <section className="mt-12">
        <SectionHead eyebrow="Section 3" title="Reinsurance — capital management layer" />
        <div className="grid grid-cols-3 gap-3 mt-4">
          {TREATIES.map((t) => (
            <div key={t.id} className="rounded-2xl border border-brand-100 p-4 bg-white">
              <div className="text-sm font-bold text-ink">{t.name}</div>
              <div className="text-xs text-ink-soft mt-1">{t.subtitle}</div>
              <div className="mt-3 text-xs text-ink leading-snug">{t.description}</div>
              <div className="mt-3 text-[10px] text-ink-mute"><b className="text-ink">Typical buyer:</b> {t.typicalBuyer}</div>
            </div>
          ))}
        </div>
      </section>

      {/* KPI appendix */}
      <section className="mt-12">
        <SectionHead eyebrow="Appendix" title="Lifecycle KPI benchmarks" />
        <div className="mt-4 rounded-2xl border border-brand-100 overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)", color: "#ffffff" }}>
                <th className="text-left px-3 py-2">Stage</th>
                <th className="text-left px-3 py-2">KPI</th>
                <th className="text-left px-3 py-2">Benchmark</th>
                <th className="text-left px-3 py-2">Source</th>
              </tr>
            </thead>
            <tbody>
              {STAGES.flatMap((s) =>
                s.kpis.slice(0, 2).map((k) => (
                  <tr key={`${s.id}-${k.name}`} className="border-b border-brand-100 last:border-b-0">
                    <td className="px-3 py-2 text-ink font-semibold">{s.name}</td>
                    <td className="px-3 py-2">{k.name}</td>
                    <td className="px-3 py-2 text-brand-800 font-semibold">{k.benchmark}</td>
                    <td className="px-3 py-2 text-ink-mute">{k.source}</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer */}
      <div className="mt-12 pt-6 border-t border-brand-100 flex items-center justify-between text-[11px] text-ink-mute">
        <div>Qinsurance Atlas · qinsurance.co</div>
        <div>Prepared {today} for {company}</div>
      </div>
    </div>
  );
}

function CoverStat({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl bg-white/70 border border-brand-200 p-4">
      <div className="text-3xl font-bold text-ink">{k}</div>
      <div className="text-[11px] uppercase tracking-wider text-ink-mute mt-1">{v}</div>
    </div>
  );
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider font-semibold text-brand-700">{eyebrow}</div>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink">{title}</h2>
    </div>
  );
}
