"use client";

import { useMemo } from "react";
import { FileText, CheckCircle2, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StageFrame, fmtUsd, KVGrid } from "./StageFrame";
import { usePolicyRun } from "@/lib/policy-run";

type Props = { onAdvance?: () => void };

export function IssueStage({ onAdvance }: Props) {
  const policy = usePolicyRun((s) => s.policies.find((p) => p.id === s.currentPolicyId));
  const issuePolicy = usePolicyRun((s) => s.issuePolicy);

  const s = policy?.submission;
  const u = policy?.underwrite;
  const issued = policy?.issued;

  if (!u || u.decision !== "ACCEPT") {
    return (
      <StageFrame order={3} title="Issue & Administer" icon={FileText}>
        <Card className="p-6 text-center">
          <div className="text-ink font-semibold">Policy not bound</div>
          <div className="text-sm text-ink-soft mt-1">Accept this risk in stage 2 first.</div>
        </Card>
      </StageFrame>
    );
  }

  function downloadDec() {
    if (!issued || !s || !u) return;
    const body = [
      `QINSURANCE DECLARATIONS PAGE (demo)`,
      `Policy number:   ${issued.policyNumber}`,
      `Effective:       ${new Date(issued.effectiveDate).toDateString()}`,
      `Term:            ${issued.termMonths} months`,
      `Named insured:   ${s.prospectName}`,
      `LoB:             ${s.lob}`,
      `State / ZIP:     ${s.state} / ${s.zip}`,
      s.classCode ? `Class:           ${s.classCode}` : "",
      s.tivUsd ? `TIV:             ${fmtUsd(s.tivUsd)}` : "",
      `Premium:         ${fmtUsd(u.finalPremiumUsd)}`,
      `Endorsements:    ${u.endorsements.join(", ") || "none"}`,
      `Ceded share:     ${u.cededPct}%`,
      ``,
      `— This declarations page is for demonstration purposes only. —`,
    ].filter(Boolean).join("\n");
    const blob = new Blob([body], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `${issued.policyNumber}-declarations.txt`;
    a.click(); URL.revokeObjectURL(url);
  }

  return (
    <StageFrame order={3} title="Issue & Administer" icon={FileText} subtitle="Issue the policy, deliver forms, keep the system-of-record clean.">
      {!issued ? (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-wider font-semibold text-ink-mute">1 · Choose policy term</div>
            <Card className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Button variant="secondary" onClick={() => issuePolicy(6)}>6-month term</Button>
                <Button onClick={() => issuePolicy(12)}>12-month term <ArrowRight className="w-4 h-4" /></Button>
              </div>
              <div className="text-[11px] text-ink-mute">
                Issuance generates a new policy number, dec page, and form schedule.
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <div className="text-xs uppercase tracking-wider font-semibold text-ink-mute">Bound risk summary</div>
            <KVGrid items={[
              { k: "Prospect",     v: s?.prospectName ?? "—" },
              { k: "LoB",          v: s?.lob ?? "—" },
              { k: "State / ZIP",  v: `${s?.state ?? ""} / ${s?.zip ?? ""}` },
              ...(s?.tivUsd ? [{ k: "TIV", v: fmtUsd(s.tivUsd) }] : []),
              { k: "Risk score",   v: `${u.riskScore} / 100` },
              { k: "Premium",      v: fmtUsd(u.finalPremiumUsd) },
              { k: "Endorsements", v: u.endorsements.join(", ") || "none" },
              { k: "Ceded",        v: `${u.cededPct}% to flow treaty` },
            ]} />
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
            <div>
              <div className="font-semibold text-emerald-900">Policy issued</div>
              <div className="text-xs text-emerald-800 mt-0.5">
                {issued.policyNumber} · effective {new Date(issued.effectiveDate).toDateString()} · {issued.termMonths}-month term
              </div>
            </div>
            <Button variant="secondary" onClick={downloadDec} className="ml-auto !h-9">
              <Download className="w-4 h-4" /> Download dec page
            </Button>
          </div>

          <Card className="p-5">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Declarations page preview</div>
            <div className="mt-3 font-mono text-[11px] whitespace-pre-wrap text-ink bg-brand-50/30 border border-brand-100 rounded-xl p-4 leading-relaxed">
              {`Policy number:   ${issued.policyNumber}
Effective:       ${new Date(issued.effectiveDate).toDateString()}
Term:            ${issued.termMonths} months
Named insured:   ${s?.prospectName ?? "—"}
LoB:             ${s?.lob ?? "—"}
State / ZIP:     ${s?.state ?? "—"} / ${s?.zip ?? "—"}${s?.classCode ? `
Class:           ${s.classCode}` : ""}${s?.tivUsd ? `
TIV:             ${fmtUsd(s.tivUsd)}` : ""}
Premium:         ${fmtUsd(u.finalPremiumUsd)}
Endorsements:    ${u.endorsements.join(", ") || "none"}
Ceded share:     ${u.cededPct}%`}
            </div>
          </Card>

          <div className="flex items-center justify-end">
            <Button onClick={onAdvance}>Set up billing <ArrowRight className="w-4 h-4" /></Button>
          </div>
        </div>
      )}
    </StageFrame>
  );
}
