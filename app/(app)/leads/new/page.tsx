"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { useLeads } from "@/lib/leads";
import { companyById } from "@/lib/content/directory";

const LOBS = [
  "Commercial Property", "General Liability", "Workers' Comp", "Commercial Auto",
  "Cyber", "D&O", "E&O", "Personal Auto", "Homeowners",
];

const SOURCES = [
  "Agent portal", "Wholesale broker", "Direct web quote", "Paid search",
  "Embedded partner", "Call centre", "Referral",
];

const CHANNELS = ["Independent agent", "Captive agent", "Broker", "Direct", "Embedded"];

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const router = useRouter();
  const params = useSearchParams();
  const matchHint = params.get("match");
  const matchedCompany = matchHint ? companyById(matchHint) : undefined;

  const create = useLeads((s) => s.createLead);
  const toggleMatch = useLeads((s) => s.toggleMatch);

  const [form, setForm] = useState({
    prospectName: "",
    prospectEmail: "",
    lob: matchedCompany?.lobs[0] ?? "Commercial Property",
    state: "TX",
    zip: "",
    classCode: "",
    tivUsd: 0,
    source: "Agent portal",
    channel: "Independent agent",
    notes: "",
  });

  function patch<K extends keyof typeof form>(k: K, v: (typeof form)[K]) {
    setForm((s) => ({ ...s, [k]: v }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.prospectName || !form.prospectEmail) return;
    const lead = create({
      prospectName: form.prospectName,
      prospectEmail: form.prospectEmail,
      lob: form.lob,
      state: form.state,
      zip: form.zip,
      classCode: form.classCode || undefined,
      tivUsd: form.tivUsd || undefined,
      source: form.source,
      channel: form.channel,
      notes: form.notes || undefined,
    });
    if (matchedCompany) {
      toggleMatch(lead.id, matchedCompany.id);
    }
    router.push(`/leads/${lead.id}`);
  }

  return (
    <div className="px-6 py-8 max-w-3xl mx-auto space-y-6">
      <Link href="/leads" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Back to leads
      </Link>

      <div>
        <div className="qi-chip mb-3">Customer Acquisition · New lead</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Capture a lead</h1>
        <p className="text-ink-soft mt-1.5">
          {matchedCompany ? (
            <>This lead will be pre-matched to <b className="text-ink">{matchedCompany.name}</b>.</>
          ) : "Inbound prospects from agents, brokers, direct, and embedded partners."}
        </p>
      </div>

      <form onSubmit={submit}>
        <Card className="p-6 md:p-7 space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Prospect name">
              <Input value={form.prospectName} onChange={(e) => patch("prospectName", e.target.value)} placeholder="Acme Bookshop" required />
            </Field>
            <Field label="Email">
              <Input
                icon={<Mail className="w-4 h-4" />}
                type="email"
                value={form.prospectEmail}
                onChange={(e) => patch("prospectEmail", e.target.value)}
                placeholder="ops@acme.com"
                required
              />
            </Field>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <Field label="Line of business">
              <select className="qi-input" value={form.lob} onChange={(e) => patch("lob", e.target.value)}>
                {LOBS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </Field>
            <Field label="State">
              <Input value={form.state} maxLength={2} onChange={(e) => patch("state", e.target.value.toUpperCase())} />
            </Field>
            <Field label="ZIP">
              <Input value={form.zip} maxLength={5} onChange={(e) => patch("zip", e.target.value)} />
            </Field>
          </div>

          {(form.lob.includes("Commercial") || form.lob === "Workers' Comp") && (
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Class code">
                <Input value={form.classCode} onChange={(e) => patch("classCode", e.target.value)} placeholder="CGL 12842" />
              </Field>
              <Field label="TIV (USD)">
                <Input type="number" value={form.tivUsd || ""} onChange={(e) => patch("tivUsd", Number(e.target.value))} />
              </Field>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Source">
              <select className="qi-input" value={form.source} onChange={(e) => patch("source", e.target.value)}>
                {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Channel">
              <select className="qi-input" value={form.channel} onChange={(e) => patch("channel", e.target.value)}>
                {CHANNELS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
          </div>

          <Field label="Notes">
            <textarea
              className="w-full rounded-lg border border-ink-line bg-white p-3 text-sm focus:outline-none focus:border-brand-500 focus:shadow-ring min-h-[80px] resize-y"
              value={form.notes}
              onChange={(e) => patch("notes", e.target.value)}
              placeholder="Anything the underwriter should know."
            />
          </Field>
        </Card>

        <div className="mt-5 flex items-center justify-end gap-2">
          <Link href="/leads"><Button type="button" variant="ghost">Cancel</Button></Link>
          <Button type="submit">
            Create lead <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-1.5">{label}</div>
      {children}
    </label>
  );
}
