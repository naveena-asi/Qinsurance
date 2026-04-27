"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, GitCompareArrows, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Drawer } from "@/components/ui/Drawer";
import { cn } from "@/lib/cn";
import {
  SECTOR_PARENTS,
  SECTORS,
  sectorById,
  sectorsByParent,
  formatReIntensity,
  type SectorParent,
} from "@/lib/content/sectors";
import { SectorDetail, DistributionBar } from "@/components/sectors/SectorDetail";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <SectorsInner />
    </Suspense>
  );
}

function SectorsInner() {
  const params = useSearchParams();
  const router = useRouter();

  const initialTab = (params.get("tab") as SectorParent) || "COMMERCIAL";
  const [tab, setTab] = useState<SectorParent>(
    SECTOR_PARENTS.some((p) => p.key === initialTab) ? initialTab : "COMMERCIAL",
  );
  const [openId, setOpenId] = useState<string | null>(null);
  const [compare, setCompare] = useState<string[]>([]);

  // Sync open drawer via ?s=id
  useEffect(() => {
    const s = params.get("s");
    if (s) setOpenId(s);
  }, [params]);

  // Keep ?tab in the URL
  function setTabAndUrl(next: SectorParent) {
    setTab(next);
    const sp = new URLSearchParams(params.toString());
    sp.set("tab", next);
    sp.delete("s");
    router.replace(`/sectors?${sp.toString()}`, { scroll: false });
  }

  function openSector(id: string) {
    setOpenId(id);
    const sp = new URLSearchParams(params.toString());
    sp.set("s", id);
    router.replace(`/sectors?${sp.toString()}`, { scroll: false });
  }

  function closeDrawer() {
    setOpenId(null);
    const sp = new URLSearchParams(params.toString());
    sp.delete("s");
    router.replace(`/sectors?${sp.toString()}`, { scroll: false });
  }

  function toggleCompare(id: string) {
    setCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  }

  const list = useMemo(() => sectorsByParent(tab), [tab]);
  const selected = openId ? sectorById(openId) : undefined;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">M1 · Sub-sectors</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
            P&amp;C, Life, Health, E&amp;S — every line your competitors are pricing right now.
          </h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            {SECTORS.length} sub-sectors across four parents. Loss ratios, distribution mix, risk
            profile, and the regulators gating each one. Stack three side-by-side and see who's
            actually winning.
          </p>
        </div>
        <Link href={`/sectors/compare?ids=${compare.join(",")}`}>
          <Button
            variant={compare.length ? "primary" : "secondary"}
            disabled={compare.length < 2}
          >
            <GitCompareArrows className="w-4 h-4" />
            Compare {compare.length > 0 && `(${compare.length})`}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 flex-wrap border-b border-brand-100">
        {SECTOR_PARENTS.map((p) => {
          const active = p.key === tab;
          return (
            <button
              key={p.key}
              onClick={() => setTabAndUrl(p.key)}
              className={cn(
                "relative inline-flex flex-col items-start gap-0.5 px-4 pt-3 pb-4 text-sm transition",
                active ? "text-ink" : "text-ink-soft hover:text-brand-700",
              )}
            >
              <span className="font-semibold">{p.label}</span>
              <span className="text-[11px] text-ink-mute">{p.blurb}</span>
              {active && (
                <span
                  className="absolute left-4 right-4 -bottom-px h-[3px] rounded-t-full"
                  style={{ background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {list.map((s) => {
          const inCompare = compare.includes(s.id);
          return (
            <Card key={s.id} className="p-5 relative group">
              <button
                type="button"
                onClick={() => openSector(s.id)}
                className="text-left w-full"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-base font-bold text-ink">{s.name}</div>
                    <p className="text-xs text-ink-soft mt-1 leading-snug">{s.tagline}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-[11px]">
                  <Stat label="Loss ratio" value={`${s.businessModel.lossRatioPct[0]}–${s.businessModel.lossRatioPct[1]}%`} />
                  <Stat label="Combined" value={`${s.businessModel.combinedRatioPct[0]}–${s.businessModel.combinedRatioPct[1]}%`} />
                  <Stat label="Reinsurance" value={formatReIntensity(s.businessModel.reinsuranceIntensity)} />
                  <Stat label="5y CAGR" value={`${s.businessModel.growthCAGRPct.toFixed(1)}%`} />
                </div>

                <div className="mt-3">
                  <DistributionBar mix={s.businessModel.distributionMix} />
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="text-[11px] text-ink-mute">
                    US GWP ≈ <span className="text-ink font-semibold">${s.businessModel.usGwpBillions}B</span>
                  </div>
                  <span className="text-xs text-brand-700 font-semibold inline-flex items-center gap-1">
                    Open details <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); toggleCompare(s.id); }}
                className={cn(
                  "absolute top-3 right-3 inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-[11px] font-semibold transition",
                  inCompare
                    ? "bg-brand-600 text-white"
                    : "bg-white text-ink-soft border border-ink-line hover:border-brand-300 hover:text-brand-700",
                )}
                disabled={!inCompare && compare.length >= 3}
                title={!inCompare && compare.length >= 3 ? "Max 3 selected" : undefined}
              >
                {inCompare ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                {inCompare ? "In compare" : "Compare"}
              </button>
            </Card>
          );
        })}
      </div>

      {/* Drawer */}
      <Drawer open={!!selected} onClose={closeDrawer} ariaLabel="Sub-sector details" width={580}>
        {selected && <SectorDetail sector={selected} />}
      </Drawer>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-ink-mute">{label}</span>
      <span className="text-ink font-semibold">{value}</span>
    </div>
  );
}
