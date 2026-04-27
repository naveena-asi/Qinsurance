"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Plus, X, Building2, Layers, Shield, FileText } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SubStepper } from "@/components/flow/stages/SubStepper";
import { COMPANIES } from "@/lib/content/directory";
import { cn } from "@/lib/cn";

const SUBSTEPS = [
  { id: "basics",    label: "Basics" },
  { id: "market",    label: "Target market" },
  { id: "carrier",   label: "Carrier paper" },
  { id: "reins",     label: "Reinsurance" },
  { id: "uw",        label: "UW rules" },
  { id: "review",    label: "Review" },
];

const LOBS = ["Cyber", "Commercial Auto", "Pet Insurance", "Equine", "Commercial Property", "General Liability", "Workers' Comp", "Specialty"];
const REINSURERS = ["Ironwood Re", "Munich Re", "Swiss Re", "Hannover Re", "GenRe", "Lloyd's syndicate", "Berkshire Hathaway Re"];

type Reins = { name: string; share: number };

type Form = {
  name: string;
  lob: string;
  targetMarket: string;
  states: string;
  fronting: { carrierId: string; cededPct: number; fee: number; capacity: number } | null;
  reinsurance: Reins[];
  uwGuidelines: string[];
  declines: string[];
  termsConfirm: boolean;
};

const EMPTY: Form = {
  name: "", lob: "Cyber", targetMarket: "", states: "All 50",
  fronting: null,
  reinsurance: [],
  uwGuidelines: [],
  declines: [],
  termsConfirm: false,
};

const FRONTING_CARRIERS = COMPANIES.filter((c) => c.type === "CARRIER");

export default function Page() {
  const router = useRouter();
  const [sub, setSub] = useState(0);
  const [form, setForm] = useState<Form>(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  function patch<K extends keyof Form>(k: K, v: Form[K]) { setForm((f) => ({ ...f, [k]: v })); }

  const canGo = (i: number): boolean => {
    if (i <= sub) return true;
    if (i >= 1 && (!form.name || !form.lob)) return false;
    if (i >= 2 && !form.targetMarket.trim()) return false;
    if (i >= 3 && !form.fronting) return false;
    if (i >= 4 && form.reinsurance.reduce((s, r) => s + r.share, 0) !== 100) return false;
    if (i >= 5 && form.uwGuidelines.length === 0) return false;
    return true;
  };

  function submit() {
    if (!form.termsConfirm) return;
    setSubmitted(true);
    setTimeout(() => router.push("/mga/programs"), 1700);
  }

  if (submitted) {
    return (
      <div className="min-h-[60vh] grid place-items-center px-6">
        <Card className="p-8 max-w-md w-full text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="mt-3 text-xl font-bold text-ink">Program submitted</h2>
          <p className="text-sm text-ink-soft mt-1">
            <b>{form.name}</b> sent to {form.fronting && COMPANIES.find((c) => c.id === form.fronting?.carrierId)?.name} for carrier paper review.
            Status: <b>Pending carrier</b>.
          </p>
          <div className="mt-4 text-[11px] text-ink-mute">Redirecting to programs…</div>
        </Card>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/mga/programs" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Back to programs
      </Link>

      <div>
        <div className="qi-chip mb-3">MGA · Create program</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Create a program</h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          6 steps to stand up a new program. The fronting carrier will review, then this program shows as
          <b> Pending carrier</b> until paper is granted.
        </p>
      </div>

      <Card className="p-4 bg-brand-50/30 border-brand-100">
        <div className="overflow-x-auto"><div className="min-w-[520px]"><SubStepper steps={SUBSTEPS} currentIndex={sub} onJump={(i) => { if (canGo(i)) setSub(i); }} /></div></div>
      </Card>

      <Card className="p-6 md:p-7">
        {sub === 0 && <StepBasics form={form} patch={patch} />}
        {sub === 1 && <StepMarket form={form} patch={patch} />}
        {sub === 2 && <StepCarrier form={form} patch={patch} />}
        {sub === 3 && <StepReins form={form} patch={patch} />}
        {sub === 4 && <StepUW form={form} patch={patch} />}
        {sub === 5 && <StepReview form={form} patch={patch} />}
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
            <CheckCircle2 className="w-4 h-4" /> Submit for carrier paper
          </Button>
        )}
      </div>
    </div>
  );
}

