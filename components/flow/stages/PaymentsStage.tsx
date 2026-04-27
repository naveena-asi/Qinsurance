"use client";

import { useMemo, useState } from "react";
import { CreditCard, ArrowRight, CheckCircle2, Banknote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StageFrame, fmtUsd } from "./StageFrame";
import { usePolicyRun, type Payment } from "@/lib/policy-run";
import { cn } from "@/lib/cn";

type Props = { onAdvance?: () => void };

const METHODS: Payment["method"][] = ["ACH", "Check", "Digital wallet"];

export function PaymentsStage({ onAdvance }: Props) {
  const policy = usePolicyRun((s) => s.policies.find((p) => p.id === s.currentPolicyId));
  const disburse = usePolicyRun((s) => s.disbursePayment);

  const claim = policy?.claim;
  const existing = policy?.payment;
  const deductibleDefault = 2500;

  const [method, setMethod] = useState<Payment["method"]>("ACH");
  const [deductible, setDeductible] = useState(deductibleDefault);
  const [laePct, setLaePct] = useState(10); // LAE as % of reserve
  const [subrogation, setSubrogation] = useState(0);
  const [salvage, setSalvage] = useState(0);

  const indemnity = claim ? Math.max(0, claim.currentReserveUsd - deductible) : 0;
  const lae = claim ? Math.round(claim.currentReserveUsd * laePct / 100) : 0;
  const net = Math.max(0, indemnity + lae - subrogation - salvage);

  if (!claim || claim.status !== "Closed") {
    return (
      <StageFrame order={6} title="Payments" icon={CreditCard}>
        <Card className="p-6 text-center">
          <div className="text-ink font-semibold">No approved claim</div>
          <div className="text-sm text-ink-soft mt-1">Approve a claim in stage 5 first.</div>
        </Card>
      </StageFrame>
    );
  }

  function pay() {
    disburse({
      method,
      amountUsd: indemnity,
      laeUsd: lae,
      subrogationUsd: subrogation,
      salvageUsd: salvage,
    });
  }

  return (
    <StageFrame order={6} title="Payments" icon={CreditCard} subtitle="Indemnity + LAE. Pursue subrogation and salvage to offset loss.">
      {!existing ? (
        <div className="grid md:grid-cols-[1fr_1fr] gap-5">
          <div className="space-y-4">
            <Card className="p-5">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Claim to pay</div>
              <div className="mt-2 text-xl font-bold text-ink">{claim.claimNumber}</div>
              <div className="text-[11px] text-ink-mute">{claim.lossType} · {claim.severity} severity</div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-ink-mute text-[11px]">Reserve</div>
                  <div className="text-ink font-semibold">{fmtUsd(claim.currentReserveUsd)}</div>
                </div>
                <div>
                  <div className="text-ink-mute text-[11px]">Filed</div>
                  <div className="text-ink font-semibold">{new Date(claim.openedAt).toLocaleDateString()}</div>
                </div>
              </div>
            </Card>

            <Card className="p-5 space-y-4">
              <div>
                <div className="flex items-end justify-between">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Deductible</div>
                  <div className="text-ink font-semibold">{fmtUsd(deductible)}</div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10000}
                  step={250}
                  value={deductible}
                  onChange={(e) => setDeductible(Number(e.target.value))}
                  className="w-full accent-brand-600 mt-1"
                />
              </div>

              <div>
                <div className="flex items-end justify-between">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">LAE (% of reserve)</div>
                  <div className="text-ink font-semibold">{laePct}%</div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={25}
                  value={laePct}
                  onChange={(e) => setLaePct(Number(e.target.value))}
                  className="w-full accent-brand-600 mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Subrogation</div>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-ink-mute">$</span>
                    <input type="number" min={0} className="qi-input" value={subrogation} onChange={(e) => setSubrogation(Number(e.target.value))} />
                  </div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Salvage</div>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-ink-mute">$</span>
                    <input type="number" min={0} className="qi-input" value={salvage} onChange={(e) => setSalvage(Number(e.target.value))} />
                  </div>
                </div>
              </div>

              <div>
                <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2">Method</div>
                <div className="flex items-center gap-2">
                  {METHODS.map((m) => (
                    <button
                      key={m}
                      onClick={() => setMethod(m)}
                      className={cn(
                        "h-8 px-3 rounded-full text-[11px] font-semibold border transition",
                        method === m ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
                      )}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="p-5">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Breakdown</div>
              <ul className="mt-3 divide-y divide-brand-100">
                <Row label="Reserve" v={fmtUsd(claim.currentReserveUsd)} muted />
                <Row label="Deductible" v={`− ${fmtUsd(deductible)}`} negative />
                <Row label="Indemnity payable" v={fmtUsd(indemnity)} strong />
                <Row label="LAE" v={`+ ${fmtUsd(lae)}`} />
                <Row label="Subrogation recovery" v={`− ${fmtUsd(subrogation)}`} negative />
                <Row label="Salvage recovery" v={`− ${fmtUsd(salvage)}`} negative />
              </ul>
              <div className="mt-4 pt-3 border-t border-brand-100 flex items-end justify-between">
                <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Net loss</div>
                <div className="text-2xl font-bold text-brand-700 tabular-nums">{fmtUsd(net)}</div>
              </div>
            </Card>

            <Button className="w-full" onClick={pay}>
              <Banknote className="w-4 h-4" /> Pay {fmtUsd(indemnity)} via {method}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
            <div>
              <div className="font-semibold text-emerald-900">Paid {fmtUsd(existing.amountUsd)} via {existing.method}</div>
              <div className="text-xs text-emerald-800 mt-0.5">LAE {fmtUsd(existing.laeUsd)} · subrogation {fmtUsd(existing.subrogationUsd)} · salvage {fmtUsd(existing.salvageUsd)}</div>
            </div>
            <div className="ml-auto text-[11px] text-ink-mute">{new Date(existing.paidAt).toLocaleString()}</div>
          </div>

          <div className="flex items-center justify-end">
            <Button onClick={onAdvance}>Run renewal <ArrowRight className="w-4 h-4" /></Button>
          </div>
        </div>
      )}
    </StageFrame>
  );
}

function Row({ label, v, negative, strong, muted }: { label: string; v: string; negative?: boolean; strong?: boolean; muted?: boolean }) {
  return (
    <li className="flex items-center justify-between py-2 text-sm">
      <span className={cn("text-ink-mute", muted && "text-ink-mute")}>{label}</span>
      <span className={cn(
        "tabular-nums",
        strong ? "text-ink font-bold" : "text-ink",
        negative && "text-rose-700",
      )}>{v}</span>
    </li>
  );
}
