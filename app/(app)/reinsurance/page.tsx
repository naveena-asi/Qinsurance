"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, XCircle, Sparkles, Scale, Target, Workflow } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import { TREATIES, OTHER_FORMS, type TreatyKind } from "@/lib/content/reinsurance";
import { TreatyDiagram } from "@/components/reinsurance/TreatyDiagram";
import { CessionSimulator } from "@/components/reinsurance/CessionSimulator";
import { ExportShareButtons } from "@/components/export/ExportShareButtons";

type TabId = "treaty" | "facultative" | "flow" | "simulator";

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "treaty",      label: "Treaty",       icon: Scale },
  { id: "facultative", label: "Facultative",  icon: Target },
  { id: "flow",        label: "Flow",         icon: Workflow },
  { id: "simulator",   label: "Simulator",    icon: Sparkles },
];

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const router = useRouter();
  const params = useSearchParams();

  const initialTab = (params.get("tab") as TabId) || "treaty";
  const [tab, setTab] = useState<TabId>(TABS.some((t) => t.id === initialTab) ? initialTab : "treaty");
  const initialTreaty = (params.get("t") as TreatyKind) || "QS";
  const [treaty, setTreaty] = useState<TreatyKind>(
    TREATIES.some((t) => t.id === initialTreaty) ? initialTreaty : "QS",
  );

  useEffect(() => {
    const sp = new URLSearchParams(params.toString());
    sp.set("tab", tab);
    if (tab === "treaty") sp.set("t", treaty); else sp.delete("t");
    router.replace(`/reinsurance?${sp.toString()}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, treaty]);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">M3 · Reinsurance</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
            How much risk is your carrier actually keeping? Most exec teams can't answer fast.
          </h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Treaty, facultative, and flow placements broken down. Drag the cession % in the
            simulator and watch surplus relief, combined ratio, and PML move in real time —
            no spreadsheet, no actuary on the call.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Link href="/reinsurance?tab=simulator">
            <Button>
              Simulator <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <ExportShareButtons
            targetId="qi-reinsurance-capture"
            viewLabel={`qinsurance-reinsurance-${tab}${tab === "treaty" ? `-${treaty.toLowerCase()}` : ""}`}
            appPath={`/reinsurance?tab=${tab}${tab === "treaty" ? `&t=${treaty}` : ""}`}
            embedPath={`/embed/reinsurance?tab=${tab}${tab === "treaty" ? `&t=${treaty}` : ""}`}
            title="Reinsurance module"
            description="Treaty / facultative / flow explainer and the live ceded-% simulator with balance-sheet impact."
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 flex-wrap border-b border-brand-100">
        {TABS.map((t) => {
          const active = t.id === tab;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "relative inline-flex items-center gap-2 px-4 h-11 text-sm transition",
                active ? "text-ink font-semibold" : "text-ink-soft hover:text-brand-700",
              )}
            >
              <Icon className="w-4 h-4" />
              {t.label}
              {active && (
                <span
                  className="absolute left-3 right-3 -bottom-px h-[3px] rounded-t-full"
                  style={{ background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Body — captured region */}
      <div id="qi-reinsurance-capture">
        {tab === "treaty" && <TreatyTab treaty={treaty} setTreaty={setTreaty} />}
        {tab === "facultative" && <OtherFormTab id="facultative" />}
        {tab === "flow" && <OtherFormTab id="flow" />}
        {tab === "simulator" && <CessionSimulator />}
      </div>
    </div>
  );
}

function TreatyTab({ treaty, setTreaty }: { treaty: TreatyKind; setTreaty: (k: TreatyKind) => void }) {
  const t = TREATIES.find((x) => x.id === treaty)!;

  return (
    <div className="space-y-6">
      {/* Sub-tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {TREATIES.map((x) => {
          const active = x.id === treaty;
          return (
            <button
              key={x.id}
              onClick={() => setTreaty(x.id)}
              className={cn(
                "h-9 px-4 rounded-full text-xs font-semibold transition border",
                active
                  ? "bg-brand-600 text-white border-brand-600 shadow-[0_6px_14px_rgba(106,27,154,0.28)]"
                  : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {x.name}
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-4">
        <Card className="p-6">
          <div className="flex items-start gap-3">
            <IconTile icon={<Scale />} band="strategy" size="lg" />
            <div>
              <h2 className="text-xl font-bold text-ink">{t.name}</h2>
              <p className="text-sm text-ink-soft">{t.subtitle}</p>
            </div>
          </div>
          <p className="text-sm text-ink-soft mt-4 leading-relaxed">{t.description}</p>

          <Section title="How it works">
            <ul className="space-y-2">
              {t.mechanics.map((m) => (
                <li key={m} className="flex items-start gap-2 text-sm text-ink">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                  {m}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="When to use it">
            <ul className="space-y-2">
              {t.whenToUse.map((w) => (
                <li key={w} className="flex items-start gap-2 text-sm text-ink">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  {w}
                </li>
              ))}
            </ul>
          </Section>
        </Card>

        <div className="space-y-4">
          <Card className="p-4">
            <div className="text-xs uppercase tracking-wider font-semibold text-ink-mute mb-3">Visual mechanics</div>
            <TreatyDiagram kind={t.id} />
          </Card>

          <Card className="p-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <div className="text-xs uppercase tracking-wider font-semibold text-emerald-700 mb-2 inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Pros
                </div>
                <ul className="space-y-1.5">
                  {t.pros.map((p) => <li key={p} className="text-xs text-ink leading-snug">{p}</li>)}
                </ul>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider font-semibold text-rose-700 mb-2 inline-flex items-center gap-1.5">
                  <XCircle className="w-3.5 h-3.5" /> Cons
                </div>
                <ul className="space-y-1.5">
                  {t.cons.map((c) => <li key={c} className="text-xs text-ink leading-snug">{c}</li>)}
                </ul>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-brand-100 text-[11px] text-ink-mute">
              <span className="font-semibold text-ink">Typical buyer:</span> {t.typicalBuyer}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function OtherFormTab({ id }: { id: "facultative" | "flow" }) {
  const f = OTHER_FORMS.find((x) => x.id === id)!;
  return (
    <div className="grid lg:grid-cols-[1.1fr_1fr] gap-4">
      <Card className={cn("p-6", f.highlight && "ring-2 ring-brand-300/60")}>
        <div className="flex items-start gap-3">
          <IconTile icon={id === "facultative" ? <Target /> : <Workflow />} band={f.highlight ? "strategy" : "presale"} size="lg" />
          <div>
            <h2 className="text-xl font-bold text-ink">{f.name}</h2>
            <p className="text-sm text-ink-soft">{f.subtitle}</p>
          </div>
          {f.highlight && (
            <span className="qi-chip ml-auto">
              <Sparkles className="w-3 h-3" /> Highlighted
            </span>
          )}
        </div>
        <p className="text-sm text-ink-soft mt-4 leading-relaxed">{f.description}</p>
        <Section title="What to remember">
          <ul className="space-y-2">
            {f.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-ink">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        </Section>
        <div className="mt-4 pt-3 border-t border-brand-100 text-[11px] text-ink-mute">
          <span className="font-semibold text-ink">Typical buyer:</span> {f.typicalBuyer}
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-xs uppercase tracking-wider font-semibold text-ink-mute mb-3">Try it</div>
        <p className="text-sm text-ink-soft">
          {id === "flow"
            ? "Use the simulator preset 'Specialty MGA (with fronting)' — 90% cede, 34% ceding commission. See how the fronting carrier keeps a small share of premium plus fees while the reinsurer carries the risk."
            : "Facultative isn't modeled directly — it's one risk at a time. Use the simulator on the cedent's overall book and read this tab for when to place fac instead of trusting the treaty."}
        </p>
        <div className="mt-4">
          <Link href="/reinsurance?tab=simulator">
            <Button><Sparkles className="w-4 h-4" /> Open simulator</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5">
      <div className="text-xs uppercase tracking-wider text-ink-mute font-semibold mb-2">{title}</div>
      {children}
    </section>
  );
}
