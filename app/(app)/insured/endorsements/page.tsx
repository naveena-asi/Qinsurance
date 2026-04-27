"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUp, ArrowDown, Plus, Send, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MY_ENDORSEMENTS, type CustomerEndorsementRequest } from "@/lib/content/round5-data";
import { MY_POLICIES } from "@/lib/content/insured-data";

const TONE: Record<CustomerEndorsementRequest["status"], { bg: string; fg: string }> = {
  Submitted: { bg: "#EDE9FE", fg: "#581585" },
  Reviewing: { bg: "#FEF3C7", fg: "#B45309" },
  Approved:  { bg: "#DBEAFE", fg: "#1D4ED8" },
  Bound:     { bg: "#DCFCE7", fg: "#15803D" },
  Declined:  { bg: "#FEE2E2", fg: "#B91C1C" },
};

export default function Page() {
  const [showNew, setShowNew] = useState(false);

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/insured" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> My insurance
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Customer · Endorsements</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Endorsement requests</h1>
          <p className="text-ink-soft mt-1.5">Mid-term changes to your policy — add equipment, raise limits, schedule new locations.</p>
        </div>
        <Button onClick={() => setShowNew((s) => !s)}><Plus className="w-4 h-4" /> {showNew ? "Cancel" : "Request endorsement"}</Button>
      </div>

      {showNew && (
        <Card className="p-5 border-brand-200">
          <div className="text-sm font-bold text-ink">New endorsement request</div>
          <div className="text-[11px] text-ink-soft mt-0.5">Goes to your broker, who routes to the carrier underwriter.</div>
          <div className="mt-4 grid md:grid-cols-2 gap-3">
            <Field label="Policy">
              <select className="qi-input">
                {MY_POLICIES.filter((p) => p.status === "Active").map((p) => (
                  <option key={p.id} value={p.policyNumber}>{p.lob} · {p.policyNumber}</option>
                ))}
              </select>
            </Field>
            <Field label="Type">
              <select className="qi-input">
                <option>Add equipment</option>
                <option>Add location</option>
                <option>Increase limit</option>
                <option>Add insured</option>
                <option>Coverage change</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Description" className="md:col-span-2">
              <textarea className="w-full rounded-lg border border-ink-line bg-white p-3 text-sm focus:outline-none focus:border-brand-500 focus:shadow-ring min-h-[80px] resize-y" placeholder="What's changing?" />
            </Field>
          </div>
          <div className="mt-4 flex items-center justify-end gap-2">
            <Button variant="ghost" onClick={() => setShowNew(false)}>Cancel</Button>
            <Button onClick={() => setShowNew(false)}><Send className="w-4 h-4" /> Submit to broker</Button>
          </div>
        </Card>
      )}

      <div className="space-y-2">
        {MY_ENDORSEMENTS.map((e) => {
          const tone = TONE[e.status];
          return (
            <Card key={e.id} className="p-4">
              <div className="flex items-start gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-bold text-ink">{e.id}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{e.status}</span>
                    <span className="qi-chip !h-5 !px-2 !text-[10px]">{e.type}</span>
                  </div>
                  <div className="mt-1 text-sm text-ink">{e.description}</div>
                  <div className="text-[11px] text-ink-mute mt-0.5">
                    Policy <span className="font-mono">{e.policyNumber}</span> · submitted {new Date(e.submittedAt).toLocaleDateString()}
                    {e.decidedAt && <> · decided {new Date(e.decidedAt).toLocaleDateString()}</>}
                  </div>
                </div>
                {typeof e.premiumImpact === "number" && (
                  <div className="text-right shrink-0">
                    <div className="text-[10px] text-ink-mute">Premium impact</div>
                    <div className={`text-base font-bold tabular-nums inline-flex items-center gap-1 ${e.premiumImpact >= 0 ? "text-rose-700" : "text-emerald-700"}`}>
                      {e.premiumImpact >= 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                      ${Math.abs(e.premiumImpact).toLocaleString()}
                    </div>
                  </div>
                )}
                {e.status === "Approved" && (
                  <div className="text-[11px] text-emerald-700 font-semibold inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Carrier approved · waiting for binder
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className ?? ""}`}>
      <div className="qi-label">{label}</div>
      {children}
    </label>
  );
}
