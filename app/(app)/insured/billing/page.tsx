"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CreditCard, CheckCircle2, AlertTriangle, Calendar, Download } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MY_INVOICES, AUTOPAY, type Invoice } from "@/lib/content/round5-data";
import { cn } from "@/lib/cn";

const TONE: Record<Invoice["status"], { bg: string; fg: string }> = {
  Paid:      { bg: "#DCFCE7", fg: "#15803D" },
  Open:      { bg: "#FEF3C7", fg: "#B45309" },
  Overdue:   { bg: "#FEE2E2", fg: "#B91C1C" },
  Scheduled: { bg: "#EDE9FE", fg: "#581585" },
};

export default function Page() {
  const [autopay, setAutopay] = useState(AUTOPAY);

  function toggle(policy: string) {
    setAutopay((s) => s.map((a) => a.policyNumber === policy ? { ...a, enabled: !a.enabled } : a));
  }

  const open = MY_INVOICES.filter((i) => i.status === "Open" || i.status === "Overdue");
  const totalDue = open.reduce((s, i) => s + i.amount, 0);
  const paidYTD = MY_INVOICES.filter((i) => i.status === "Paid").reduce((s, i) => s + i.amount, 0);
  const nextScheduled = MY_INVOICES.filter((i) => i.status === "Scheduled").sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/insured" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> My insurance
      </Link>

      <div>
        <div className="qi-chip mb-3">Customer · Billing</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Billing</h1>
        <p className="text-ink-soft mt-1.5">Invoices, autopay setup, payment history.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <Stat k="Amount due" v={`$${totalDue.toLocaleString()}`} sub={`${open.length} open invoice${open.length === 1 ? "" : "s"}`} tone={totalDue > 0 ? "rose" : "emerald"} />
        <Stat k="Paid YTD" v={`$${paidYTD.toLocaleString()}`} sub="across all policies" tone="brand" />
        <Stat k="Next payment" v={nextScheduled ? `$${nextScheduled.amount.toLocaleString()}` : "—"} sub={nextScheduled ? `${new Date(nextScheduled.dueDate).toLocaleDateString()} · ${nextScheduled.policyNumber}` : "no scheduled"} />
      </div>

      {/* Autopay */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
          <CreditCard className="w-3.5 h-3.5" /> Autopay
        </div>
        <div className="mt-3 space-y-2">
          {autopay.map((a) => (
            <div key={a.policyNumber} className="qi-card p-3 flex items-center gap-3">
              <span className="font-mono text-[11px] text-ink-soft">{a.policyNumber}</span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-ink">
                  {a.method} {a.last4 !== "—" ? <span className="text-ink-mute">···· {a.last4}</span> : <span className="text-ink-mute">no method</span>}
                </div>
                <div className="text-[11px] text-ink-mute">{a.enabled ? "Autopay on — invoices charged automatically" : "Manual pay"}</div>
              </div>
              <button
                onClick={() => toggle(a.policyNumber)}
                className={cn("relative w-10 h-5 rounded-full transition", a.enabled ? "bg-brand-600" : "bg-ink-line")}
                disabled={a.last4 === "—"}
              >
                <span className={cn("absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition", a.enabled && "translate-x-5")} />
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Invoice list */}
      <Card className="p-0 overflow-hidden">
        <div className="px-5 py-3 border-b border-brand-100">
          <div className="text-sm font-bold text-ink inline-flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-ink-mute" /> Invoices &amp; schedule</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                <th className="text-left px-3 py-2">Invoice</th>
                <th className="text-left px-3 py-2">Policy #</th>
                <th className="text-right px-3 py-2">Amount</th>
                <th className="text-left px-3 py-2">Due / Paid</th>
                <th className="text-left px-3 py-2">Status</th>
                <th className="text-right px-3 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {MY_INVOICES.map((i) => {
                const tone = TONE[i.status];
                return (
                  <tr key={i.id} className="border-t border-brand-100 hover:bg-brand-50/40 transition">
                    <td className="px-3 py-2.5 font-mono text-[11px] text-ink-soft">{i.id}</td>
                    <td className="px-3 py-2.5 font-mono text-[11px] text-ink-soft">{i.policyNumber}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums font-semibold">${i.amount.toLocaleString()}</td>
                    <td className="px-3 py-2.5">
                      {i.status === "Paid" && i.paidAt
                        ? <span className="inline-flex items-center gap-1 text-emerald-700"><CheckCircle2 className="w-3 h-3" /> {new Date(i.paidAt).toLocaleDateString()} · {i.method}</span>
                        : <span>{new Date(i.dueDate).toLocaleDateString()}</span>}
                    </td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                        {i.status}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      <div className="inline-flex items-center gap-1">
                        {i.status === "Open" && <Button size="md" className="!h-8 !px-2.5 !text-[11px]">Pay now</Button>}
                        {i.status === "Paid" && <button className="qi-btn-ghost !h-8 !px-2"><Download className="w-3.5 h-3.5" /></button>}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {open.length > 0 && (
        <Card className="p-4 bg-amber-50/40 border-amber-200">
          <div className="flex items-start gap-2 text-sm text-amber-900">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
            <div>
              <b>{open.length} open invoice{open.length === 1 ? "" : "s"} totaling ${totalDue.toLocaleString()}.</b> Set autopay above to never miss a due date.
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "rose" | "emerald" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "rose" ? "text-rose-700" : tone === "emerald" ? "text-emerald-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}
