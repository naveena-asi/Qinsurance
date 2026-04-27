"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Plus, Download, Send, CheckCircle2, X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { COI_REQUESTS, type COIRequest } from "@/lib/content/broker-deep";
import { cn } from "@/lib/cn";

const TONE: Record<COIRequest["status"], { bg: string; fg: string }> = {
  Requested:    { bg: "#EDE9FE", fg: "#581585" },
  "In Progress":{ bg: "#FEF3C7", fg: "#B45309" },
  Issued:       { bg: "#DCFCE7", fg: "#15803D" },
  Cancelled:    { bg: "#F3F4F6", fg: "#475569" },
};

export default function Page() {
  const [showNew, setShowNew] = useState(false);
  const [filter, setFilter] = useState<"ALL" | COIRequest["status"]>("ALL");

  const filtered = useMemo(() => filter === "ALL" ? COI_REQUESTS : COI_REQUESTS.filter((c) => c.status === filter), [filter]);

  const counts = {
    requested:   COI_REQUESTS.filter((c) => c.status === "Requested").length,
    inProgress:  COI_REQUESTS.filter((c) => c.status === "In Progress").length,
    issued:      COI_REQUESTS.filter((c) => c.status === "Issued").length,
  };

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/broker" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Broker hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Broker · Certificates of Insurance</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">COIs</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Certificate-of-Insurance requests on behalf of insureds — landlords, vendor contracts, project bonds.
            Issue ACORD 25 / 28 from your binder.
          </p>
        </div>
        <Button onClick={() => setShowNew((s) => !s)}><Plus className="w-4 h-4" /> {showNew ? "Cancel" : "New COI request"}</Button>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <Stat k="Requested" v={String(counts.requested)} sub="needs action" tone={counts.requested > 0 ? "brand" : undefined} />
        <Stat k="In progress" v={String(counts.inProgress)} sub="working with carrier" />
        <Stat k="Issued" v={String(counts.issued)} sub="this period" tone="emerald" />
      </div>

      {/* New request form */}
      {showNew && (
        <Card className="p-5 border-brand-200">
          <div className="text-sm font-bold text-ink">New COI request</div>
          <div className="text-[11px] text-ink-soft mt-0.5">Mock form — would push to ACORD 25 / 28 in production.</div>
          <div className="mt-4 grid md:grid-cols-2 gap-3">
            <Field label="Policy #"><Input placeholder="PC-2026-0482" /></Field>
            <Field label="Reason">
              <select className="qi-input">
                <option>Lease/landlord</option>
                <option>Vendor contract</option>
                <option>Subcontractor</option>
                <option>Project bond</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Certificate holder"><Input placeholder="Acme Properties LLC" /></Field>
            <Field label="Certificate holder address"><Input placeholder="100 Main St, Austin TX 78701" /></Field>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="accent-brand-600" defaultChecked />
              Add as Additional Insured
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="accent-brand-600" />
              Waiver of subrogation
            </label>
          </div>
          <div className="mt-4 flex items-center justify-end gap-2">
            <Button variant="ghost" onClick={() => setShowNew(false)}>Cancel</Button>
            <Button onClick={() => setShowNew(false)}><Send className="w-4 h-4" /> Submit</Button>
          </div>
        </Card>
      )}

      <div className="qi-card p-3 flex items-center gap-2 flex-wrap">
        <span className="text-[11px] text-ink-mute mr-1">Status</span>
        {(["ALL", "Requested", "In Progress", "Issued", "Cancelled"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "h-7 px-2.5 rounded-full text-[11px] font-semibold border transition",
              filter === s ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
            )}
          >
            {s === "ALL" ? "All" : s}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map((c) => {
          const tone = TONE[c.status];
          return (
            <Card key={c.id} className="p-4">
              <div className="flex items-start gap-3 flex-wrap">
                <span
                  className="w-10 h-10 rounded-tile text-white flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
                >
                  <FileText className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-bold text-ink">{c.id}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                      {c.status}
                    </span>
                    <span className="qi-chip !h-5 !px-2 !text-[10px]">{c.reason}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-ink">{c.insured} → {c.certHolder}</div>
                  <div className="text-[11px] text-ink-mute mt-0.5">{c.certHolderAddress}</div>
                  <div className="mt-1 flex items-center gap-3 text-[11px] text-ink-soft">
                    <span>Policy <span className="font-mono">{c.policyNumber}</span></span>
                    {c.additionalInsured && <span className="inline-flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-600" /> Add'l Insured</span>}
                    {c.waiverOfSubrogation && <span className="inline-flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-600" /> Waiver of subro</span>}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right text-[11px]">
                    <div className="text-ink-mute">Requested</div>
                    <div className="text-ink font-semibold">{new Date(c.requestedAt).toLocaleDateString()}</div>
                    {c.issuedAt && (
                      <>
                        <div className="text-ink-mute mt-1">Issued</div>
                        <div className="text-emerald-700 font-semibold">{new Date(c.issuedAt).toLocaleDateString()}</div>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {c.status === "Issued" && <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]"><Download className="w-3 h-3" /> ACORD</Button>}
                    {c.status === "Requested" && <Button size="md" className="!h-8 !px-2.5 !text-[11px]"><Send className="w-3 h-3" /> Issue</Button>}
                    {c.status !== "Cancelled" && c.status !== "Issued" && <Button variant="secondary" size="md" className="!h-8 !px-2"><X className="w-3.5 h-3.5" /></Button>}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "emerald" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "emerald" ? "text-emerald-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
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
