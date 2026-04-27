"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, ArrowRight, Building2, CheckCircle2, FileText, Layers, Map, Mail,
  Phone, Plus, Shield, Sparkles, Users as UsersIcon, X, Globe,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SubStepper } from "@/components/flow/stages/SubStepper";
import { cn } from "@/lib/cn";
import type { CompanyType } from "@/lib/content/directory";

const SUBSTEPS = [
  { id: "type",       label: "Type" },
  { id: "company",    label: "Company" },
  { id: "coverage",   label: "Coverage" },
  { id: "appetite",   label: "Appetite" },
  { id: "compliance", label: "Compliance" },
  { id: "contact",    label: "Contact" },
  { id: "review",     label: "Review" },
];

const ALL_LOBS = [
  "Commercial Property", "General Liability", "Workers' Comp", "Commercial Auto",
  "Cyber", "D&O", "E&O", "Excess Liability", "Umbrella",
  "Personal Auto", "Homeowners", "Renters",
  "Marine", "Energy", "Surety", "Pet Insurance", "Reinsurance",
];

const ALL_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY",
];

type Form = {
  type: CompanyType | null;
  name: string;
  hq: string;
  founded: number | null;
  employees: string;
  website: string;
  description: string;
  amBest: string;
  gwpUsdBillions: number | null;
  lobs: string[];
  statesAll: boolean;
  states: string[];
  appetite: string;
  redFlags: string;
  channels: string[];
  ratesByApi: boolean;
  contactEmail: string;
  contactPhone: string;
  licensingConfirm: boolean;
  errorsConfirm: boolean;
  termsConfirm: boolean;
};

const EMPTY: Form = {
  type: null, name: "", hq: "", founded: null, employees: "", website: "", description: "",
  amBest: "", gwpUsdBillions: null,
  lobs: [], statesAll: false, states: [],
  appetite: "", redFlags: "",
  channels: [], ratesByApi: false,
  contactEmail: "", contactPhone: "",
  licensingConfirm: false, errorsConfirm: false, termsConfirm: false,
};

