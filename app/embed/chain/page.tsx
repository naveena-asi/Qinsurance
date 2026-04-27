"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { BandBadge } from "@/components/ui/BandBadge";
import { COMPONENTS, componentById } from "@/lib/content/components";
import { ComponentDetail } from "@/components/chain/ComponentDetail";
import { EmbedShell } from "@/components/embed/EmbedShell";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const params = useSearchParams();
  const cId = params.get("c");
  const overlay = params.get("overlay") === "on";
  const selected = cId ? componentById(cId) : undefined;

  return (
    <EmbedShell
      title="Value chain"
      deepLink={cId ? `/chain?c=${cId}${overlay ? "&overlay=on" : ""}` : "/chain"}
    >
      <div className="p-4 md:p-5 max-w-5xl mx-auto">
        {selected ? (
          <Card>
            <ComponentDetail component={selected} overlayOn={overlay} />
          </Card>
        ) : (
          <>
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-semibold text-ink">The 11-component value chain</div>
              <div className="hidden sm:flex items-center gap-1">
                <BandBadge band="presale" />
                <BandBadge band="risk" />
                <BandBadge band="financial" />
                <BandBadge band="service" />
                <BandBadge band="strategy" />
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {COMPONENTS.map((c) => (
                <Card key={c.id} className="p-4">
                  <div className="flex items-center gap-2.5">
                    <IconTile icon={<c.icon />} band={c.band} size="sm" />
                    <span className="text-[10px] font-semibold text-ink-mute">#{c.order}</span>
                  </div>
                  <div className="mt-3 text-sm font-semibold text-ink leading-tight">{c.name}</div>
                  <div className="mt-1 text-xs text-ink-soft leading-snug">{c.blurb}</div>
                  <div className="mt-3">
                    <BandBadge band={c.band} />
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </EmbedShell>
  );
}
