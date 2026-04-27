"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Sparkles, ExternalLink, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { STAGES, stageById } from "@/lib/content/stages";
import { LifecyclePipeline } from "@/components/flow/LifecyclePipeline";
import { StageDetail } from "@/components/flow/StageDetail";
import { ExportShareButtons } from "@/components/export/ExportShareButtons";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <FlowInner />
    </Suspense>
  );
}

function FlowInner() {
  const router = useRouter();
  const params = useSearchParams();

  const initialStage = params.get("stage");
  const initialIndex = Math.max(0, STAGES.findIndex((s) => s.id === initialStage));

  const [index, setIndex] = useState<number>(initialIndex >= 0 ? initialIndex : 0);
  const [playing, setPlaying] = useState<boolean>(params.get("animation") === "autoplay");
  const [overlay, setOverlay] = useState<boolean>(params.get("overlay") === "on");
  const [speed, setSpeed] = useState<number>(1);

  // Sync ?stage=<id>
  useEffect(() => {
    const sp = new URLSearchParams(params.toString());
    sp.set("stage", STAGES[index].id);
    router.replace(`/flow?${sp.toString()}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const stage = STAGES[index];

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">M2 · Policy lifecycle</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
            Where does a single policy actually go between sale and renewal?
          </h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Eight stages. Real data at every one. Walk policy{" "}
            <span className="font-semibold text-ink">PC-2026-0482</span> from FNOL to
            cession and see exactly which systems touch it, which KPIs it moves,
            and where the handoffs break in real life.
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
          <Link href={`/flow/${stage.id}/try`}>
            <Button>
              <Play className="w-4 h-4" />
              Run this stage
            </Button>
          </Link>
          <Link href="/flow/run">
            <Button variant="secondary">
              Run full lifecycle
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href={`/flow/${stage.id}`}>
            <Button variant="secondary">
              Stage detail
              <ExternalLink className="w-4 h-4" />
            </Button>
          </Link>
          <ExportShareButtons
            targetId="qi-flow-capture"
            viewLabel={`qinsurance-flow-${stage.id}`}
            appPath={`/flow?stage=${stage.id}${overlay ? "&overlay=on" : ""}${playing ? "&animation=autoplay" : ""}`}
            embedPath={`/embed/flow?stage=${stage.id}${overlay ? "&overlay=on" : ""}${playing ? "&animation=autoplay" : ""}`}
            title={`Policy lifecycle — ${stage.name}`}
            description="Animated 8-stage pipeline with inputs, outputs, systems, KPIs, and data points."
          />
        </div>
      </div>

      {/* Capture region */}
      <div id="qi-flow-capture" className="space-y-8">
      {/* Pipeline */}
      <LifecyclePipeline
        index={index}
        setIndex={setIndex}
        playing={playing}
        setPlaying={setPlaying}
        speed={speed}
        setSpeed={setSpeed}
      />

      {/* Stage detail */}
      <StageDetail stage={stage} overlayOn={overlay} />
      </div>
      {/* Capture region ends */}

      {/* Footer nav */}
      <div className="flex items-center justify-between">
        <Button
          variant="secondary"
          onClick={() => { setPlaying(false); setIndex((i) => Math.max(0, i - 1)); }}
          disabled={index === 0}
        >
          Previous stage
        </Button>
        <Button
          onClick={() => { setPlaying(false); setIndex((i) => Math.min(STAGES.length - 1, i + 1)); }}
          disabled={index === STAGES.length - 1}
        >
          Next stage <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
