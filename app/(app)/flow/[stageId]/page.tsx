"use client";

import { Suspense, useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { STAGES, stageById } from "@/lib/content/stages";
import { StageDetail } from "@/components/flow/StageDetail";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const params = useParams<{ stageId: string }>();
  const stage = stageById(params.stageId);
  const [overlay, setOverlay] = useState(false);

  if (!stage) return notFound();

  const prev = STAGES[stage.order - 2];
  const next = STAGES[stage.order];

  return (
    <div className="px-6 py-8 max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <Link href={`/flow?stage=${stage.id}`} className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
          <ArrowLeft className="w-4 h-4" /> Back to pipeline
        </Link>
        <Button
          variant={overlay ? "primary" : "secondary"}
          onClick={() => setOverlay((o) => !o)}
        >
          <Sparkles className="w-4 h-4" />
          Insurtech overlay {overlay ? "ON" : "OFF"}
        </Button>
      </div>

      <div className="qi-card">
        <StageDetail stage={stage} overlayOn={overlay} />
      </div>

      <div className="flex items-center justify-between pt-2">
        {prev ? (
          <Link href={`/flow/${prev.id}`}>
            <Button variant="secondary"><ArrowLeft className="w-4 h-4" /> {prev.name}</Button>
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/flow/${next.id}`}>
            <Button>{next.name} <ArrowRight className="w-4 h-4" /></Button>
          </Link>
        ) : <span />}
      </div>
    </div>
  );
}
