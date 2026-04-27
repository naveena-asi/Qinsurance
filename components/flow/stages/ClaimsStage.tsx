"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle, Camera, ArrowRight, ArrowLeft, CheckCircle2, XCircle,
  Phone, ShieldCheck, Gauge, Wallet, UserCheck, Search, Handshake, FileCheck2, Send,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { StageFrame, fmtUsd, FieldGroup, KVGrid } from "./StageFrame";
import { SubStepper } from "./SubStepper";
import { usePolicyRun, type Claim } from "@/lib/policy-run";
import { cn } from "@/lib/cn";

const SUBSTEPS = [
  { id: "fnol",      label: "FNOL" },
  { id: "coverage",  label: "Coverage" },
  { id: "triage",    label: "Triage" },
  { id: "reserve",   label: "Reserve" },
  { id: "assign",    label: "Assign" },
  { id: "settle",    label: "Settle" },
  { id: "close",     label: "Close" },
];

const LOSS_TYPES: Claim["lossType"][] = ["Hail", "Water", "Theft", "Fire", "Collision", "Liability", "Cyber", "Other"];

const ADJUSTERS = [
  { id: "a1", name: "Priya Raman",  role: "Senior property adjuster",  loc: "Austin, TX" },
  { id: "a2", name: "Marcus Lin",   role: "CAT team lead",              loc: "Dallas, TX" },
  { id: "a3", name: "Snapsheet",    role: "Virtual claims vendor",      loc: "Remote" },
];

function severityFor(lossType: Claim["lossType"], photos: number, description: string): Claim["severity"] {
  const kw = (description || "").toLowerCase();
  if (kw.match(/total|destroyed|major|severe|fire|flood/)) return "Heavy";
  if (photos >= 6 || lossType === "Fire" || lossType === "Liability") return "Heavy";
  if (photos >= 3 || lossType === "Hail" || lossType === "Collision") return "Moderate";
  return "Light";
}

function initialReserveFor(lossType: Claim["lossType"], sev: Claim["severity"]): number {
  const base = {
    Hail: 18000, Water: 9500, Theft: 6500, Fire: 120000, Collision: 7500,
    Liability: 45000, Cyber: 80000, Other: 5000,
  }[lossType];
  const mul = sev === "Heavy" ? 1.8 : sev === "Moderate" ? 1 : 0.6;
  return Math.round(base * mul);
}

type Props = { onAdvance?: () => void };

