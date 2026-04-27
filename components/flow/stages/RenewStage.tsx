"use client";

import { useMemo, useState, useEffect } from "react";
import { RefreshCcw, ArrowRight, Send, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StageFrame, fmtUsd } from "./StageFrame";
import { usePolicyRun } from "@/lib/policy-run";

type Props = { onAdvance?: () => void };

export function RenewStage({ onAdvance }: Props) {
  const policy = usePolicyRun((s) => s.policies.find((p) => p.id === s.currentPolicyId));
  const runRenewal = usePolicyRun((s) => s.runRenewal);
  const setAction = usePolicyRun((s) => s.setRenewalAction);

  const u = policy?.underwrite;
  const claim = policy?.claim;
  const renewal = policy?.renewal;

  // Suggested reprice: baseline + claim adjustment + CAT adjustment
  const suggested = useMemo(() => {
    let pct = 4; // baseline inflation
    if (claim?.status === "Closed" && claim.currentReserveUsd > 10000) pct += 4;
    if (claim?.severity === "Heavy") pct += 3;
    return pct;
  }, [claim]);

  const [pct, setPct] = useState<number>(renewal?.priceChangePct ?? suggested);

  // Keep "suggested" in the slider state on first render if no renewal yet
  useEffect(() => {
    if (!renewal) setPct(suggested);
  }, [suggested, renewal]);

  if (!u) {
    return (
      <StageFrame order={7} title="Renew / Retain" icon={RefreshCcw}>
        <Card className="p-6 text-center">
          <div className="text-ink font-semibold">Policy not bound</div>
          <div className="text-sm text-ink-soft mt-1">Bind the policy first.</div>
        </Card>
      </StageFrame>
    );
  }

  const prior = u.finalPremiumUsd;
  const newPremium = Math.round(prior * (1 + pct / 100));
  const base = 0.85;
  const retention = Math.max(0.05, Math.min(0.98, base - Math.max(0, pct) * 0.013));

  // Curve points for the retention slider visual
  const curvePoints = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    for (let p = -10; p <= 30; p += 2) {
      const y = Math.max(0.05, Math.min(0.98, base - Math.max(0, p) * 0.013));
      pts.push({ x: p, y });
    }
    return pts;
  }, []);

  return (
    <StageFrame order={7} title="Renew / Retain" icon={RefreshCcw} subtitle="Reprice with loss experience; send the right renewal offer at the right price.">
      <div className="grid md:grid-cols-[1fr_1fr] gap-5">
        <Card className="p-5 space-y-4">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Reprice</div>

          <div className="flex items-end justify-between">
            <div>
              <div className="text-[11px] text-ink-mute">Price change</div>
              <div className="text-3xl font-bold text-ink tabular-nums">{pct > 0 ? "+" : ""}{pct.toFixed(1)}%</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-ink-mute">New premium</div>
              <div className="text-2xl font-bold text-brand-700 tabular-nums">{fmtUsd(newPremium)}</div>
              <div className="text-[11px] text-ink-mute">from {fmtUsd(prior)}</div>
            </div>
          </div>

          <input
            type="range"
            min={-10}
            max={30}
            step={0.5}
            value={pct}
            onChange={(e) => setPct(Number(e.target.value))}
            className="w-full accent-brand-600"
          />
          <div className="flex items-center justify-between text-[10px] text-ink-mute">
            <span>−10%</span><span>0</span><span>+10</span><span>+20</span><span>+30%</span>
          </div>

          <div className="rounded-xl bg-brand-50/60 border border-brand-100 p-3 text-[11px] text-brand-800">
            <b>Model suggests:</b> {suggested}% — includes baseline +4% and
            {claim?.severity === "Heavy" ? " +3 pts heavy claim" : claim ? " +4 pts claim activity" : " no claim penalty"}.
          </div>
        </Card>

        <Card className="p-5 space-y-4">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Retention probability</div>

          <div className="text-5xl font-bold text-ink tabular-nums">{Math.round(retention * 100)}%</div>
          <div className="text-[11px] text-ink-mute">Probability the insured accepts the new offer.</div>

          {/* Simple inline chart */}
          <svg viewBox="0 0 300 120" className="w-full h-auto">
            <defs>
              <linearGradient id="rt-curve" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="60%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
            </defs>
            {/* Axis */}
            <line x1="0" y1="100" x2="300" y2="100" stroke="#E2E8F0" strokeWidth="1" />
            {/* Curve */}
            <polyline
              fill="none"
              stroke="url(#rt-curve)"
              strokeWidth="2.5"
              points={curvePoints.map((p) => `${((p.x + 10) / 40) * 300},${(1 - p.y) * 100}`).join(" ")}
            />
            {/* Marker */}
            {(() => {
              const cx = ((pct + 10) / 40) * 300;
              const cy = (1 - retention) * 100;
              return (
                <>
                  <line x1={cx} y1={0} x2={cx} y2={100} stroke="#6a1b9a" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx={cx} cy={cy} r="6" fill="#6a1b9a" stroke="#FFFFFF" strokeWidth="2" />
                </>
              );
            })()}
          </svg>
          <div className="text-[11px] text-ink-mute">Every +1% of price costs ~1.3 pts of retention (illustrative).</div>
        </Card>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 pt-5 border-t border-brand-100">
        <div className="text-[11px] text-ink-mute">
          {renewal?.action === "Accepted" && `Insured accepted on ${new Date(renewal.offerSentAt ?? "").toLocaleDateString()}`}
          {renewal?.action === "NonRenewed" && "Non-renewal notice sent."}
          {!renewal?.action && "Pick an action to continue."}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => { runRenewal(pct); setAction("NonRenewed"); }}>
            <XCircle className="w-4 h-4" /> Non-renew
          </Button>
          <Button onClick={() => { runRenewal(pct); setAction("Accepted"); }}>
            <Send className="w-4 h-4" /> Send offer
          </Button>
          <Button variant="secondary" disabled={!renewal} onClick={onAdvance}>
            Reinsurance cession <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </StageFrame>
  );
}
