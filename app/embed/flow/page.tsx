"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { STAGES, stageById } from "@/lib/content/stages";
import { LifecyclePipeline } from "@/components/flow/LifecyclePipeline";
import { StageDetail } from "@/components/flow/StageDetail";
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
  const stageId = params.get("stage");
  const initialIndex = Math.max(0, STAGES.findIndex((s) => s.id === stageId));
  const overlay = params.get("overlay") === "on";
  const startPlaying = params.get("animation") === "autoplay";

  const [index, setIndex] = useState<number>(initialIndex >= 0 ? initialIndex : 0);
  const [playing, setPlaying] = useState(startPlaying);
  const [speed, setSpeed] = useState(1);

  const stage = STAGES[index];

  return (
    <EmbedShell
      title="Policy lifecycle"
      deepLink={`/flow?stage=${stage.id}${overlay ? "&overlay=on" : ""}${startPlaying ? "&animation=autoplay" : ""}`}
    >
      <div className="p-4 md:p-5 max-w-5xl mx-auto space-y-4">
        <LifecyclePipeline
          index={index}
          setIndex={setIndex}
          playing={playing}
          setPlaying={setPlaying}
          speed={speed}
          setSpeed={setSpeed}
        />
        <StageDetail stage={stage} overlayOn={overlay} />
      </div>
    </EmbedShell>
  );
}