export default function Page() {
  const router = useRouter();
  const [sub, setSub] = useState(0);
  const [form, setForm] = useState<Form>(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  function patch<K extends keyof Form>(k: K, v: Form[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  const canGo = (i: number): boolean => {
    if (i <= sub) return true;
    if (!form.type) return false;
    if (i >= 2 && (!form.name || !form.hq)) return false;
    if (i >= 3 && form.lobs.length === 0) return false;
    if (i >= 4 && !form.appetite.trim()) return false;
    if (i >= 5 && !(form.licensingConfirm && form.errorsConfirm)) return false;
    if (i >= 6 && !form.contactEmail) return false;
    return true;
  };

  function submit() {
    if (!form.termsConfirm) return;
    setSubmitted(true);
    setTimeout(() => router.push("/directory"), 1800);
  }

  if (submitted) {
    return (
      <div className="min-h-[60vh] grid place-items-center px-6">
        <Card className="p-8 max-w-md w-full text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="mt-3 text-xl font-bold text-ink">Application submitted</h2>
          <p className="text-sm text-ink-soft mt-1">
            We've received {form.name || "your company"}'s onboarding request. Our partnerships team will review and reply within 5 business days.
          </p>
          <div className="mt-4 text-[11px] text-ink-mute">Redirecting to directory…</div>
        </Card>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/directory" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Back to directory
      </Link>

      <div>
        <div className="qi-chip mb-3">Marketing &amp; Distribution · Partner onboarding</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">List your company</h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          7 steps to onboard your carrier, broker, wholesaler, or MGA into the Qinsurance distribution network.
          Your appetite drives lead-matching for incoming submissions.
        </p>
      </div>

      <Card className="p-4 bg-brand-50/30 border-brand-100">
        <div className="overflow-x-auto"><div className="min-w-[560px]"><SubStepper steps={SUBSTEPS} currentIndex={sub} onJump={(i) => { if (canGo(i)) setSub(i); }} /></div></div>
      </Card>

      <Card className="p-6 md:p-7">
        {sub === 0 && <StepType form={form} patch={patch} />}
        {sub === 1 && <StepCompany form={form} patch={patch} />}
        {sub === 2 && <StepCoverage form={form} patch={patch} />}
        {sub === 3 && <StepAppetite form={form} patch={patch} />}
        {sub === 4 && <StepCompliance form={form} patch={patch} />}
        {sub === 5 && <StepContact form={form} patch={patch} />}
        {sub === 6 && <StepReview form={form} patch={patch} />}
      </Card>

      <div className="flex items-center justify-between">
        <Button variant="ghost" disabled={sub === 0} onClick={() => setSub((i) => Math.max(0, i - 1))}>
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        {sub < SUBSTEPS.length - 1 ? (
          <Button disabled={!canGo(sub + 1)} onClick={() => setSub((i) => Math.min(SUBSTEPS.length - 1, i + 1))}>
            Next: {SUBSTEPS[sub + 1].label} <ArrowRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button onClick={submit} disabled={!form.termsConfirm}>
            <CheckCircle2 className="w-4 h-4" /> Submit application
          </Button>
        )}
      </div>
    </div>
  );
}

/* ---------- Step 1: Type ---------- */

function StepType({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  const opts: { id: CompanyType; title: string; blurb: string; icon: React.ReactNode }[] = [
    { id: "CARRIER",    title: "Carrier",    blurb: "You hold the risk on your balance sheet.",                  icon: <Shield className="w-4 h-4" /> },
    { id: "BROKER",     title: "Broker",     blurb: "You represent the insured (retail or specialty).",          icon: <UsersIcon className="w-4 h-4" /> },
    { id: "WHOLESALER", title: "Wholesaler", blurb: "You place E&S / surplus-lines via retail brokers.",          icon: <Layers className="w-4 h-4" /> },
    { id: "MGA",        title: "MGA",        blurb: "You underwrite + bind under delegated authority.",          icon: <Building2 className="w-4 h-4" /> },
  ];
  return (
    <div>
      <FieldLabel label="What kind of company are you?" />
      <div className="grid sm:grid-cols-2 gap-3 mt-3">
        {opts.map((o) => {
          const active = form.type === o.id;
          return (
            <button
              key={o.id}
              onClick={() => patch("type", o.id)}
              className={cn(
                "rounded-card border p-4 text-left transition flex items-start gap-3",
                active ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-200" : "border-ink-line hover:border-brand-300",
              )}
            >
              <span className="w-10 h-10 rounded-tile bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">{o.icon}</span>
              <div>
                <div className="text-sm font-bold text-ink">{o.title}</div>
                <div className="text-[11px] text-ink-soft mt-0.5 leading-snug">{o.blurb}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Step 2: Company ---------- */

function StepCompany({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <FieldGroup label="Company name">
        <Input value={form.name} onChange={(e) => patch("name", e.target.value)} placeholder="Acme Insurance Group" />
      </FieldGroup>
      <FieldGroup label="HQ (city, state)">
        <Input value={form.hq} onChange={(e) => patch("hq", e.target.value)} placeholder="Austin, TX" />
      </FieldGroup>
      <FieldGroup label="Founded year">
        <Input type="number" min={1850} max={new Date().getFullYear()} value={form.founded ?? ""} onChange={(e) => patch("founded", e.target.value ? Number(e.target.value) : null)} />
      </FieldGroup>
      <FieldGroup label="Employees">
        <Input value={form.employees} onChange={(e) => patch("employees", e.target.value)} placeholder="e.g. 1,200" />
      </FieldGroup>
      <FieldGroup label="Website" className="md:col-span-2">
        <Input icon={<Globe className="w-4 h-4" />} value={form.website} onChange={(e) => patch("website", e.target.value)} placeholder="https://acmeinsurance.com" />
      </FieldGroup>
      <FieldGroup label="Description" className="md:col-span-2">
        <textarea
          value={form.description}
          onChange={(e) => patch("description", e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-ink-line bg-white p-3 text-sm focus:outline-none focus:border-brand-500 focus:shadow-ring"
          placeholder="One paragraph — what you do, who for, where you play."
        />
      </FieldGroup>
      {form.type === "CARRIER" && (
        <>
          <FieldGroup label="AM Best rating">
            <select className="qi-input" value={form.amBest} onChange={(e) => patch("amBest", e.target.value)}>
              <option value="">Select…</option>
              {["A++","A+","A","A-","B++","B+","B","Not rated"].map((x) => <option key={x} value={x}>{x}</option>)}
            </select>
          </FieldGroup>
          <FieldGroup label="US GWP ($B)">
            <Input type="number" step="0.1" value={form.gwpUsdBillions ?? ""} onChange={(e) => patch("gwpUsdBillions", e.target.value ? Number(e.target.value) : null)} />
          </FieldGroup>
        </>
      )}
    </div>
  );
}

/* ---------- Step 3: Coverage ---------- */

function StepCoverage({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  function toggleLob(l: string) {
    patch("lobs", form.lobs.includes(l) ? form.lobs.filter((x) => x !== l) : [...form.lobs, l]);
  }
  function toggleState(s: string) {
    patch("states", form.states.includes(s) ? form.states.filter((x) => x !== s) : [...form.states, s]);
  }
  function toggleChannel(ch: string) {
    patch("channels", form.channels.includes(ch) ? form.channels.filter((x) => x !== ch) : [...form.channels, ch]);
  }
  return (
    <div className="space-y-6">
      <div>
        <FieldLabel label="Lines of business you write / place" />
        <div className="mt-3 flex flex-wrap gap-2">
          {ALL_LOBS.map((l) => {
            const active = form.lobs.includes(l);
            return (
              <button
                key={l}
                onClick={() => toggleLob(l)}
                className={cn(
                  "h-8 px-3 rounded-full text-[11px] font-semibold border transition",
                  active ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
                )}
              >
                {l}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <FieldLabel label="States" />
        <label className="mt-2 inline-flex items-center gap-2 text-sm">
          <input type="checkbox" className="accent-brand-600" checked={form.statesAll} onChange={(e) => patch("statesAll", e.target.checked)} />
          Licensed in all 50 states
        </label>
        {!form.statesAll && (
          <div className="mt-3 grid grid-cols-10 gap-1">
            {ALL_STATES.map((s) => {
              const active = form.states.includes(s);
              return (
                <button
                  key={s}
                  onClick={() => toggleState(s)}
                  className={cn(
                    "h-8 rounded text-[10px] font-bold border transition",
                    active ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
                  )}
                >
                  {s}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div>
        <FieldLabel label="Channels you serve" />
        <div className="mt-3 flex flex-wrap gap-2">
          {["Independent agent", "Captive agent", "Broker", "Direct", "Embedded"].map((ch) => {
            const active = form.channels.includes(ch);
            return (
              <button
                key={ch}
                onClick={() => toggleChannel(ch)}
                className={cn(
                  "h-8 px-3 rounded-full text-[11px] font-semibold border transition",
                  active ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
                )}
              >
                {ch}
              </button>
            );
          })}
        </div>
      </div>

      <label className="inline-flex items-center gap-2 text-sm text-ink">
        <input type="checkbox" className="accent-brand-600" checked={form.ratesByApi} onChange={(e) => patch("ratesByApi", e.target.checked)} />
        Quote API available for partners
      </label>
    </div>
  );
}

/* ---------- Step 4: Appetite ---------- */

function StepAppetite({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  return (
    <div className="space-y-4">
      <FieldGroup label="In-appetite (what you say YES to)" hint="One per line — be specific. Class codes, TIV ranges, geographies.">
        <textarea
          value={form.appetite}
          onChange={(e) => patch("appetite", e.target.value)}
          rows={6}
          className="w-full rounded-lg border border-ink-line bg-white p-3 text-sm focus:outline-none focus:border-brand-500 focus:shadow-ring"
          placeholder={"Property TIV $250k–$10M\n<2 prior losses in 5y\nFull sprinkler protection on >$2M TIV"}
        />
      </FieldGroup>
      <FieldGroup label="Outside appetite (what you decline)" hint="One per line.">
        <textarea
          value={form.redFlags}
          onChange={(e) => patch("redFlags", e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-ink-line bg-white p-3 text-sm focus:outline-none focus:border-brand-500 focus:shadow-ring"
          placeholder={"Habitational over 4 stories\nWood-frame restaurants"}
        />
      </FieldGroup>
    </div>
  );
}

/* ---------- Step 5: Compliance ---------- */

function StepCompliance({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  return (
    <div className="space-y-4">
      <Confirm
        label="State licensing on file"
        sub="We'll cross-check NAIC NIPR for your active state licences before publishing."
        checked={form.licensingConfirm}
        onChange={(v) => patch("licensingConfirm", v)}
      />
      <Confirm
        label="E&O insurance current"
        sub="Brokers / MGAs need active E&O. Carriers self-attest."
        checked={form.errorsConfirm}
        onChange={(v) => patch("errorsConfirm", v)}
      />
      <Card className="p-4 bg-amber-50/40 border-amber-200 text-[11px] text-amber-900">
        Your appetite + licensing data feed Qinsurance's lead-match recommendation. We don't share contacts publicly without your consent.
      </Card>
    </div>
  );
}

function Confirm({ label, sub, checked, onChange }: { label: string; sub: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={cn(
        "w-full rounded-card border p-4 flex items-start gap-3 transition text-left",
        checked ? "bg-emerald-50 border-emerald-200" : "bg-white border-ink-line hover:border-brand-300",
      )}
    >
      <span className={cn(
        "w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5",
        checked ? "bg-emerald-600 border-emerald-600" : "border-ink-line bg-white",
      )}>
        {checked && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
      </span>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-ink">{label}</div>
        <div className="text-[11px] text-ink-soft mt-0.5">{sub}</div>
      </div>
    </button>
  );
}

/* ---------- Step 6: Contact ---------- */

function StepContact({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <FieldGroup label="Submissions email">
        <Input
          icon={<Mail className="w-4 h-4" />}
          type="email"
          value={form.contactEmail}
          onChange={(e) => patch("contactEmail", e.target.value)}
          placeholder="submissions@acmeinsurance.com"
        />
      </FieldGroup>
      <FieldGroup label="Phone (optional)">
        <Input
          icon={<Phone className="w-4 h-4" />}
          value={form.contactPhone}
          onChange={(e) => patch("contactPhone", e.target.value)}
          placeholder="+1 (555) 555-0123"
        />
      </FieldGroup>
    </div>
  );
}

/* ---------- Step 7: Review ---------- */

function StepReview({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  const summary = useMemo(() => ([
    { k: "Type",     v: form.type ?? "—" },
    { k: "Name",     v: form.name || "—" },
    { k: "HQ",       v: form.hq || "—" },
    { k: "Founded",  v: form.founded ? String(form.founded) : "—" },
    { k: "LoBs",     v: form.lobs.length ? form.lobs.join(", ") : "—" },
    { k: "States",   v: form.statesAll ? "All 50" : (form.states.length ? form.states.join(", ") : "—") },
    { k: "Channels", v: form.channels.length ? form.channels.join(", ") : "—" },
    { k: "Quote API",v: form.ratesByApi ? "Yes" : "No" },
    { k: "Email",    v: form.contactEmail || "—" },
  ]), [form]);

  return (
    <div className="space-y-5">
      <div>
        <FieldLabel label="Summary" />
        <div className="mt-3 grid sm:grid-cols-2 gap-2">
          {summary.map((it) => (
            <div key={it.k} className="qi-card p-3">
              <div className="text-[10px] uppercase tracking-wider text-ink-mute font-semibold">{it.k}</div>
              <div className="mt-1 text-sm font-semibold text-ink break-words">{it.v}</div>
            </div>
          ))}
        </div>
      </div>

      <Confirm
        label="I confirm the above is accurate, and I'm authorised to onboard this company."
        sub="By submitting you agree to Qinsurance's partner terms (mock — local demo only)."
        checked={form.termsConfirm}
        onChange={(v) => patch("termsConfirm", v)}
      />
    </div>
  );
}

/* ---------- Helpers ---------- */

function FieldLabel({ label }: { label: string }) {
  return <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">{label}</div>;
}
function FieldGroup({ label, hint, children, className }: { label: string; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <FieldLabel label={label} />
      <div className="mt-1.5">{children}</div>
      {hint && <div className="mt-1 text-[11px] text-ink-mute">{hint}</div>}
    </label>
  );
}
