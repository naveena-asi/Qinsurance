"use client";

import { useState } from "react";
import {
  Sparkles, CheckCircle2, Database, ArrowRight, ArrowLeft, Play,
  Globe, Megaphone, Users, Phone, Mail, Building2, AlertTriangle, Shield, BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { StageFrame, FieldGroup, KVGrid, fmtUsd } from "./StageFrame";
import { SubStepper } from "./SubStepper";
import { usePolicyRun, type LoB, type Channel, type Submission } from "@/lib/policy-run";
import { cn } from "@/lib/cn";

const SUBSTEPS = [
  { id: "source",   label: "Lead source" },
  { id: "contact",  label: "Contact" },
  { id: "eligible", label: "Eligibility" },
  { id: "prefill",  label: "Prefill" },
  { id: "quote",    label: "Quote" },
];

const LOBS: LoB[] = ["Commercial Property", "General Liability", "Workers' Comp", "Personal Auto", "Homeowners", "Cyber"];
const CHANNELS: Channel[] = ["Independent agent", "Captive agent", "Broker", "Direct", "Embedded"];

type Props = { onAdvance?: () => void };

export function AcquireStage({ onAdvance }: Props) {
  const policyId      = usePolicyRun((s) => s.currentPolicyId);
  const policy        = usePolicyRun((s) => s.policies.find((p) => p.id === s.currentPolicyId));
  const startNew      = usePolicyRun((s) => s.startNewPolicy);
  const patch         = usePolicyRun((s) => s.patchSubmission);
  const runPrefill    = usePolicyRun((s) => s.runPrefill);
  const generateQuote = usePolicyRun((s) => s.generateQuote);

  const [sub, setSub] = useState(0);
  const s = policy?.submission;

  if (!policyId) {
    return (
      <StageFrame order={1} title="Acquire" icon={Sparkles} subtitle="Turn an MQL into a bindable submission.">
        <Card className="p-6 text-center">
          <div className="text-ink font-semibold">Start a new policy run</div>
          <div className="text-sm text-ink-soft mt-1">We'll thread one policy through all 8 lifecycle stages.</div>
          <div className="mt-4">
            <Button onClick={() => startNew()}>
              <Play className="w-4 h-4" /> Start new submission
            </Button>
          </div>
        </Card>
      </StageFrame>
    );
  }

  const canGo = (i: number): boolean => {
    if (i <= sub) return true;
    if (i === 1) return !!s?.channel;
    if (i === 2) return !!s?.prospectName && !!s?.prospectEmail;
    if (i === 3) return !!s?.state && !!s?.zip && !!s?.lob;
    if (i === 4) return !!s?.prefill;
    return false;
  };

  return (
    <StageFrame
      order={1}
      title="Acquire"
      icon={Sparkles}
      subtitle="Turn an MQL into a bindable submission. 5 screens: source, contact, eligibility, prefill, quote."
    >
      <div className="rounded-card bg-brand-50/30 border border-brand-100 p-4 mb-5">
        <SubStepper steps={SUBSTEPS} currentIndex={sub} onJump={(i) => { if (canGo(i)) setSub(i); }} />
      </div>

      {sub === 0 && <StepSource patch={patch} s={s} />}
      {sub === 1 && <StepContact patch={patch} s={s} />}
      {sub === 2 && <StepEligibility patch={patch} s={s} />}
      {sub === 3 && <StepPrefill runPrefill={runPrefill} s={s} />}
      {sub === 4 && <StepQuote generateQuote={generateQuote} s={s} />}

      <div className="mt-6 pt-5 border-t border-brand-100 flex items-center justify-between">
        <Button variant="ghost" disabled={sub === 0} onClick={() => setSub((i) => Math.max(0, i - 1))}>
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>

        {sub < SUBSTEPS.length - 1 ? (
          <Button disabled={!canGo(sub + 1)} onClick={() => setSub((i) => Math.min(SUBSTEPS.length - 1, i + 1))}>
            Next: {SUBSTEPS[sub + 1].label} <ArrowRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button disabled={!s?.quote} onClick={onAdvance}>
            Submit to Underwriting <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </StageFrame>
  );
}

/* ---------------- Step 1: Source ---------------- */

const SOURCES = [
  { id: "agent_portal", label: "Agent portal",     icon: Users,     blurb: "Submission from a captive or independent agent." },
  { id: "broker",       label: "Wholesale broker", icon: Building2, blurb: "Surplus-lines / specialty submission." },
  { id: "direct_web",   label: "Direct web quote", icon: Globe,     blurb: "Consumer filled a web form (TCPA-consented)." },
  { id: "sem_campaign", label: "Paid search",      icon: Megaphone, blurb: "Campaign lead from SEM / affiliate." },
  { id: "embedded",     label: "Embedded partner", icon: BadgeCheck,blurb: "Partner at point-of-sale (home-lender, OEM)." },
  { id: "call_center",  label: "Call centre",      icon: Phone,     blurb: "Inbound call / retention line." },
];

function StepSource({ patch, s }: { patch: (p: Partial<Submission>) => void; s: Submission | undefined }) {
  const channel = s?.channel ?? "Independent agent";
  return (
    <div className="space-y-5">
      <div>
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2">Channel</div>
        <div className="grid sm:grid-cols-3 gap-2">
          {CHANNELS.map((c) => (
            <button
              key={c}
              onClick={() => patch({ channel: c })}
              className={cn(
                "rounded-card border p-3 text-left transition",
                channel === c ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-200" : "border-ink-line hover:border-brand-300",
              )}
            >
              <div className="text-sm font-semibold text-ink">{c}</div>
              <div className="text-[11px] text-ink-mute mt-0.5">{channelBlurb(c)}</div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2">Lead source attribution</div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2">
          {SOURCES.map((src) => {
            const Icon = src.icon;
            return (
              <div key={src.id} className="rounded-card border border-ink-line p-3 bg-white flex items-start gap-2.5">
                <span className="w-8 h-8 rounded-tile bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink">{src.label}</div>
                  <div className="text-[11px] text-ink-mute leading-snug">{src.blurb}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {(channel === "Independent agent" || channel === "Captive agent" || channel === "Broker") && (
        <FieldGroup label="Agent / broker name" hint="Required for agent- or broker-sourced submissions.">
          <Input value={s?.agentName ?? ""} onChange={(e) => patch({ agentName: e.target.value })} placeholder="Ramos & Co." />
        </FieldGroup>
      )}
    </div>
  );
}

function channelBlurb(c: Channel): string {
  return c === "Independent agent" ? "Writes across many carriers."
    : c === "Captive agent" ? "Writes for one carrier only."
    : c === "Broker" ? "Represents the insured."
    : c === "Direct" ? "D2C (personal lines)."
    : "Point-of-sale partner (home-lender, OEM).";
}

/* ---------------- Step 2: Contact ---------------- */

function StepContact({ patch, s }: { patch: (p: Partial<Submission>) => void; s: Submission | undefined }) {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      <div className="space-y-4">
        <FieldGroup label="Prospect full name">
          <Input value={s?.prospectName ?? ""} onChange={(e) => patch({ prospectName: e.target.value })} placeholder="Marlow & Finch Bookshop" />
        </FieldGroup>
        <FieldGroup label="Email">
          <Input
            type="email"
            icon={<Mail className="w-4 h-4" />}
            value={s?.prospectEmail ?? ""}
            onChange={(e) => patch({ prospectEmail: e.target.value })}
            placeholder="ops@marlowfinch.com"
          />
        </FieldGroup>
      </div>

      <Card className="p-4 bg-amber-50/40 border-amber-200 space-y-2">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-amber-800 inline-flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5" /> Compliance gates
        </div>
        <CheckRow label="TCPA consent on file" ok />
        <CheckRow label="Marketing opt-in (CAN-SPAM)" ok />
        <CheckRow label="State privacy disclosures (CCPA · VCDPA)" ok />
        <CheckRow label="Do-Not-Call registry scrub" ok />
        <div className="text-[11px] text-amber-900 pt-1">
          In production these hit Consenthub / Twilio Verify / DNC registries. Demo assumes all pass.
        </div>
      </Card>
    </div>
  );
}

function CheckRow({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      {ok ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 text-rose-600" />}
      <span className={ok ? "text-ink" : "text-rose-700"}>{label}</span>
    </div>
  );
}

/* ---------------- Step 3: Eligibility ---------------- */

function StepEligibility({ s, patch }: { s: Submission | undefined; patch: (p: Partial<Submission>) => void }) {
  return (
    <div className="grid md:grid-cols-[1.2fr_1fr] gap-5">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <FieldGroup label="Line of business">
            <select className="qi-input" value={s?.lob ?? "Commercial Property"} onChange={(e) => patch({ lob: e.target.value as LoB })}>
              {LOBS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </FieldGroup>
          <FieldGroup label="State">
            <Input value={s?.state ?? ""} maxLength={2} onChange={(e) => patch({ state: e.target.value.toUpperCase() })} placeholder="TX" />
          </FieldGroup>
        </div>

        <FieldGroup label="ZIP / Postal">
          <Input value={s?.zip ?? ""} maxLength={5} onChange={(e) => patch({ zip: e.target.value })} placeholder="78205" />
        </FieldGroup>

        {(s?.lob === "Commercial Property" || s?.lob === "General Liability" || s?.lob === "Workers' Comp") && (
          <FieldGroup label="Class code" hint="e.g. ISO/NCCI class — CGL 12842 Books / stationery retail">
            <Input value={s?.classCode ?? ""} onChange={(e) => patch({ classCode: e.target.value })} placeholder="CGL 12842" />
          </FieldGroup>
        )}

        {(s?.lob === "Commercial Property" || s?.lob === "Homeowners") && (
          <FieldGroup label="Total Insured Value (USD)">
            <Input type="number" value={s?.tivUsd ?? 0} onChange={(e) => patch({ tivUsd: Number(e.target.value) })} />
          </FieldGroup>
        )}
      </div>

      <Card className="p-4 bg-brand-50/40 border-brand-100 space-y-2">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-brand-700 inline-flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5" /> Eligibility checks
        </div>
        <CheckRow label="OFAC sanctions screen — prospect name" ok />
        <CheckRow label="Sanctions list — beneficial owners" ok />
        <CheckRow label={`Carrier licensed in ${s?.state || "state"}`} ok />
        <CheckRow label={`${s?.lob ?? "LoB"} on carrier's appetite`} ok />
        <CheckRow label="No prior cancellation for fraud" ok />
        <div className="text-[11px] text-brand-800 pt-1">
          Production checks hit OFAC SDN, state DOI licence DB, and the carrier's appetite rules.
        </div>
      </Card>
    </div>
  );
}

/* ---------------- Step 4: Prefill ---------------- */

function StepPrefill({ s, runPrefill }: { s: Submission | undefined; runPrefill: () => void }) {
  const prefill = s?.prefill;
  const lob = s?.lob ?? "Commercial Property";
  return (
    <div className="grid md:grid-cols-[1fr_1.1fr] gap-5">
      <div className="space-y-3">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Data sources we'll pull</div>

        <SourceRow name="LexisNexis RiskView" desc="Credit tier (where allowed), prior policy history." />
        {lob === "Personal Auto" && <SourceRow name="MVR (state DMV)" desc="Licence, violations, accidents, convictions." />}
        <SourceRow name="CLUE" desc="5–7y prior claim history." />
        {(lob === "Commercial Property" || lob === "Homeowners") && (
          <>
            <SourceRow name="Verisk LightSpeed / ISO" desc="Property attributes — year built, roof, construction." />
            <SourceRow name="CoreLogic CAT scores" desc="Wind, hail, wildfire, flood zone rating." />
          </>
        )}
        {lob === "Cyber" && <SourceRow name="At-Bay / BitSight" desc="Hygiene signals — MFA, EDR, open ports." />}

        <Button className="w-full mt-3" variant={prefill ? "secondary" : "primary"} onClick={runPrefill}>
          <Database className="w-4 h-4" />
          {prefill ? "Re-run prefill" : "Run prefill"}
        </Button>
      </div>

      {!prefill ? (
        <Card className="p-8 text-center">
          <Database className="w-6 h-6 mx-auto text-ink-mute" />
          <div className="mt-2 text-ink font-semibold">Prefill not pulled yet</div>
          <div className="text-sm text-ink-soft mt-1">Click Run prefill to simulate a live pull.</div>
        </Card>
      ) : (
        <Card className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-ink inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Returned
            </div>
            <div className="text-[10px] text-ink-mute">{new Date(prefill.pulledAt).toLocaleString()}</div>
          </div>
          <KVGrid items={[
            { k: "CAT zone",          v: `Zone ${prefill.catZone}` },
            { k: "Prior losses (5y)", v: `${prefill.clueLosses} reported` },
            ...(lob === "Personal Auto" ? [{ k: "MVR hits", v: `${prefill.mvrHits ?? 0}` }] : []),
            { k: "Credit tier",       v: prefill.creditTier ?? "A" },
            ...(prefill.sprinklered !== undefined ? [{ k: "Sprinklered", v: prefill.sprinklered ? "Yes (full)" : "No" }] : []),
            ...(prefill.propertyYearBuilt ? [{ k: "Year built", v: String(prefill.propertyYearBuilt) }] : []),
          ]} />
        </Card>
      )}
    </div>
  );
}

function SourceRow({ name, desc }: { name: string; desc: string }) {
  return (
    <div className="qi-card p-3 flex items-start gap-2.5">
      <span className="w-8 h-8 rounded-tile bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
        <Database className="w-3.5 h-3.5" />
      </span>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-ink">{name}</div>
        <div className="text-[11px] text-ink-mute">{desc}</div>
      </div>
    </div>
  );
}

/* ---------------- Step 5: Quote ---------------- */

function StepQuote({ s, generateQuote }: { s: Submission | undefined; generateQuote: () => void }) {
  const q = s?.quote;
  return (
    <div className="grid md:grid-cols-[1fr_1.2fr] gap-5">
      <div className="space-y-3">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Rating inputs (from prefill)</div>
        <KVGrid items={[
          { k: "LoB",          v: s?.lob ?? "—" },
          { k: "Risk address", v: `${s?.state ?? ""} · ${s?.zip ?? ""}` },
          ...(s?.classCode ? [{ k: "Class code", v: s.classCode }] : []),
          ...(s?.tivUsd ? [{ k: "TIV", v: fmtUsd(s.tivUsd) }] : []),
          { k: "CAT zone",     v: `Zone ${s?.prefill?.catZone ?? 1}` },
          { k: "Prior losses", v: `${s?.prefill?.clueLosses ?? 0} in 5y` },
          { k: "Credit tier",  v: s?.prefill?.creditTier ?? "—" },
          ...(s?.prefill?.sprinklered !== undefined ? [{ k: "Sprinklered", v: s.prefill.sprinklered ? "Yes" : "No" }] : []),
        ]} />
        <Button className="w-full" onClick={generateQuote} disabled={!s?.prefill}>
          <Sparkles className="w-4 h-4" />
          {q ? "Re-generate quote" : "Generate indicative quote"}
        </Button>
      </div>

      {q ? (
        <Card className="p-5 bg-gradient-to-br from-brand-50 to-white border-brand-200">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-brand-700">Indicative quote</div>
          <div className="mt-2 flex items-end justify-between">
            <div>
              <div className="text-4xl font-bold text-ink">{fmtUsd(q.indicativePremiumUsd)}</div>
              <div className="text-[11px] text-ink-soft">annual</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-ink-mute">Hit probability</div>
              <div className="text-xl font-bold text-brand-700">{q.hitProbabilityPct}%</div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-brand-100 space-y-1.5">
            <RateLine label="Base rate (LoB × exposure)" />
            <RateLine label={`× CAT factor (zone ${s?.prefill?.catZone ?? 1})`} />
            {s?.prefill?.clueLosses ? <RateLine label={`× Prior-loss multiplier (${s.prefill.clueLosses})`} /> : null}
            {s?.prefill?.creditTier && s.prefill.creditTier !== "A" && <RateLine label={`× Credit tier ${s.prefill.creditTier}`} />}
            {s?.prefill?.sprinklered === true && <RateLine label="− Sprinkler discount (6%)" />}
          </div>

          <div className="mt-4 pt-3 border-t border-brand-100 text-[11px] text-ink-mute">
            Submission <span className="font-semibold text-ink">{q.submissionId}</span> · generated {new Date(q.generatedAt).toLocaleTimeString()}
          </div>
        </Card>
      ) : (
        <Card className="p-8 text-center">
          <Sparkles className="w-6 h-6 mx-auto text-ink-mute" />
          <div className="mt-2 text-ink font-semibold">No quote yet</div>
          <div className="text-sm text-ink-soft mt-1">Click Generate to run the rating plan.</div>
        </Card>
      )}
    </div>
  );
}

function RateLine({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between text-[11px]">
      <span className="text-ink-soft">{label}</span>
      <span className="text-ink-mute">applied</span>
    </div>
  );
}
