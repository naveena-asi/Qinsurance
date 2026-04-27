"use client";

import Link from "next/link";
import { ArrowLeft, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { RECOVERIES, TREATIES } from "@/lib/content/desk-data";
import { CompanyLink } from "@/components/directory/CompanyLink";

const TONE = {
  Pending:   { bg: "#FEF3C7", fg: "#B45309", icon: Clock },
  Paid:      { bg: "#DCFCE7", fg: "#15803D", icon: CheckCircle2 },
  Disputed:  { bg: "#FEE2E2", fg: "#B91C1C", icon: AlertTriangle },
} as const;

export default function Page() {
  const totalDue = RECOVERIES.reduce((s, r) => s + r.recoveryDue, 0);
  const pending = RECOVERIES.filter((r) => r.status === "Pending");
  const paid = RECOVERIES.filter((r) => r.status === "Paid");
  const disputed = RECOVERIES.filter((r) => r.status === "Disputed");

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/reinsurer" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Reinsurer hub
      </Link>

      <div>
        <div className="qi-chip mb-3">Reinsurer · Claims recoveries</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Claims recoveries</h1>
        <p className="text-ink-soft mt-1.5">Cedent loss invoices waiting on payment from your treaty book.</p>
      </div>

      <div className="grid sm:grid-cols-4 gap-3">
        <Stat k="Total invoiced" v={`$${(totalDue / 1e6).toFixed(2)}M`} sub={`${RECOVERIES.length} recoveries`} tone="brand" />
        <Stat k="Pending" v={`$${(pending.reduce((s, r) => s + r.recoveryDue, 0) / 1e6).toFixed(2)}M`} sub={`${pending.length} invoices`} />
        <Stat k="Paid" v={`$${(paid.reduce((s, r) => s + r.recoveryDue, 0) / 1e6).toFixed(2)}M`} sub={`${paid.length} settled`} tone="emerald" />
        <Stat k="Disputed" v={`$${(disputed.reduce((s, r) => s + r.recoveryDue, 0) / 1e6).toFixed(2)}M`} sub={`${disputed.length} in dispute`} tone="rose" />
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                <th className="text-left px-3 py-2">Recovery #</th>
                <th className="text-left px-3 py-2">Treaty</th>
                <th className="text-left px-3 py-2">Cedent</th>
                <th className="text-left px-3 py-2">Cedent claim</th>
                <th className="text-right px-3 py-2">Cedent loss paid</th>
                <th className="text-right px-3 py-2">Recovery due</th>
                <th className="text-left px-3 py-2">Invoiced</th>
                <th className="text-left px-3 py-2">Status</th>
                <th className="text-right px-3 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {RECOVERIES.map((r) => {
                const t = TREATIES.find((x) => x.id === r.treatyId);
                const tone = TONE[r.status];
                const Icon = tone.icon;
                return (
                  <tr key={r.id} className="border-t border-brand-100 hover:bg-brand-50/40 transition">
                    <td className="px-3 py-2.5"><span className="font-mono text-[11px] text-ink-soft">{r.id}</span></td>
                    <td className="px-3 py-2.5">
                      <Link href="/reinsurer/treaties" className="font-mono text-[11px] text-brand-700 hover:text-brand-900 hover:underline">{r.treatyId}</Link>
                      <div className="text-[10px] text-ink-mute">{t?.lob}</div>
                    </td>
                    <td className="px-3 py-2.5"><CompanyLink name={r.cedent} className="font-semibold" fallbackClass="font-semibold text-ink" /></td>
                    <td className="px-3 py-2.5"><span className="font-mono text-[11px]">{r.claimNumber}</span></td>
                    <td className="px-3 py-2.5 text-right tabular-nums">${r.cedentLossPaid.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums font-semibold text-ink">${r.recoveryDue.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-[11px]">{new Date(r.invoicedAt).toLocaleDateString()}</td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex items-center gap-1 h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                        <Icon className="w-3 h-3" /> {r.status}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      {r.status === "Pending" && <Button variant="secondary" size="md" className="!h-8 !px-2 !text-[11px]">Chase</Button>}
                      {r.status === "Disputed" && <Button variant="secondary" size="md" className="!h-8 !px-2 !text-[11px]">Resolve</Button>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "emerald" | "rose" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "emerald" ? "text-emerald-700" : tone === "rose" ? "text-rose-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}
