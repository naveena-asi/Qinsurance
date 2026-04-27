"use client";

import { Suspense, useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Plus, X, Minus, BadgeInfo } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  SECTORS,
  SECTOR_PARENTS,
  sectorById,
  formatReIntensity,
  type SectorParent,
  type SubSector,
} from "@/lib/content/sectors";
import { DistributionBar } from "@/components/sectors/SectorDetail";
import { cn } from "@/lib/cn";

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

  const initial = (params.get("ids") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((id) => !!sectorById(id));

  const [ids, setIds] = useState<string[]>(initial);
  const [pickerTab, setPickerTab] = useState<SectorParent>("COMMERCIAL");
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    const sp = new URLSearchParams(params.toString());
    if (ids.length) sp.set("ids", ids.join(","));
    else sp.delete("ids");
    router.replace(`/sectors/compare${sp.toString() ? `?${sp.toString()}` : ""}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join(",")]);

  const sectors = useMemo(
    () => ids.map((id) => sectorById(id)).filter((s): s is SubSector => !!s),
    [ids],
  );

  function add(id: string) {
    if (ids.includes(id) || ids.length >= 3) return;
    setIds([...ids, id]);
  }

  function remove(id: string) {
    setIds(ids.filter((x) => x !== id));
  }

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/sectors" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
          <ArrowLeft className="w-4 h-4" /> Back to sectors
        </Link>
        <div className="text-xs text-ink-mute">Select 2–3 sub-sectors</div>
      </div>

      <div>
        <div className="qi-chip mb-3">M1 · Compare</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
          Side-by-side sub-sector comparison
        </h1>
        <p className="text-ink-soft mt-1.5">
          Loss ratio, combined ratio, distribution mix, reinsurance intensity, growth — all at a glance.
        </p>
      </div>

      {/* Selected pills */}
      <div className="flex items-center gap-2 flex-wrap">
        {sectors.map((s) => (
          <span
            key={s.id}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-semibold text-white"
            style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
          >
            {s.name}
            <button onClick={() => remove(s.id)} aria-label={`Remove ${s.name}`} className="hover:text-pink-200 transition">
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
        {sectors.length < 3 && (
          <button
            onClick={() => setPickerOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-semibold text-brand-700 bg-white border border-brand-300 hover:bg-brand-50 transition"
          >
            <Plus className="w-3 h-3" />
            Add sub-sector
          </button>
        )}
      </div>

      {/* Picker */}
      {pickerOpen && sectors.length < 3 && (
        <Card className="p-4">
          <div className="flex items-center gap-2 flex-wrap mb-3">
            {SECTOR_PARENTS.map((p) => (
              <button
                key={p.key}
                onClick={() => setPickerTab(p.key)}
                className={cn(
                  "h-7 px-3 rounded-full text-[11px] font-semibold transition border",
                  pickerTab === p.key
                    ? "bg-brand-600 text-white border-brand-600"
                    : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {SECTORS.filter((s) => s.parent === pickerTab).map((s) => {
              const already = ids.includes(s.id);
              return (
                <button
                  key={s.id}
                  disabled={already}
                  onClick={() => { add(s.id); setPickerOpen(false); }}
                  className={cn(
                    "text-left p-3 rounded-card border transition",
                    already
                      ? "bg-brand-50 border-brand-300 text-ink-soft cursor-not-allowed"
                      : "bg-white border-ink-line hover:border-brand-300 hover:bg-brand-50/60",
                  )}
                >
                  <div className="text-sm font-semibold text-ink">{s.name}</div>
                  <div className="text-xs text-ink-mute mt-0.5 line-clamp-1">{s.tagline}</div>
                </button>
              );
            })}
          </div>
        </Card>
      )}

      {/* Empty state */}
      {sectors.length === 0 && (
        <Card className="p-10 text-center">
          <div className="w-14 h-14 mx-auto rounded-tile bg-brand-50 text-brand-700 flex items-center justify-center">
            <Minus className="w-5 h-5" />
          </div>
          <div className="mt-3 font-semibold text-ink">Nothing to compare yet</div>
          <p className="text-sm text-ink-soft mt-1">Add 2–3 sub-sectors to see the side-by-side grid.</p>
          <div className="mt-5">
            <button onClick={() => setPickerOpen(true)} className="qi-btn-primary">
              <Plus className="w-4 h-4" /> Add your first sub-sector
            </button>
          </div>
        </Card>
      )}

      {/* Comparison grid */}
      {sectors.length >= 1 && (
        <Card className="overflow-hidden">
          <div className={cn(
            "grid",
            sectors.length === 1 && "grid-cols-[180px_1fr]",
            sectors.length === 2 && "grid-cols-[180px_1fr_1fr]",
            sectors.length === 3 && "grid-cols-[180px_1fr_1fr_1fr]",
          )}>
            <HeaderCell label="" sticky />
            {sectors.map((s) => (
              <HeaderCell
                key={s.id}
                label={s.name}
                sub={parentLabel(s.parent)}
                onRemove={() => remove(s.id)}
              />
            ))}

            <Row label="Tagline" rowSpan={sectors.length}>
              {sectors.map((s) => (
                <div key={s.id} className="text-sm text-ink-soft leading-snug">{s.tagline}</div>
              ))}
            </Row>

            <Row label="US GWP">
              {sectors.map((s) => (
                <BigValue key={s.id} value={`$${s.businessModel.usGwpBillions}B`} />
              ))}
            </Row>

            <Row label="5y CAGR">
              {sectors.map((s) => (
                <BigValue key={s.id} value={`${s.businessModel.growthCAGRPct.toFixed(1)}%`} tone="brand" />
              ))}
            </Row>

            <Row label="Loss ratio">
              {sectors.map((s) => (
                <RangeCell
                  key={s.id}
                  from={s.businessModel.lossRatioPct[0]}
                  to={s.businessModel.lossRatioPct[1]}
                  max={120}
                  tone="risk"
                />
              ))}
            </Row>

            <Row label="Combined ratio">
              {sectors.map((s) => (
                <RangeCell
                  key={s.id}
                  from={s.businessModel.combinedRatioPct[0]}
                  to={s.businessModel.combinedRatioPct[1]}
                  max={160}
                  threshold={100}
                  tone="financial"
                />
              ))}
            </Row>

            <Row label="Distribution">
              {sectors.map((s) => (
                <div key={s.id}>
                  <DistributionBar mix={s.businessModel.distributionMix} />
                </div>
              ))}
            </Row>

            <Row label="Reinsurance intensity">
              {sectors.map((s) => (
                <span
                  key={s.id}
                  className="inline-flex items-center h-7 px-2.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-100"
                >
                  {formatReIntensity(s.businessModel.reinsuranceIntensity)}
                </span>
              ))}
            </Row>

            <Row label="Core products">
              {sectors.map((s) => (
                <div key={s.id} className="flex flex-wrap gap-1.5">
                  {s.products.map((p) => (
                    <span key={p} className="qi-chip !h-6 !px-2 !text-[10px]">{p}</span>
                  ))}
                </div>
              ))}
            </Row>

            <Row label="Risk characteristics">
              {sectors.map((s) => (
                <ul key={s.id} className="space-y-1.5">
                  {s.riskCharacteristics.map((r) => (
                    <li key={r} className="text-xs text-ink flex items-start gap-1.5">
                      <span className="mt-1 w-1 h-1 rounded-full bg-brand-500 shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              ))}
            </Row>

            <Row label="Regulatory notes">
              {sectors.map((s) => (
                <ul key={s.id} className="space-y-1.5">
                  {s.regulatoryNotes.map((n) => (
                    <li key={n} className="text-xs text-ink flex items-start gap-1.5">
                      <BadgeInfo className="w-3 h-3 text-brand-600 shrink-0 mt-0.5" />
                      {n}
                    </li>
                  ))}
                </ul>
              ))}
            </Row>
          </div>
        </Card>
      )}

      <div className="pt-2">
        <Link href="/sectors">
          <Button variant="secondary">Back to Sub-sectors</Button>
        </Link>
      </div>
    </div>
  );
}

function HeaderCell({ label, sub, onRemove, sticky }: { label: string; sub?: string; onRemove?: () => void; sticky?: boolean }) {
  return (
    <div className={cn(
      "p-4 border-b border-brand-100",
      sticky ? "bg-white sticky left-0" : "bg-brand-50/40",
    )}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-sm font-bold text-ink">{label}</div>
          {sub && <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>}
        </div>
        {onRemove && (
          <button onClick={onRemove} className="text-ink-mute hover:text-red-600 transition" aria-label={`Remove ${label}`}>
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

function Row({ label, children, rowSpan }: { label: string; children: React.ReactNode; rowSpan?: number }) {
  const cells = Array.isArray(children) ? children : [children];
  return (
    <>
      <div className="p-4 border-b border-brand-100 bg-white sticky left-0 text-[11px] uppercase tracking-wider font-semibold text-ink-mute">
        {label}
      </div>
      {cells.map((c, i) => (
        <div key={i} className="p-4 border-b border-brand-100">{c}</div>
      ))}
    </>
  );
}

function BigValue({ value, tone }: { value: string; tone?: "brand" }) {
  return (
    <div className={cn(
      "text-xl md:text-2xl font-bold leading-none",
      tone === "brand" ? "text-brand-700" : "text-ink",
    )}>
      {value}
    </div>
  );
}

function RangeCell({ from, to, max, threshold, tone }: { from: number; to: number; max: number; threshold?: number; tone: "risk" | "financial" }) {
  const leftPct = (from / max) * 100;
  const widthPct = Math.max(2, ((to - from) / max) * 100);
  const thresholdPct = threshold ? (threshold / max) * 100 : null;
  const bar = tone === "risk"
    ? "linear-gradient(90deg,#10B981,#9c4dcc)"
    : "linear-gradient(90deg,#6a1b9a,#9c4dcc)";
  return (
    <div>
      <div className="text-xl font-bold text-ink">{from}–{to}%</div>
      <div className="mt-2 relative h-2 w-full rounded-full bg-ink-line/60 overflow-hidden">
        <div className="absolute top-0 bottom-0 rounded-full" style={{ left: `${leftPct}%`, width: `${widthPct}%`, background: bar }} />
        {thresholdPct !== null && (
          <div className="absolute top-0 bottom-0 w-px bg-red-400" style={{ left: `${thresholdPct}%` }} title="Break-even (100%)" />
        )}
      </div>
      {threshold && (
        <div className="mt-1 text-[10px] text-ink-mute flex items-center gap-1">
          <span className="w-px h-2 bg-red-400 inline-block" />
          Break-even {threshold}%
        </div>
      )}
    </div>
  );
}

function parentLabel(p: SubSector["parent"]) {
  return ({ COMMERCIAL: "Commercial P&C", PERSONAL: "Personal P&C", LH: "Life & Health", SPECIALTY: "Specialty" } as const)[p];
}
