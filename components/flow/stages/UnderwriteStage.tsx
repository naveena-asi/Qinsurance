"use client";

import { useMemo, useState } from "react";
import {
  ShieldCheck, Check, X, AlertTriangle, ArrowRight, ArrowLeft,
  FileSearch, TrendingUp, Scale, Layers, CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StageFrame, fmtUsd, KVGrid } from "./StageFrame";
import { SubStepper } from "./SubStepper";
import { usePolicyRun, computeRiskScore, type UnderwritingDecision } from "@/lib/policy-run";
import { cn } from "@/lib/cn";

const SUBSTEPS = [
  { id: "review",      label: "Review" },
  { id: "risk",        label: "Risk score" },
  { id: "pricing",     label: "Pricing" },
  { id: "endorse",     label: "Endorsements" },
  { id: "reinsurance", label: "Treaty" },
  { id: "bind",        label: "Bind" },
];

const ENDORSEMENTS = [
  { code: "CP-17-28", name: "Mold exclusion", lob: ["Commercial Property"] },
  { code: "CP-00-90", name: "Commercial property conditions", lob: ["Commercial Property"] },
  { code: "CG-21-67", name: "Fungi / bacteria exclusion", lob: ["General Liability", "Commercial Property"] },
  { code: "CG-25-03", name: "Designated construction project — gen aggregate", lob: ["General Liability"] },
  { code: "HO-04-96", name: "No section II — liability coverage", lob: ["Homeowners"] },
  { code: "CA-23-40", name: "Silica exclusion — trucking", lob: ["General Liability"] },
];

type Props = { onAdvance?: () => void };

