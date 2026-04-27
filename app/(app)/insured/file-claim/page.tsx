"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Camera } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { MY_POLICIES } from "@/lib/content/insured-data";
import { cn } from "@/lib/cn";

const LOSS_TYPES = ["Hail", "Water", "Theft", "Fire", "Collision", "Liability", "Cyber", "Other"];

export default function Page() {
  const router = useRouter();
  const [policyId, setPolicyId] = useState(MY_POLICIES[0].id);
  const [lossType, setLossType] = useState("Hail");
  const [lossDate, setLossDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => router.push("/insured/claims"), 1700);
  }

  if (submitted) {
    return (
      <div className="min-h-[60vh] grid place-items-center px-6">
        <Card className="p-8 max-w-md w-full text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="mt-3 text-xl font-bold text-ink">Claim filed</h2>
          <p className="text-sm text-ink-soft mt-1">
            We've sent your FNOL to the carrier. You'll get an email within 1 hour with a claim number and adjuster contact.
          </p>
          <div className="mt-4 text-[11px] text-ink-mute">Redirecting to my claims…</div>
        </Card>
      </div>
    );
  }

  const policy = MY_POLICIES.find((p) => p.id === policyId)!;

  return (
    <div className="px-6 py-8 max-w-3xl mx-auto space-y-6">
      <Link href="/insured" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> My insurance
      </Link>

      <div>
        <div className="qi-chip mb-3">Customer · File a claim</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">File a claim</h1>
        <p className="text-ink-soft mt-1.5">Tell us what happened. We send this straight to your carrier's FNOL system.</p>
      </div>

      <form onSubmit={submit}>
        <Card className="p-6 space-y-5">
          <Field label="Which policy?">
            <select className="qi-input" value={policyId} onChange={(e) => setPolicyId(e.target.value)}>
              {MY_POLICIES.filter((p) => p.status === "Active").map((p) => (
                <option key={p.id} value={p.id}>{p.lob} · {p.policyNumber} · {p.carrier}</option>
              ))}
            </select>
          </Field>

          <Field label="Type of loss">
            <div className="grid grid-cols-4 gap-2">
              {LOSS_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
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
          </Field>

          <Field label="When did it happen?">
            <Input type="date" value={lossDate} onChange={(e) => setLossDate(e.target.value)} />
          </Field>

          <Field label="What happened?">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full rounded-lg border border-ink-line bg-white p-3 text-sm focus:outline-none focus:border-brand-500 focus:shadow-ring"
              placeholder="Brief description — what happened, when, where, anyone else involved."
              required
            />
          </Field>

          <Field label="Photos">
            <div className="flex items-center gap-2">
              {[0, 2, 4, 6, 8, 12].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPhotos(n)}
                  className={cn(
                    "h-9 w-12 rounded-full text-[11px] font-semibold border transition",
                    photos === n ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
                  )}
                >
                  {n}
                </button>
              ))}
              <Camera className="w-4 h-4 text-ink-mute ml-1" />
              <span className="text-[11px] text-ink-mute">(mock — drop photos here)</span>
            </div>
          </Field>

          <div className="rounded-xl bg-brand-50/60 border border-brand-100 p-3 text-[11px] text-brand-800">
            Submitting routes to {policy.carrier}'s claims team. Your claim number lands in <Link href="/insured/claims" className="qi-link">My claims</Link>.
          </div>
        </Card>

        <div className="mt-5 flex items-center justify-end gap-2">
          <Link href="/insured"><Button type="button" variant="ghost">Cancel</Button></Link>
          <Button type="submit"><CheckCircle2 className="w-4 h-4" /> File claim <ArrowRight className="w-4 h-4" /></Button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="qi-label">{label}</div>
      {children}
    </label>
  );
}
