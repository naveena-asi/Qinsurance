"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { STAGES, stageById } from "@/lib/content/stages";
import { usePolicyRun, type StageId, STAGE_IDS } from "@/lib/policy-run";

import { AcquireStage } from "@/components/flow/stages/AcquireStage";
import { UnderwriteStage } from "@/components/flow/stages/UnderwriteStage";
import { IssueStage } from "@/components/flow/stages/IssueStage";
import { BillStage } from "@/components/flow/stages/BillStage";
import { ClaimsStage } from "@/components/flow/stages/ClaimsStage";
import { PaymentsStage } from "@/components/flow/stages/PaymentsStage";
import { RenewStage } from "@/components/flow/stages/RenewStage";
import { ReinsuranceStage } from "@/components/flow/stages/ReinsuranceStage";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const router = useRouter();
  const params = useParams<{ stageId: string }>();
  const stageId = params.stageId as StageId;
  const stageContent = stageById(stageId);
  const setStage = usePolicyRun((s) => s.setStage);
  const startNewPolicy = usePolicyRun((s) => s.startNewPolicy);
  const currentId = usePolicyRun((s) => s.currentPolicyId);

  useEffect(() => {
    if (!currentId) startNewPolicy();
    if (STAGE_IDS.includes(stageId)) setStage(stageId);
  }, [currentId, startNewPolicy, setStage, stageId]);

  if (!stageContent || !STAGE_IDS.includes(stageId)) return notFound();

  const idx = STAGE_IDS.indexOf(stageId);
  const prev = STAGE_IDS[idx - 1];
  const next = STAGE_IDS[idx + 1];

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <Link href={`/flow?stage=${stageId}`} className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
          <ArrowLeft className="w-4 h-4" /> Stage overview
        </Link>
        <Link href="/flow/run" className="text-[11px] text-brand-700 font-semibold hover:text-brand-900">
          Run full lifecycle →
        </Link>
      </div>

      {stageId === "acquire"     && <AcquireStage     onAdvance={() => next && router.push(`/flow/${next}/try`)} />}
      {stageId === "underwrite"  && <UnderwriteStage  onAdvance={() => next && router.push(`/flow/${next}/try`)} />}
      {stageId === "issue"       && <IssueStage       onAdvance={() => next && router.push(`/flow/${next}/try`)} />}
      {stageId === "bill"        && <BillStage        onAdvance={() => next && router.push(`/flow/${next}/try`)} />}
      {stageId === "claims"      && <ClaimsStage      onAdvance={() => next && router.push(`/flow/${next}/try`)} />}
      {stageId === "payments"    && <PaymentsStage    onAdvance={() => next && router.push(`/flow/${next}/try`)} />}
      {stageId === "renew"       && <RenewStage       onAdvance={() => next && router.push(`/flow/${next}/try`)} />}
      {stageId === "reinsurance" && <ReinsuranceStage onAdvance={() => {}} />}

      <div className="flex items-center justify-between pt-3">
        {prev ? (
          <Link href={`/flow/${prev}/try`}><Button variant="secondary"><ArrowLeft className="w-4 h-4" /> {stageById(prev)!.name}</Button></Link>
        ) : <span />}
        {next ? (
          <Link href={`/flow/${next}/try`}><Button>{stageById(next)!.name} <ArrowRight className="w-4 h-4" /></Button></Link>
        ) : <span />}
      </div>
    </div>
  );
}
