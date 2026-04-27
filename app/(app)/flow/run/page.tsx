"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Stepper } from "@/components/ui/Stepper";
import { usePolicyRun, STAGE_IDS, stageIndex, type StageId } from "@/lib/policy-run";

import { AcquireStage } from "@/components/flow/stages/AcquireStage";
import { UnderwriteStage } from "@/components/flow/stages/UnderwriteStage";
import { IssueStage } from "@/components/flow/stages/IssueStage";
import { BillStage } from "@/components/flow/stages/BillStage";
import { ClaimsStage } from "@/components/flow/stages/ClaimsStage";
import { PaymentsStage } from "@/components/flow/stages/PaymentsStage";
import { RenewStage } from "@/components/flow/stages/RenewStage";
import { ReinsuranceStage } from "@/components/flow/stages/ReinsuranceStage";

const STEPS = [
  { id: "acquire",     label: "Acquire" },
  { id: "underwrite",  label: "Underwrite" },
  { id: "issue",       label: "Issue" },
  { id: "bill",        label: "Bill" },
  { id: "claims",      label: "Claims" },
  { id: "payments",    label: "Payments" },
  { id: "renew",       label: "Renew" },
  { id: "reinsurance", label: "Reinsurance" },
];

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const stage = usePolicyRun((s) => s.currentStage);
  const setStage = usePolicyRun((s) => s.setStage);
  const advance = usePolicyRun((s) => s.advance);
  const back = usePolicyRun((s) => s.back);
  const startNewPolicy = usePolicyRun((s) => s.startNewPolicy);
  const resetCurrent = usePolicyRun((s) => s.resetCurrent);
  const currentId = usePolicyRun((s) => s.currentPolicyId);
  const policy = usePolicyRun((s) => s.policies.find((p) => p.id === s.currentPolicyId));

  useEffect(() => {
    if (!currentId) startNewPolicy();
  }, [currentId, startNewPolicy]);

  const idx = stageIndex(stage);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link href="/flow" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
          <ArrowLeft className="w-4 h-4" /> Overview
        </Link>
        <div className="flex items-center gap-2">
          {policy?.id && (
            <div className="text-[11px] text-ink-mute">
              Run ID · <span className="font-mono text-ink">{policy.id.slice(-8)}</span>
            </div>
          )}
          <Button variant="secondary" onClick={() => { resetCurrent(); startNewPolicy(); }}>
            <RefreshCcw className="w-4 h-4" /> Start over
          </Button>
        </div>
      </div>

      <div>
        <div className="qi-chip mb-3">M2 · Run a policy</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
          Walk a policy through all 8 stages.
        </h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          Every step is an interactive feature, not a slide. Data you enter in Acquire becomes the
          prefill for Underwrite, drives premium into Issue, generates the Bill schedule, and shapes
          the Claim → Payment → Renewal → Reinsurance that follow.
        </p>
      </div>

      {/* Stepper with clickable nodes */}
      <div className="overflow-x-auto">
        <div className="min-w-[720px]">
          <ClickableStepper steps={STEPS} currentIndex={idx} onJump={(id) => setStage(id as StageId)} />
        </div>
      </div>

      {/* Current stage */}
      {stage === "acquire"     && <AcquireStage     onAdvance={advance} />}
      {stage === "underwrite"  && <UnderwriteStage  onAdvance={advance} />}
      {stage === "issue"       && <IssueStage       onAdvance={advance} />}
      {stage === "bill"        && <BillStage        onAdvance={advance} />}
      {stage === "claims"      && <ClaimsStage      onAdvance={advance} />}
      {stage === "payments"    && <PaymentsStage    onAdvance={advance} />}
      {stage === "renew"       && <RenewStage       onAdvance={advance} />}
      {stage === "reinsurance" && <ReinsuranceStage onAdvance={advance} />}

      {/* Footer nav */}
      <div className="flex items-center justify-between pt-4 border-t border-brand-100">
        <Button variant="secondary" onClick={back} disabled={idx === 0}>
          Previous
        </Button>
        <div className="text-[11px] text-ink-mute">
          Step {idx + 1} of {STAGE_IDS.length}
        </div>
        <Button onClick={advance} disabled={idx === STAGE_IDS.length - 1}>
          Next
        </Button>
      </div>
    </div>
  );
}

function ClickableStepper({
  steps, currentIndex, onJump,
}: { steps: { id: string; label: string }[]; currentIndex: number; onJump: (id: string) => void }) {
  return (
    <div className="w-full flex items-center justify-between gap-1">
      {steps.map((s, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        return (
          <div key={s.id} className="flex items-center flex-1 last:flex-none">
            <button
              type="button"
              onClick={() => onJump(s.id)}
              className="flex flex-col items-center gap-1 min-w-0"
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold transition ${
                  active
                    ? "text-white ring-4 ring-brand-200/60"
                    : done
                    ? "bg-emerald-500 text-white"
                    : "bg-white border border-ink-line text-ink-mute"
                }`}
                style={active ? { background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" } : undefined}
              >
                {done ? "✓" : i + 1}
              </span>
              <span className={`text-[10px] whitespace-nowrap ${active || done ? "text-ink font-semibold" : "text-ink-mute"}`}>
                {s.label}
              </span>
            </button>
            {i < steps.length - 1 && (
              <div className="flex-1 h-[2px] mx-1 rounded-full bg-ink-line relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-500"
                  style={{
                    width: i < currentIndex ? "100%" : i === currentIndex ? "50%" : "0%",
                    background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)",
                  }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