export function UnderwriteStage({ onAdvance }: Props) {
  const policy = usePolicyRun((s) => s.policies.find((p) => p.id === s.currentPolicyId));
  const decide = usePolicyRun((s) => s.decideUnderwrite);

  const submission = policy?.submission;
  const prefill = submission?.prefill;

  const [sub, setSub] = useState(0);
  const [sprinklered, setSprinklered] = useState<boolean>(prefill?.sprinklered ?? true);
  const [priorLosses, setPriorLosses] = useState<number>(prefill?.clueLosses ?? 0);
  const [creditTier, setCreditTier] = useState<"A" | "B" | "C">(prefill?.creditTier ?? "A");
  const [catZone, setCatZone] = useState<1 | 2 | 3 | 4>(prefill?.catZone ?? 1);
  const [endorsements, setEndorsements] = useState<string[]>(["CP-17-28"]);
  const [cededPct, setCededPct] = useState<number>(45);

  const { score, decision, reasons } = useMemo(
    () => computeRiskScore(
      submission ?? { lob: "Commercial Property", state: "TX", zip: "00000", prospectName: "", prospectEmail: "", channel: "Independent agent" },
      { sprinklered, priorLosses, creditTier, catZone },
    ),
    [submission, sprinklered, priorLosses, creditTier, catZone],
  );

  const indicative = submission?.quote?.indicativePremiumUsd ?? 0;
  const finalPremium = Math.round(indicative * (decision === "REFER" ? 1.05 : 1));

  if (!submission?.quote) {
    return (
      <StageFrame order={2} title="Underwrite" icon={ShieldCheck}>
        <Card className="p-6 text-center">
          <div className="text-ink font-semibold">Start at stage 1 (Acquire)</div>
          <div className="text-sm text-ink-soft mt-1">No quoted submission to underwrite yet.</div>
        </Card>
      </StageFrame>
    );
  }

  const lobEndorsements = ENDORSEMENTS.filter((e) => e.lob.includes(submission.lob));

  function toggleEnd(code: string) {
    setEndorsements((e) => e.includes(code) ? e.filter((x) => x !== code) : [...e, code]);
  }

  function bind() {
    decide({
      riskScore: score, decision: "ACCEPT", finalPremiumUsd: finalPremium,
      endorsements, cededPct, reason: reasons.join(" · "),
      decidedAt: new Date().toISOString(),
    });
    onAdvance?.();
  }

  function declineRisk() {
    decide({
      riskScore: score, decision: "DECLINE", finalPremiumUsd: 0,
      endorsements: [], cededPct: 0, reason: "Underwriter declined",
      decidedAt: new Date().toISOString(),
    });
  }

  return (
    <StageFrame order={2} title="Underwrite" icon={ShieldCheck} subtitle="Select, price, and bind risk. 6 screens: review → risk → pricing → endorsements → treaty → bind.">
      <div className="rounded-card bg-brand-50/30 border border-brand-100 p-4 mb-5">
        <SubStepper steps={SUBSTEPS} currentIndex={sub} onJump={setSub} />
      </div>

      {sub === 0 && (
        <ReviewStep submission={submission} />
      )}
      {sub === 1 && (
        <RiskStep
          {...{ sprinklered, setSprinklered, priorLosses, setPriorLosses, creditTier, setCreditTier, catZone, setCatZone }}
          lob={submission.lob}
          score={score}
          decision={decision}
          reasons={reasons}
        />
      )}
      {sub === 2 && (
        <PricingStep indicative={indicative} final={finalPremium} decision={decision} score={score} />
      )}
      {sub === 3 && (
        <EndorseStep endorsements={endorsements} toggleEnd={toggleEnd} candidates={lobEndorsements.length ? lobEndorsements : ENDORSEMENTS} />
      )}
      {sub === 4 && (
        <ReinsuranceStep cededPct={cededPct} setCededPct={setCededPct} grossPremium={finalPremium} />
      )}
      {sub === 5 && (
        <BindStep
          decision={decision}
          score={score}
          finalPremium={finalPremium}
          endorsements={endorsements}
          cededPct={cededPct}
          onBind={bind}
          onDecline={declineRisk}
        />
      )}

      <div className="mt-6 pt-5 border-t border-brand-100 flex items-center justify-between">
        <Button variant="ghost" disabled={sub === 0} onClick={() => setSub((i) => Math.max(0, i - 1))}>
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        {sub < SUBSTEPS.length - 1 && (
          <Button onClick={() => setSub((i) => Math.min(SUBSTEPS.length - 1, i + 1))}>
            Next: {SUBSTEPS[sub + 1].label} <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </StageFrame>
  );
}

/* ---------------- Step 1 · Review ---------------- */

function ReviewStep({ submission }: { submission: NonNullable<ReturnType<typeof useSubmission>> }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
          <FileSearch className="w-3.5 h-3.5" /> Submission
        </div>
        <KVGrid items={[
          { k: "Submission ID", v: submission.quote?.submissionId ?? "—" },
          { k: "LoB", v: submission.lob },
          { k: "Prospect", v: submission.prospectName },
          { k: "State / ZIP", v: `${submission.state} / ${submission.zip}` },
          ...(submission.classCode ? [{ k: "Class", v: submission.classCode }] : []),
          ...(submission.tivUsd ? [{ k: "TIV", v: fmtUsd(submission.tivUsd) }] : []),
          { k: "Channel", v: submission.channel },
          { k: "Indicative", v: fmtUsd(submission.quote?.indicativePremiumUsd ?? 0) },
        ]} />
      </Card>

      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Prefill pulled</div>
        {submission.prefill ? (
          <KVGrid items={[
            { k: "CAT zone", v: `Zone ${submission.prefill.catZone}` },
            { k: "Prior losses", v: `${submission.prefill.clueLosses} in 5y` },
            { k: "Credit tier", v: submission.prefill.creditTier ?? "—" },
            ...(submission.prefill.sprinklered !== undefined ? [{ k: "Sprinklered", v: submission.prefill.sprinklered ? "Yes" : "No" }] : []),
          ]} />
        ) : <div className="text-sm text-ink-soft mt-2">No prefill — go back to stage 1.</div>}
      </Card>
    </div>
  );
}

function useSubmission() {
  return usePolicyRun.getState().policies.find((p) => p.id === usePolicyRun.getState().currentPolicyId)?.submission;
}

/* ---------------- Step 2 · Risk score ---------------- */

function RiskStep(props: {
  lob: string;
  sprinklered: boolean; setSprinklered: (v: boolean) => void;
  priorLosses: number; setPriorLosses: (v: number) => void;
  creditTier: "A" | "B" | "C"; setCreditTier: (v: "A" | "B" | "C") => void;
  catZone: 1 | 2 | 3 | 4; setCatZone: (v: 1 | 2 | 3 | 4) => void;
  score: number; decision: UnderwritingDecision; reasons: string[];
}) {
  return (
    <div className="grid md:grid-cols-[1.2fr_1fr] gap-6">
      <div className="space-y-5">
        <div className="text-xs uppercase tracking-wider font-semibold text-ink-mute">Risk factors</div>

        <ToggleRow label="Sprinkler system (full)" value={props.sprinklered} onChange={props.setSprinklered} />

        <StepperRow label="Prior losses (5y CLUE)" value={props.priorLosses} onChange={props.setPriorLosses} min={0} max={6} />

        <ChipsRow label="Credit tier" options={["A", "B", "C"]} value={props.creditTier} onChange={(v) => props.setCreditTier(v as "A" | "B" | "C")} />

        <ChipsRow label="CAT zone" options={[1, 2, 3, 4]} value={props.catZone} onChange={(v) => props.setCatZone(Number(v) as 1 | 2 | 3 | 4)} />
      </div>

      <div>
        <div className="text-xs uppercase tracking-wider font-semibold text-ink-mute mb-2">Model decision</div>
        <Card className="p-5">
          <div className="flex items-end gap-3">
            <div className="text-5xl font-bold text-ink tabular-nums">{props.score}</div>
            <div className="pb-1 text-sm text-ink-mute">/ 100</div>
            <div className="ml-auto"><DecisionBadge decision={props.decision} /></div>
          </div>
          <div className="mt-3 h-2 rounded-full bg-ink-line/60 overflow-hidden">
            <div
              className="h-full rounded-full transition-[width] duration-300"
              style={{ width: `${props.score}%`, background: "linear-gradient(90deg,#EF4444 0%,#F59E0B 40%,#10B981 75%,#10B981 100%)" }}
            />
          </div>
          <div className="mt-3 space-y-1">
            {props.reasons.length === 0 && <div className="text-[11px] text-ink-mute">No deductions — clean risk.</div>}
            {props.reasons.map((r, i) => (
              <div key={i} className="text-[11px] text-ink-soft flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-ink-mute" /> {r}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------- Step 3 · Pricing ---------------- */

function PricingStep({ indicative, final, decision, score }: { indicative: number; final: number; decision: UnderwritingDecision; score: number }) {
  const bump = decision === "REFER" ? 5 : 0;
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5" /> Pricing decomposition
        </div>
        <div className="mt-4 space-y-2">
          <PriceLine label="Indicative (from rating plan)" v={fmtUsd(indicative)} />
          <PriceLine label={decision === "REFER" ? `Referral surcharge +${bump}%` : "No surcharge"} v={decision === "REFER" ? `+${fmtUsd(indicative * bump / 100)}` : "—"} />
          <div className="h-px bg-brand-100 my-2" />
          <div className="flex items-center justify-between">
            <div className="text-[13px] font-semibold text-ink">Final premium</div>
            <div className="text-2xl font-bold text-brand-700 tabular-nums">{fmtUsd(final)}</div>
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Context</div>
        <div className="mt-3 text-sm text-ink-soft leading-relaxed">
          The risk scored <b className="text-ink">{score}/100</b> and auto-routed to
          {" "}<b className="text-ink">{decision}</b>. Accept tier holds pricing; Refer tier adds +5% refer-up,
          matching how carriers widen margin on marginal risks; Decline kills the quote (returned to agent).
        </div>
        <div className="mt-4 text-[11px] text-ink-mute">
          Industry benchmarks — Hit ratio 15–30% commercial, UW expense ratio 8–12%, target loss ratio 55–65%.
        </div>
      </Card>
    </div>
  );
}

function PriceLine({ label, v }: { label: string; v: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-ink-soft">{label}</span>
      <span className="text-ink font-semibold tabular-nums">{v}</span>
    </div>
  );
}

/* ---------------- Step 4 · Endorsements ---------------- */

function EndorseStep({ endorsements, toggleEnd, candidates }: { endorsements: string[]; toggleEnd: (code: string) => void; candidates: typeof ENDORSEMENTS }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3">ISO endorsement schedule</div>
      <div className="grid md:grid-cols-2 gap-2">
        {candidates.map((e) => {
          const active = endorsements.includes(e.code);
          return (
            <button
              key={e.code}
              onClick={() => toggleEnd(e.code)}
              className={cn(
                "rounded-card border p-3 text-left transition flex items-start gap-2.5",
                active ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-200" : "border-ink-line hover:border-brand-300",
              )}
            >
              <span className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0",
                active ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-700",
              )}>
                {active ? <Check className="w-3 h-3" /> : "+"}
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-ink">{e.code}</div>
                <div className="text-[11px] text-ink-mute">{e.name}</div>
              </div>
            </button>
          );
        })}
      </div>

      {endorsements.length > 0 && (
        <div className="mt-4 rounded-xl bg-brand-50/60 border border-brand-100 p-3 text-[11px] text-brand-800">
          <b>{endorsements.length} endorsement{endorsements.length === 1 ? "" : "s"} on the schedule:</b>
          {" "}{endorsements.join(", ")}
        </div>
      )}
    </div>
  );
}

/* ---------------- Step 5 · Reinsurance (treaty check) ---------------- */

function ReinsuranceStep({ cededPct, setCededPct, grossPremium }: { cededPct: number; setCededPct: (v: number) => void; grossPremium: number }) {
  const ceded = Math.round(grossPremium * cededPct / 100);
  const net = grossPremium - ceded;
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5" /> Treaty cession
        </div>
        <div className="mt-3 text-sm text-ink-soft">
          Pre-agreed flow treaty with Munich Re — <b className="text-ink">Treaty-2026-CP-FLOW</b>. Pro-rata quota share. Default 45%.
        </div>

        <div className="mt-5 flex items-end justify-between">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Ceded share</div>
          <div className="text-3xl font-bold text-ink tabular-nums">{cededPct}%</div>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={cededPct}
          onChange={(e) => setCededPct(Number(e.target.value))}
          className="w-full accent-brand-600 mt-1"
        />
        <div className="flex items-center justify-between text-[10px] text-ink-mute mt-1">
          <span>0%</span><span>45% default</span><span>100% fronting</span>
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Impact on this policy</div>
        <div className="mt-4 space-y-3">
          <Row k="Gross premium" v={fmtUsd(grossPremium)} />
          <Row k="Ceded to treaty" v={`− ${fmtUsd(ceded)}`} negative />
          <div className="h-px bg-brand-100 my-1" />
          <Row k="Net retained" v={fmtUsd(net)} strong />
        </div>
        <div className="mt-5 h-3 rounded-full bg-ink-line/40 overflow-hidden flex">
          <div style={{ width: `${cededPct}%`, background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }} />
          <div style={{ width: `${100 - cededPct}%`, background: "#EDE9FE" }} />
        </div>
      </Card>
    </div>
  );
}

function Row({ k, v, strong, negative }: { k: string; v: string; strong?: boolean; negative?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-ink-soft">{k}</span>
      <span className={cn("tabular-nums", strong ? "text-ink font-bold text-lg" : "text-ink", negative && "text-rose-700")}>
        {v}
      </span>
    </div>
  );
}

/* ---------------- Step 6 · Bind ---------------- */

function BindStep({
  decision, score, finalPremium, endorsements, cededPct, onBind, onDecline,
}: {
  decision: UnderwritingDecision; score: number; finalPremium: number; endorsements: string[]; cededPct: number;
  onBind: () => void; onDecline: () => void;
}) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Card className={cn(
        "p-5",
        decision === "DECLINE" ? "border-rose-200 bg-rose-50/30" : decision === "REFER" ? "border-amber-200 bg-amber-50/30" : "border-emerald-200 bg-emerald-50/30",
      )}>
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Model recommendation</div>
        <div className="mt-2 flex items-center gap-2">
          <DecisionBadge decision={decision} />
          <span className="text-sm text-ink">at score {score}/100</span>
        </div>
        <ul className="mt-4 space-y-1.5 text-sm text-ink">
          <li className="flex items-start gap-2"><Scale className="w-3.5 h-3.5 text-brand-600 mt-1" /> Final premium {fmtUsd(finalPremium)}</li>
          <li className="flex items-start gap-2"><Layers className="w-3.5 h-3.5 text-brand-600 mt-1" /> {cededPct}% ceded to flow treaty</li>
          <li className="flex items-start gap-2"><FileSearch className="w-3.5 h-3.5 text-brand-600 mt-1" /> {endorsements.length} endorsement{endorsements.length === 1 ? "" : "s"}</li>
        </ul>
      </Card>

      <Card className="p-5 flex flex-col justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Underwriter decision</div>
          <div className="mt-2 text-sm text-ink-soft">
            Accept → the policy moves to Issue &amp; Administer with these terms. Decline → returns to the agent with the reason code.
          </div>
        </div>
        <div className="mt-5 flex items-center gap-2">
          <Button variant="secondary" className="flex-1" onClick={onDecline}>
            <X className="w-4 h-4" /> Decline
          </Button>
          <Button className="flex-1" onClick={onBind} disabled={decision === "DECLINE"}>
            <CheckCircle2 className="w-4 h-4" /> Bind & issue <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}