export function ClaimsStage({ onAdvance }: Props) {
  const policy   = usePolicyRun((s) => s.policies.find((p) => p.id === s.currentPolicyId));
  const fileFnol = usePolicyRun((s) => s.fileFnol);
  const adjust   = usePolicyRun((s) => s.adjustReserve);
  const close    = usePolicyRun((s) => s.closeClaim);

  const issued = policy?.issued;
  const claim = policy?.claim;

  const [sub, setSub] = useState(0);
  const [lossType, setLossType] = useState<Claim["lossType"]>("Hail");
  const [lossDate, setLossDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState(0);
  const [reporter, setReporter] = useState<"Insured" | "Agent" | "Third party">("Insured");
  const [assignedAdjusterId, setAssignedAdjusterId] = useState<string | null>(null);
  const [investigationDone, setInvestigationDone] = useState(false);

  const ai = useMemo(() => {
    const sev = severityFor(lossType, photos, description);
    const init = initialReserveFor(lossType, sev);
    const fraudBase = /suspicious|friend|night|alone|second time/.test(description.toLowerCase()) ? 0.35 : 0.04;
    const fraud = Math.min(0.85, fraudBase + (photos === 0 ? 0.15 : 0));
    return { severity: sev, initialReserve: init, fraudScore: fraud };
  }, [lossType, description, photos]);

  const canAdvance = (i: number) => {
    if (i <= sub) return true;
    if (!claim && i > 0) return false;          // need FNOL first
    return true;
  };

  if (!issued) {
    return (
      <StageFrame order={5} title="Claims" icon={AlertTriangle}>
        <Card className="p-6 text-center">
          <div className="text-ink font-semibold">No policy in force</div>
          <div className="text-sm text-ink-soft mt-1">Issue the policy in stage 3 first.</div>
        </Card>
      </StageFrame>
    );
  }

  function submitFnol() {
    fileFnol({
      lossType, lossDate: new Date(lossDate).toISOString(), description, photos,
      severity: ai.severity, fraudScore: ai.fraudScore,
      initialReserveUsd: ai.initialReserve,
    });
    setSub(1);
  }

  return (
    <StageFrame order={5} title="Claims" icon={AlertTriangle} subtitle="FNOL → coverage → triage → reserve → assignment → settlement → close. 7 screens.">
      <div className="rounded-card bg-brand-50/30 border border-brand-100 p-4 mb-5 overflow-x-auto">
        <div className="min-w-[560px]">
          <SubStepper steps={SUBSTEPS} currentIndex={sub} onJump={(i) => { if (canAdvance(i)) setSub(i); }} />
        </div>
      </div>

      {sub === 0 && (
        <FnolStep
          lossType={lossType} setLossType={setLossType}
          lossDate={lossDate} setLossDate={setLossDate}
          description={description} setDescription={setDescription}
          photos={photos} setPhotos={setPhotos}
          reporter={reporter} setReporter={setReporter}
          ai={ai}
          onSubmit={submitFnol}
          existing={claim}
        />
      )}
      {sub === 1 && claim && <CoverageStep claim={claim} policy={policy!} />}
      {sub === 2 && claim && <TriageStep claim={claim} />}
      {sub === 3 && claim && <ReserveStep claim={claim} onAdjust={adjust} />}
      {sub === 4 && claim && (
        <AssignStep assigned={assignedAdjusterId} onAssign={setAssignedAdjusterId} />
      )}
      {sub === 5 && claim && (
        <SettleStep
          claim={claim}
          investigationDone={investigationDone}
          setInvestigationDone={setInvestigationDone}
          onClose={(o) => close(o)}
        />
      )}
      {sub === 6 && claim && <CloseStep claim={claim} onAdvance={onAdvance} />}

      <div className="mt-6 pt-5 border-t border-brand-100 flex items-center justify-between">
        <Button variant="ghost" disabled={sub === 0} onClick={() => setSub((i) => Math.max(0, i - 1))}>
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        {sub < SUBSTEPS.length - 1 && (
          <Button
            disabled={!claim || (sub === 4 && !assignedAdjusterId) || (sub === 5 && !investigationDone)}
            onClick={() => setSub((i) => Math.min(SUBSTEPS.length - 1, i + 1))}
          >
            Next: {SUBSTEPS[sub + 1].label} <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </StageFrame>
  );
}

/* ---------------- Step 1: FNOL ---------------- */

function FnolStep({
  lossType, setLossType, lossDate, setLossDate, description, setDescription,
  photos, setPhotos, reporter, setReporter, ai, onSubmit, existing,
}: {
  lossType: Claim["lossType"]; setLossType: (v: Claim["lossType"]) => void;
  lossDate: string; setLossDate: (v: string) => void;
  description: string; setDescription: (v: string) => void;
  photos: number; setPhotos: (v: number) => void;
  reporter: "Insured" | "Agent" | "Third party"; setReporter: (v: "Insured" | "Agent" | "Third party") => void;
  ai: { severity: Claim["severity"]; initialReserve: number; fraudScore: number };
  onSubmit: () => void;
  existing?: Claim;
}) {
  if (existing) {
    return (
      <Card className="p-5 bg-emerald-50/40 border-emerald-200">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-1" />
          <div className="flex-1">
            <div className="font-semibold text-emerald-900">FNOL filed — {existing.claimNumber}</div>
            <div className="text-xs text-emerald-800 mt-0.5">
              {existing.lossType} · {existing.severity} severity · fraud score {existing.fraudScore.toFixed(2)}
            </div>
          </div>
          <div className="text-[11px] text-ink-mute">{new Date(existing.openedAt).toLocaleString()}</div>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid md:grid-cols-[1.1fr_1fr] gap-5">
      <div className="space-y-4">
        <FieldGroup label="Reported by">
          <div className="grid grid-cols-3 gap-2">
            {(["Insured", "Agent", "Third party"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setReporter(r)}
                className={cn(
                  "h-10 rounded-full text-[11px] font-semibold border transition flex items-center justify-center gap-1.5",
                  reporter === r ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
                )}
              >
                {r === "Insured" ? <UserCheck className="w-3.5 h-3.5" /> : r === "Agent" ? <Phone className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
                {r}
              </button>
            ))}
          </div>
        </FieldGroup>

        <FieldGroup label="Loss type">
          <div className="grid grid-cols-4 gap-2">
            {LOSS_TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setLossType(t)}
                className={cn(
                  "h-9 rounded-full text-[11px] font-semibold border transition",
                  lossType === t ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </FieldGroup>

        <FieldGroup label="Loss date">
          <Input type="date" value={lossDate} onChange={(e) => setLossDate(e.target.value)} />
        </FieldGroup>

        <FieldGroup label="Description">
          <textarea
            className="w-full rounded-lg border border-ink-line bg-white p-3 text-sm focus:outline-none focus:border-brand-500 focus:shadow-ring min-h-[100px] resize-y"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description — what, where, when, any witnesses, any prior damage."
          />
        </FieldGroup>

        <FieldGroup label="Photos uploaded">
          <div className="flex items-center gap-2">
            {[0, 2, 4, 6, 8, 12].map((n) => (
              <button
                key={n}
                onClick={() => setPhotos(n)}
                className={cn(
                  "h-8 w-10 rounded-full text-[11px] font-semibold border transition",
                  photos === n ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
                )}
              >
                {n}
              </button>
            ))}
            <Camera className="w-4 h-4 text-ink-mute ml-1" />
            <span className="text-[11px] text-ink-mute">(mock)</span>
          </div>
        </FieldGroup>

        <Button className="w-full" onClick={onSubmit}>
          Submit FNOL <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-3">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">AI triage · preview</div>
        <Card className="p-4">
          <KVGrid items={[
            { k: "AI severity",     v: ai.severity },
            { k: "Fraud score",     v: ai.fraudScore.toFixed(2) },
            { k: "Auto-reserve",    v: fmtUsd(ai.initialReserve) },
            { k: "SIU routing?",    v: ai.fraudScore > 0.3 ? "Yes — to SIU" : "No — STP" },
          ]} />
          <div className="mt-3 text-[11px] text-ink-mute">
            Tractable-style severity (loss type + description + photo count) and Shift-style fraud score are computed the moment you hit submit.
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------- Step 2: Coverage ---------------- */

function CoverageStep({ claim, policy }: { claim: Claim; policy: NonNullable<ReturnType<typeof pol>> }) {
  const submission = policy.submission;
  const u = policy.underwrite;
  const lobCovers = !!submission && !!u;
  const policyInForce = !!policy.issued && new Date(claim.lossDate) >= new Date(policy.issued.effectiveDate);
  const exclusionsHit = u?.endorsements.includes("CP-17-28") && claim.lossType === "Water";

  return (
    <div className="grid md:grid-cols-[1.1fr_1fr] gap-5">
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" /> Coverage verification
        </div>
        <div className="mt-3 space-y-2 text-sm">
          <CoverRow label={`Policy ${policy.issued?.policyNumber ?? ""} in force on ${new Date(claim.lossDate).toDateString()}`} ok={policyInForce} />
          <CoverRow label={`${submission?.lob ?? "LoB"} covers this loss type (${claim.lossType})`} ok={!!lobCovers} />
          <CoverRow label={`No exclusion endorsement applies`} ok={!exclusionsHit} />
          <CoverRow label="Premium current (billed)" ok={!!policy.billing?.installments.some((i) => i.paidAt)} />
          <CoverRow label="Insurable interest on record" ok />
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Policy terms</div>
        <KVGrid items={[
          { k: "Policy #", v: policy.issued?.policyNumber ?? "—" },
          { k: "Effective", v: policy.issued ? new Date(policy.issued.effectiveDate).toDateString() : "—" },
          { k: "Term", v: policy.issued ? `${policy.issued.termMonths} months` : "—" },
          { k: "Coverage", v: submission?.lob ?? "—" },
          { k: "Endorsements", v: u?.endorsements.join(", ") || "none" },
          { k: "Premium", v: fmtUsd(u?.finalPremiumUsd ?? 0) },
        ]} />
      </Card>
    </div>
  );
}

function CoverRow({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div className="flex items-start gap-2">
      {ok ? <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> : <XCircle className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />}
      <span className={ok ? "text-ink" : "text-rose-700"}>{label}</span>
    </div>
  );
}

function pol() {
  return usePolicyRun.getState().policies.find((p) => p.id === usePolicyRun.getState().currentPolicyId);
}

/* ---------------- Step 3: Triage ---------------- */

function TriageStep({ claim }: { claim: Claim }) {
  return (
    <div className="grid md:grid-cols-3 gap-3">
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
          <Gauge className="w-3.5 h-3.5" /> Severity (Tractable)
        </div>
        <div className="mt-1 text-2xl font-bold text-ink">{claim.severity}</div>
        <div className="mt-2 h-2 rounded-full bg-ink-line/60 overflow-hidden">
          <div className={cn(
            "h-full rounded-full",
            claim.severity === "Light" && "w-1/3 bg-emerald-400",
            claim.severity === "Moderate" && "w-2/3 bg-amber-400",
            claim.severity === "Heavy" && "w-full bg-rose-500",
          )} />
        </div>
        <div className="text-[11px] text-ink-soft mt-2">Drives reserve tier and routing priority.</div>
      </Card>

      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5" /> Fraud score (Shift)
        </div>
        <div className="mt-1 text-2xl font-bold text-ink tabular-nums">{claim.fraudScore.toFixed(2)}</div>
        <div className="mt-2 h-2 rounded-full bg-ink-line/60 overflow-hidden">
          <div style={{ width: `${claim.fraudScore * 100}%`, background: claim.fraudScore > 0.3 ? "#DC2626" : "#10B981" }} className="h-full rounded-full" />
        </div>
        <div className="text-[11px] text-ink-soft mt-2">
          {claim.fraudScore > 0.3 ? "Above threshold — route to SIU." : "Below threshold — straight-through."}
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Routing</div>
        <div className="mt-1 text-sm font-semibold text-ink">
          {claim.severity === "Heavy" ? "Complex desk (senior adjuster)" : claim.fraudScore > 0.3 ? "SIU investigation" : "Straight-through (vendor network)"}
        </div>
        <div className="mt-3 text-[11px] text-ink-mute">
          Complexity × fraud × severity × LoB sets the routing queue. Complex losses get a named adjuster; straight-through routes to vendor networks (Snapsheet, etc.).
        </div>
      </Card>
    </div>
  );
}

/* ---------------- Step 4: Reserve ---------------- */

function ReserveStep({ claim, onAdjust }: { claim: Claim; onAdjust: (v: number) => void }) {
  return (
    <div className="grid md:grid-cols-[1fr_1fr] gap-4">
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
          <Wallet className="w-3.5 h-3.5" /> Current reserve
        </div>
        <div className="mt-2 text-4xl font-bold text-ink tabular-nums">{fmtUsd(claim.currentReserveUsd)}</div>
        <div className="text-[11px] text-ink-mute mt-0.5">Initial set at {fmtUsd(claim.initialReserveUsd)}</div>
        <input
          type="range"
          min={0}
          max={Math.max(claim.initialReserveUsd * 3, 100000)}
          step={500}
          value={claim.currentReserveUsd}
          onChange={(e) => onAdjust(Number(e.target.value))}
          className="w-full accent-brand-600 mt-4"
        />
        <div className="flex items-center justify-between text-[10px] text-ink-mute">
          <span>$0</span><span>{fmtUsd(claim.initialReserveUsd)} initial</span><span>3×</span>
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Reserving notes</div>
        <ul className="mt-3 space-y-2 text-sm text-ink">
          <li>Initial reserve set by severity + LoB base ({claim.lossType}, {claim.severity}).</li>
          <li>Adjusters tune as investigation yields estimates (contractor quotes, expert reports).</li>
          <li>Case reserves are supplemented by IBNR — claims that happened but haven't been reported.</li>
          <li>Reserve changes feed directly into Schedule P and loss development triangles.</li>
        </ul>
      </Card>
    </div>
  );
}

/* ---------------- Step 5: Assign ---------------- */

function AssignStep({ assigned, onAssign }: { assigned: string | null; onAssign: (id: string) => void }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3 inline-flex items-center gap-1.5">
        <UserCheck className="w-3.5 h-3.5" /> Assign an adjuster or vendor
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        {ADJUSTERS.map((a) => {
          const active = assigned === a.id;
          return (
            <button
              key={a.id}
              onClick={() => onAssign(a.id)}
              className={cn(
                "rounded-card border p-4 text-left transition",
                active ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-200" : "border-ink-line hover:border-brand-300",
              )}
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
                  style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
                >
                  {a.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink truncate">{a.name}</div>
                  <div className="text-[11px] text-ink-mute truncate">{a.role}</div>
                </div>
              </div>
              <div className="mt-3 text-[11px] text-ink-mute">{a.loc}</div>
              {active && (
                <div className="mt-3 text-[11px] font-semibold text-brand-700 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Assigned
                </div>
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-4 text-[11px] text-ink-mute">
        Heavy-severity claims route to senior adjusters; straight-through claims route to vendor networks like Snapsheet.
      </div>
    </div>
  );
}

/* ---------------- Step 6: Settle ---------------- */

function SettleStep({
  claim, investigationDone, setInvestigationDone, onClose,
}: {
  claim: Claim;
  investigationDone: boolean;
  setInvestigationDone: (v: boolean) => void;
  onClose: (o: "Closed" | "Denied") => void;
}) {
  const items = [
    { id: "scene",    label: "Scene photos verified",       on: claim.photos >= 2 },
    { id: "recorded", label: "Recorded statement taken",     on: claim.severity !== "Light" },
    { id: "expert",   label: "Expert report (engineer / forensic)", on: claim.severity === "Heavy" },
    { id: "siu",      label: "SIU review",                   on: claim.fraudScore > 0.3 },
    { id: "quotes",   label: "Contractor quotes received",   on: true },
    { id: "subro",    label: "Subrogation target identified", on: claim.lossType === "Collision" || claim.lossType === "Liability" },
  ];
  return (
    <div className="space-y-5">
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
          <Handshake className="w-3.5 h-3.5" /> Investigation checklist
        </div>
        <div className="mt-3 grid md:grid-cols-2 gap-1.5">
          {items.map((it) => (
            <div key={it.id} className="flex items-center gap-2 text-sm">
              {it.on ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <span className="w-4 h-4 rounded-full border border-ink-line" />}
              <span className={it.on ? "text-ink" : "text-ink-mute"}>{it.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <button
            onClick={() => setInvestigationDone(!investigationDone)}
            className={cn(
              "h-9 px-4 rounded-full text-xs font-semibold border transition",
              investigationDone ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
            )}
          >
            {investigationDone ? "✓ Investigation complete" : "Mark investigation complete"}
          </button>
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Settlement decision</div>
        <div className="mt-3 text-sm text-ink-soft">
          Approve triggers payment disbursement in the next stage. Deny closes the claim without payment (insured can appeal or litigate).
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Button variant="secondary" className="flex-1" onClick={() => onClose("Denied")} disabled={!investigationDone}>
            <XCircle className="w-4 h-4" /> Deny
          </Button>
          <Button className="flex-1" onClick={() => onClose("Closed")} disabled={!investigationDone}>
            <CheckCircle2 className="w-4 h-4" /> Approve settlement
          </Button>
        </div>
      </Card>
    </div>
  );
}

/* ---------------- Step 7: Close ---------------- */

function CloseStep({ claim, onAdvance }: { claim: Claim; onAdvance?: () => void }) {
  return (
    <div className="space-y-5">
      <div className={cn(
        "rounded-xl border p-4 flex items-center gap-3",
        claim.status === "Closed" ? "bg-emerald-50 border-emerald-200 text-emerald-900" :
        claim.status === "Denied" ? "bg-rose-50 border-rose-200 text-rose-900" :
        "bg-amber-50 border-amber-200 text-amber-900",
      )}>
        {claim.status === "Closed" ? <CheckCircle2 className="w-5 h-5" /> : claim.status === "Denied" ? <XCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
        <div className="flex-1">
          <div className="font-semibold">
            {claim.status === "Closed" ? `Claim ${claim.claimNumber} approved` :
             claim.status === "Denied"  ? `Claim ${claim.claimNumber} denied` :
             `Claim ${claim.claimNumber} still open`}
          </div>
          <div className="text-xs mt-0.5">
            {claim.status === "Closed"
              ? `Ready for payment of ${fmtUsd(claim.currentReserveUsd)} in the next stage.`
              : claim.status === "Denied"
              ? "Insured will receive denial letter with appeal instructions."
              : "Complete settlement in the previous step."}
          </div>
        </div>
      </div>

      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
          <FileCheck2 className="w-3.5 h-3.5" /> Close-file package
        </div>
        <ul className="mt-3 space-y-1.5 text-sm text-ink">
          <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5" /> Claim notes + investigation summary</li>
          <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5" /> Photos, recorded statements, expert reports attached</li>
          <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5" /> Reserve history + final disposition</li>
          <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5" /> Subrogation flag + salvage disposition</li>
          <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5" /> Release form signed</li>
        </ul>
      </Card>

      <div className="flex items-center justify-end">
        <Button onClick={onAdvance} disabled={claim.status !== "Closed"}>
          <Send className="w-4 h-4" /> Disburse payment <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
