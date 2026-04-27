"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { RENEWALS, bucketRenewals, type RenewalRow } from "@/lib/content/broker-ops";
import { CompanyLink } from "@/components/directory/CompanyLink";

const STATUS_TONE: Record<RenewalRow["status"], { bg: string; fg: string }> = {
  Pending:   { bg: "#FEF3C7", fg: "#B45309" },
  Marketing: { bg: "#DBEAFE", fg: "#1D4ED8" },
  Renewed:   { bg: "#DCFCE7", fg: "#15803D" },
  Lost:      { bg: "#FEE2E2", fg: "#B91C1C" },
};

export default function Page() {
  const buckets = bucketRenewals(RENEWALS);
  const totalAtRisk = RENEWALS.filter((r) => r.status !== "Renewed" && r.status !== "Lost").reduce((s, r) => s + r.premium, 0);
  const next30Count = RENEWALS.filter((r) => {
    const days = Math.round((new Date(r.expires).getTime() - Date.now()) / 86400000);
    return days <= 30 && days > 0;
  }).length;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/broker" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Broker hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Broker · Renewals</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Renewal calendar</h1>
          <p className="text-ink-soft mt-1.5">All accounts up for renewal in the next 6 months — bucketed so nothing slips.</p>
        </div>
        <div className="text-right">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Premium at-risk</div>
          <div className="text-2xl font-bold text-brand-700 tabular-nums">${totalAtRisk.toLocaleString()}</div>
          <div className="text-[11px] text-ink-mute">{next30Count} expiring in next 30d</div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {buckets.map((b) => (
          <Card key={b.label} className="p-4">
            <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
              <Calendar className="w-3 h-3" /> {b.label}
            </div>
            <div className="mt-1 text-2xl font-bold text-ink tabular-nums">{b.rows.length}</div>
            <div className="text-[11px] text-ink-mute">${b.rows.reduce((s, r) => s + r.premium, 0).toLocaleString()} at-risk</div>
          </Card>
        ))}
      </div>

      {buckets.map((b) => (
        <Card key={b.label} className="p-0 overflow-hidden">
          <div className="px-4 py-3 border-b border-brand-100 flex items-center justify-between">
            <div className="text-sm font-bold text-ink">{b.label}</div>
            <div className="text-[11px] text-ink-mute">
              {b.rows.length} account{b.rows.length === 1 ? "" : "s"} · ${b.rows.reduce((s, r) => s + r.premium, 0).toLocaleString()} at-risk
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                  <th className="text-left px-3 py-2">Insured</th>
                  <th className="text-left px-3 py-2">Expires</th>
                  <th className="text-right px-3 py-2">Premium</th>
                  <th className="text-left px-3 py-2">Carrier</th>
                  <th className="text-left px-3 py-2">Owner</th>
                  <th className="text-left px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r) => {
                  const tone = STATUS_TONE[r.status];
                  const days = Math.round((new Date(r.expires).getTime() - Date.now()) / 86400000);
                  const urgent = days <= 14 && r.status !== "Renewed" && r.status !== "Lost";
                  return (
                    <tr key={r.id} className={`border-t border-brand-100 transition ${urgent ? "bg-rose-50/30" : "hover:bg-brand-50/40"}`}>
                      <td className="px-3 py-2.5 font-semibold text-ink">{r.insured}</td>
                      <td className="px-3 py-2.5">
                        <span className={`inline-flex items-center gap-1 ${urgent ? "text-rose-700 font-semibold" : "text-ink"}`}>
                          {urgent && <AlertTriangle className="w-3 h-3" />}
                          {new Date(r.expires).toLocaleDateString()}
                          <span className="text-[10px] text-ink-mute">({days}d)</span>
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums">${r.premium.toLocaleString()}</td>
                      <td className="px-3 py-2.5"><CompanyLink name={r.carrier} fallbackClass="text-ink" /></td>
                      <td className="px-3 py-2.5">{r.primaryContact}</td>
                      <td className="px-3 py-2.5">
                        <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{r.status}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      ))}
    </div>
  );
}
