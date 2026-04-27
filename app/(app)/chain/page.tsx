"use client";

import { Suspense, useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Filter, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { BandBadge } from "@/components/ui/BandBadge";
import { Drawer } from "@/components/ui/Drawer";
import { COMPONENTS, componentById } from "@/lib/content/components";
import type { BandKey } from "@/lib/tokens";
import { cn } from "@/lib/cn";
import { ComponentDetail } from "@/components/chain/ComponentDetail";
import { DemoFlow } from "@/components/chain/DemoFlow";
import { ExportShareButtons } from "@/components/export/ExportShareButtons";

const BANDS: { key: BandKey | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "presale", label: "Pre-sale" },
  { key: "risk", label: "Risk & Policy" },
  { key: "financial", label: "Financial" },
  { key: "service", label: "Service" },
  { key: "strategy", label: "Strategy" },
];

export default function ChainPage() {
  return (
    <Suspense fallback={null}>
      <ChainInner />
    </Suspense>
  );
}

function ChainInner() {
  const params = useSearchParams();
  const router = useRouter();
  const [filter, setFilter] = useState<BandKey | "all">("all");
  const [overlay, setOverlay] = useState(params.get("overlay") === "on");
  const [openId, setOpenId] = useState<string | null>(null);
  const [showDemo, setShowDemo] = useState(params.get("demo") === "open");

  // Sync deep-link for drawer via ?c=id
  useEffect(() => {
    const qId = params.get("c");
    if (qId) setOpenId(qId);
  }, [params]);

  function openComponent(id: string) {
    setOpenId(id);
    const sp = new URLSearchParams(params.toString());
    sp.set("c", id);
    router.replace(`/chain?${sp.toString()}`, { scroll: false });
  }

  function closeDrawer() {
    setOpenId(null);
    const sp = new URLSearchParams(params.toString());
    sp.delete("c");
    const q = sp.toString();
    router.replace(q ? `/chain?${q}` : "/chain", { scroll: false });
  }

  const filtered = useMemo(() => {
    if (filter === "all") return COMPONENTS;
    return COMPONENTS.filter((c) => c.band === filter);
  }, [filter]);

  const selected = openId ? componentById(openId) : undefined;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">M1 · Value chain</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
            Marketing to Performance Mgmt — the 11 components every carrier runs on.
          </h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Most teams know three of them well. The other eight are where margin leaks
            and partner contracts go unread. Click any component for activities, KPIs,
            tools, and — with the insurtech overlay on — every company building there.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant={overlay ? "primary" : "secondary"}
            onClick={() => setOverlay((o) => !o)}
          >
            <Sparkles className="w-4 h-4" />
            Insurtech overlay {overlay ? "ON" : "OFF"}
          </Button>
          <Button
            variant={showDemo ? "primary" : "secondary"}
            onClick={() => setShowDemo((d) => !d)}
          >
            {showDemo ? "Hide demo flow" : "Play demo flow"}
            <ArrowRight className="w-4 h-4" />
          </Button>
          <ExportShareButtons
            targetId="qi-chain-capture"
            viewLabel={`qinsurance-chain${openId ? `-${openId}` : ""}`}
            appPath={`/chain${openId ? `?c=${openId}` : ""}${overlay ? (openId ? "&" : "?") + "overlay=on" : ""}`}
            embedPath={`/embed/chain${openId ? `?c=${openId}` : ""}${overlay ? (openId ? "&" : "?") + "overlay=on" : ""}`}
            title="Value chain — 11 components"
            description="The KPMG 11-component value chain with activities, KPIs, tools, and insurtech overlay."
          />
        </div>
      </div>

      {/* Capture region starts here */}
      <div id="qi-chain-capture" className="space-y-8">

      {/* Demo flow */}
      {showDemo && <DemoFlow autoStart />}

      {/* Band filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 text-xs text-ink-mute">
          <Filter className="w-3.5 h-3.5" /> Filter
        </span>
        {BANDS.map((b) => {
          const active = filter === b.key;
          return (
            <button
              key={b.key}
              onClick={() => setFilter(b.key)}
              className={cn(
                "h-8 px-3 rounded-full text-xs font-semibold transition border",
                active
                  ? "bg-brand-600 text-white border-brand-600 shadow-[0_6px_14px_rgba(106,27,154,0.28)]"
                  : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {b.label}
            </button>
          );
        })}
        <div className="ml-auto hidden md:flex items-center gap-1.5">
          <BandBadge band="presale" />
          <BandBadge band="risk" />
          <BandBadge band="financial" />
          <BandBadge band="service" />
          <BandBadge band="strategy" />
        </div>
      </div>

      {/* Component grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map((c) => (
          <Card
            key={c.id}
            interactive
            onClick={() => openComponent(c.id)}
            className="p-4 relative group"
          >
            <div className="flex items-center gap-2.5">
              <IconTile icon={<c.icon />} band={c.band} />
              <div className="ml-auto flex items-center gap-1.5">
                <span className="text-[10px] font-semibold text-ink-mute">#{c.order}</span>
              </div>
            </div>

            <div className="mt-3 text-sm font-semibold text-ink leading-tight">{c.name}</div>
            <div className="mt-1 text-xs text-ink-soft leading-snug">{c.blurb}</div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <BandBadge band={c.band} />
              {overlay && c.insurtech.length > 0 && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-brand-700">
                  <Sparkles className="w-3 h-3" />
                  {c.insurtech.length} pin{c.insurtech.length === 1 ? "" : "s"}
                </span>
              )}
            </div>

            {/* Insurtech pins peek */}
            {overlay && c.insurtech.length > 0 && (
              <div className="mt-3 pt-3 border-t border-brand-100 flex items-center -space-x-2">
                {c.insurtech.slice(0, 4).map((i) => (
                  <span
                    key={i.name}
                    title={`${i.name} · ${i.role}`}
                    className="w-7 h-7 rounded-full text-white text-[11px] font-bold flex items-center justify-center border-2 border-white shadow-sm"
                    style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
                  >
                    {i.name[0]}
                  </span>
                ))}
                {c.insurtech.length > 4 && (
                  <span className="w-7 h-7 rounded-full bg-brand-50 text-brand-700 text-[10px] font-bold flex items-center justify-center border-2 border-white">
                    +{c.insurtech.length - 4}
                  </span>
                )}
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Next module teaser */}
      <div className="pt-6">
        <Card className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-ink">Tip: Share or embed this view</div>
            <p className="text-xs text-ink-soft mt-1">
              Use the Share button to copy the public link or paste an iframe snippet into Notion / your deck.
            </p>
          </div>
          <Link href="/dashboard">
            <Button variant="secondary">Back to dashboard</Button>
          </Link>
        </Card>
      </div>

      </div>
      {/* Capture region ends */}

      {/* Drawer */}
      <Drawer open={!!selected} onClose={closeDrawer} ariaLabel="Component details">
        {selected && <ComponentDetail component={selected} overlayOn={overlay} onClose={closeDrawer} />}
      </Drawer>
    </div>
  );
}