/* ---------------- Small controls ---------------- */

function DecisionBadge({ decision }: { decision: UnderwritingDecision }) {
  const map = {
    ACCEPT:  { bg: "#DCFCE7", fg: "#16A34A", icon: <Check className="w-3.5 h-3.5" />, label: "Accept" },
    REFER:   { bg: "#FEF3C7", fg: "#D97706", icon: <AlertTriangle className="w-3.5 h-3.5" />, label: "Refer" },
    DECLINE: { bg: "#FEE2E2", fg: "#DC2626", icon: <X className="w-3.5 h-3.5" />, label: "Decline" },
  } as const;
  const m = map[decision];
  return (
    <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-bold" style={{ background: m.bg, color: m.fg }}>
      {m.icon} {m.label}
    </span>
  );
}

function ToggleRow({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="text-sm text-ink">{label}</div>
      <button onClick={() => onChange(!value)} className={cn("relative w-11 h-6 rounded-full transition", value ? "bg-brand-600" : "bg-ink-line")}>
        <span className={cn("absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition", value && "translate-x-5")} />
      </button>
    </div>
  );
}

function StepperRow({ label, value, onChange, min, max }: { label: string; value: number; onChange: (v: number) => void; min: number; max: number }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="text-sm text-ink">{label}</div>
      <div className="inline-flex items-center gap-2">
        <button onClick={() => onChange(Math.max(min, value - 1))} className="w-7 h-7 rounded-full border border-ink-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700">−</button>
        <span className="w-8 text-center font-bold text-ink tabular-nums">{value}</span>
        <button onClick={() => onChange(Math.min(max, value + 1))} className="w-7 h-7 rounded-full border border-ink-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700">+</button>
      </div>
    </div>
  );
}

function ChipsRow({ label, options, value, onChange }: { label: string; options: (string | number)[]; value: string | number; onChange: (v: string | number) => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="text-sm text-ink">{label}</div>
      <div className="inline-flex items-center gap-1.5">
        {options.map((o) => {
          const active = String(value) === String(o);
          return (
            <button
              key={String(o)}
              onClick={() => onChange(o)}
              className={cn(
                "h-7 px-3 rounded-full text-[11px] font-semibold transition border",
                active ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}