function StepBasics({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  return (
    <div className="space-y-4">
      <Field label="Program name" hint="Short, descriptive — shows up in bordereaux + treaty docs.">
        <Input value={form.name} onChange={(e) => patch("name", e.target.value)} placeholder="e.g. Cyber for SMB Tech" />
      </Field>
      <Field label="Line of business">
        <select className="qi-input" value={form.lob} onChange={(e) => patch("lob", e.target.value)}>
          {LOBS.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
      </Field>
      <Field label="States covered" hint="Free-form — 'All 50', 'AZ · NM · TX', etc.">
        <Input value={form.states} onChange={(e) => patch("states", e.target.value)} placeholder="All 50" />
      </Field>
    </div>
  );
}

function StepMarket({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  return (
    <div className="space-y-4">
      <Field label="Target market" hint="Who is this program for? Be specific.">
        <textarea
          value={form.targetMarket}
          onChange={(e) => patch("targetMarket", e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-ink-line bg-white p-3 text-sm focus:outline-none focus:border-brand-500 focus:shadow-ring"
          placeholder="e.g. $1M–$50M revenue tech / SaaS / professional services with MFA + EDR + offline backups."
        />
      </Field>
    </div>
  );
}

function StepCarrier({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  return (
    <div className="space-y-5">
      <div>
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2 inline-flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5" /> Fronting carrier
        </div>
        <div className="grid sm:grid-cols-2 gap-2">
          {FRONTING_CARRIERS.map((c) => {
            const active = form.fronting?.carrierId === c.id;
            return (
              <button
                key={c.id}
                onClick={() => patch("fronting", { carrierId: c.id, cededPct: form.fronting?.cededPct ?? 90, fee: form.fronting?.fee ?? 6, capacity: form.fronting?.capacity ?? 100 })}
                className={cn(
                  "rounded-card border p-3 text-left transition flex items-center gap-3",
                  active ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-200" : "border-ink-line hover:border-brand-300",
                )}
              >
                <span
                  className="w-9 h-9 rounded-lg text-white flex items-center justify-center font-bold text-xs shrink-0"
                  style={{ background: `linear-gradient(135deg, hsl(${c.brandHue} 76% 60%), hsl(${(c.brandHue + 30) % 360} 80% 50%))` }}
                >
                  {c.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-ink truncate">{c.name}</div>
                  <div className="text-[10px] text-ink-mute">{c.amBest ? `AM Best ${c.amBest}` : ""} · {c.states === "All 50" ? "All 50" : `${c.selectedStates?.length ?? 0} states`}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {form.fronting && (
        <div className="grid grid-cols-3 gap-3">
          <SliderField
            label="Ceded share"
            value={form.fronting.cededPct}
            min={50} max={100} step={5} suffix="%"
            onChange={(v) => patch("fronting", { ...form.fronting!, cededPct: v })}
          />
          <SliderField
            label="Fronting fee"
            value={form.fronting.fee}
            min={3} max={12} step={0.5} suffix="%"
            onChange={(v) => patch("fronting", { ...form.fronting!, fee: v })}
          />
          <SliderField
            label="Capacity"
            value={form.fronting.capacity}
            min={10} max={500} step={10} suffix="$M"
            onChange={(v) => patch("fronting", { ...form.fronting!, capacity: v })}
          />
        </div>
      )}
    </div>
  );
}

function StepReins({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  function setShare(name: string, share: number) {
    const exists = form.reinsurance.find((r) => r.name === name);
    const next = exists
      ? form.reinsurance.map((r) => r.name === name ? { ...r, share } : r)
      : [...form.reinsurance, { name, share }];
    patch("reinsurance", next.filter((r) => r.share > 0));
  }
  function remove(name: string) {
    patch("reinsurance", form.reinsurance.filter((r) => r.name !== name));
  }
  const total = form.reinsurance.reduce((s, r) => s + r.share, 0);

  return (
    <div className="space-y-5">
      <div>
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2 inline-flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5" /> Reinsurance panel
        </div>
        <div className="text-xs text-ink-soft mb-3">Allocate the ceded share across reinsurers — total must equal 100%.</div>

        <div className="grid sm:grid-cols-2 gap-2">
          {REINSURERS.map((rn) => {
            const active = form.reinsurance.find((r) => r.name === rn);
            return (
              <button
                key={rn}
                onClick={() => active ? remove(rn) : setShare(rn, 25)}
                className={cn(
                  "rounded-card border p-3 text-left transition",
                  active ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-200" : "border-ink-line hover:border-brand-300",
                )}
              >
                <div className="text-sm font-semibold text-ink">{rn}</div>
                <div className="text-[10px] text-ink-mute">{active ? "On panel" : "Add to panel"}</div>
              </button>
            );
          })}
        </div>
      </div>

      {form.reinsurance.length > 0 && (
        <Card className="p-4">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2">Allocation</div>
          {form.reinsurance.map((r) => (
            <div key={r.name} className="flex items-center gap-3 mt-2">
              <div className="w-44 truncate text-sm text-ink">{r.name}</div>
              <input
                type="range" min={5} max={100} step={5}
                value={r.share}
                onChange={(e) => setShare(r.name, Number(e.target.value))}
                className="flex-1 accent-brand-600"
              />
              <span className="w-12 text-right text-sm tabular-nums text-ink font-semibold">{r.share}%</span>
              <button onClick={() => remove(r.name)} className="text-ink-mute hover:text-rose-600">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          <div className={cn("mt-4 pt-3 border-t border-brand-100 flex items-center justify-between text-sm", total === 100 ? "text-emerald-700" : "text-rose-700")}>
            <span className="font-semibold">Total</span>
            <span className="tabular-nums font-bold">{total}%{total !== 100 && " — must equal 100%"}</span>
          </div>
        </Card>
      )}
    </div>
  );
}

function StepUW({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  const [draftIn, setDraftIn] = useState("");
  const [draftOut, setDraftOut] = useState("");

  function addIn() {
    if (!draftIn.trim()) return;
    patch("uwGuidelines", [...form.uwGuidelines, draftIn.trim()]);
    setDraftIn("");
  }
  function addOut() {
    if (!draftOut.trim()) return;
    patch("declines", [...form.declines, draftOut.trim()]);
    setDraftOut("");
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-emerald-700 inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" /> In-appetite (yes)
        </div>
        <div className="mt-3 space-y-2">
          {form.uwGuidelines.map((g, i) => (
            <div key={i} className="flex items-center gap-2 text-sm bg-brand-50/30 border border-brand-100 rounded-lg px-3 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="flex-1 text-ink">{g}</span>
              <button onClick={() => patch("uwGuidelines", form.uwGuidelines.filter((_, idx) => idx !== i))} className="text-ink-mute hover:text-rose-600">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Input value={draftIn} onChange={(e) => setDraftIn(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addIn(); } }} placeholder="e.g. MFA enforced" />
          <Button onClick={addIn} variant="secondary"><Plus className="w-4 h-4" /></Button>
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-rose-700 inline-flex items-center gap-1.5">
          <X className="w-3.5 h-3.5" /> Declines (no)
        </div>
        <div className="mt-3 space-y-2">
          {form.declines.map((g, i) => (
            <div key={i} className="flex items-center gap-2 text-sm bg-rose-50/40 border border-rose-100 rounded-lg px-3 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span className="flex-1 text-ink">{g}</span>
              <button onClick={() => patch("declines", form.declines.filter((_, idx) => idx !== i))} className="text-ink-mute hover:text-rose-600">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Input value={draftOut} onChange={(e) => setDraftOut(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addOut(); } }} placeholder="e.g. No MFA on email" />
          <Button onClick={addOut} variant="secondary"><Plus className="w-4 h-4" /></Button>
        </div>
      </Card>
    </div>
  );
}

function StepReview({ form, patch }: { form: Form; patch: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  const carrier = form.fronting && COMPANIES.find((c) => c.id === form.fronting?.carrierId);
  return (
    <div className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-2">
        <ReviewItem k="Name" v={form.name || "—"} />
        <ReviewItem k="LoB" v={form.lob} />
        <ReviewItem k="States" v={form.states} />
        <ReviewItem k="Fronting carrier" v={carrier?.name ?? "—"} />
        {form.fronting && <>
          <ReviewItem k="Ceded share" v={`${form.fronting.cededPct}%`} />
          <ReviewItem k="Fronting fee" v={`${form.fronting.fee}%`} />
          <ReviewItem k="Capacity" v={`$${form.fronting.capacity}M`} />
        </>}
        <ReviewItem k="Reinsurance panel" v={form.reinsurance.map((r) => `${r.name} ${r.share}%`).join(" · ") || "—"} />
        <ReviewItem k="UW guidelines" v={`${form.uwGuidelines.length} rules`} />
        <ReviewItem k="Declines" v={`${form.declines.length} rules`} />
      </div>

      <Card className="p-4 bg-amber-50/40 border-amber-200 text-[11px] text-amber-900">
        After submit, this program enters <b>Pending carrier</b>. The fronting carrier reviews, signs the program agreement, and the program goes <b>Active</b>.
      </Card>

      <button
        onClick={() => patch("termsConfirm", !form.termsConfirm)}
        className={cn(
          "w-full rounded-card border p-4 flex items-start gap-3 transition text-left",
          form.termsConfirm ? "bg-emerald-50 border-emerald-200" : "bg-white border-ink-line hover:border-brand-300",
        )}
      >
        <span className={cn(
          "w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5",
          form.termsConfirm ? "bg-emerald-600 border-emerald-600" : "border-ink-line bg-white",
        )}>
          {form.termsConfirm && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
        </span>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-ink">I confirm the appetite, capacity, and reinsurance panel are accurate.</div>
          <div className="text-[11px] text-ink-soft mt-0.5">Submission triggers carrier paper review (mock — local demo only).</div>
        </div>
      </button>
    </div>
  );
}

function ReviewItem({ k, v }: { k: string; v: string }) {
  return (
    <div className="qi-card p-3">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className="text-sm font-semibold text-ink mt-1 break-words">{v}</div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-1.5">{label}</div>
      {children}
      {hint && <div className="mt-1 text-[11px] text-ink-mute">{hint}</div>}
    </label>
  );
}

function SliderField({ label, value, min, max, step, suffix, onChange }: {
  label: string; value: number; min: number; max: number; step: number; suffix: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="qi-card p-3">
      <div className="flex items-center justify-between">
        <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{label}</div>
        <div className="text-sm font-bold text-ink tabular-nums">{value}{suffix}</div>
      </div>
      <input
        type="range"
        min={min} max={max} step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-brand-600 mt-2"
      />
    </div>
  );
}
