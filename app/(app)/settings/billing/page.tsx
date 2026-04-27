"use client";

import Link from "next/link";
import { ArrowLeft, CreditCard, Download, Sparkles, Users, FileDown, Activity } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SUB_INVOICES, USAGE_METRICS } from "@/lib/content/round6-data";
import { useWorkspace } from "@/lib/workspace";
import { cn } from "@/lib/cn";

export default function Page() {
  const workspaces = useWorkspace((s) => s.workspaces);
  const currentId = useWorkspace((s) => s.currentWorkspaceId);
  const ws = workspaces.find((w) => w.id === currentId);
  const plan = ws?.plan ?? "TEAM";

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/settings" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Settings
      </Link>

      <div>
        <div className="qi-chip mb-3">Settings · Billing</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Billing &amp; usage</h1>
        <p className="text-ink-soft mt-1.5">Subscription plan, payment method, invoices, usage limits.</p>
      </div>

      {/* Current plan */}
      <Card className="p-6 border-brand-200 bg-gradient-to-br from-brand-50/40 via-white to-pink-50/40">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="text-[11px] uppercase tracking-wider font-semibold text-brand-700">Current plan</div>
            <div className="mt-1 flex items-end gap-2">
              <div className="text-3xl font-bold text-ink">
                {plan === "FREE" ? "Free" : plan === "TEAM" ? "Team" : "Enterprise"}
              </div>
              {plan === "TEAM" && <div className="text-sm text-ink-mute pb-1">$39 / user / month</div>}
            </div>
            <div className="text-[11px] text-ink-mute mt-1">
              Workspace: {ws?.name ?? "Personal"} · billing managed monthly
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/pricing"><Button variant="secondary">Compare plans</Button></Link>
            {plan !== "ENTERPRISE" && <Button><Sparkles className="w-4 h-4" /> Upgrade</Button>}
          </div>
        </div>
      </Card>

      {/* Usage */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5 mb-3">
          <Activity className="w-3.5 h-3.5" /> This-period usage
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <UsageCard icon={<Users className="w-4 h-4" />} label="Seats" used={USAGE_METRICS.seatsUsed} limit={USAGE_METRICS.seatLimit} suffix="" />
          <UsageCard icon={<FileDown className="w-4 h-4" />} label="Exports (month)" used={USAGE_METRICS.exportsThisMonth} limit={USAGE_METRICS.exportsLimit} suffix="" />
          <UsageCard icon={<Activity className="w-4 h-4" />} label="API calls (today)" used={USAGE_METRICS.apiCallsToday} limit={USAGE_METRICS.apiCallsLimit} suffix="" />
        </div>
      </Card>

      {/* Payment method */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3 inline-flex items-center gap-1.5">
          <CreditCard className="w-3.5 h-3.5" /> Payment method
        </div>
        <div className="qi-card p-4 flex items-center gap-3">
          <span className="w-12 h-9 rounded-md bg-gradient-to-r from-brand-600 to-pink-600 text-white text-[10px] font-bold flex items-center justify-center">VISA</span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-ink">Visa ···· 4242</div>
            <div className="text-[11px] text-ink-mute">Expires 12 / 27 · billing@quantana.com.au</div>
          </div>
          <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]">Update</Button>
        </div>
      </Card>

      {/* Invoices */}
      <Card className="p-0 overflow-hidden">
        <div className="px-5 py-3 border-b border-brand-100 flex items-center justify-between">
          <div className="text-sm font-bold text-ink">Invoices</div>
          <div className="text-[11px] text-ink-mute">Last 5</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                <th className="text-left px-3 py-2">Invoice</th>
                <th className="text-left px-3 py-2">Date</th>
                <th className="text-left px-3 py-2">Description</th>
                <th className="text-right px-3 py-2">Amount</th>
                <th className="text-left px-3 py-2">Status</th>
                <th className="text-right px-3 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {SUB_INVOICES.map((i) => (
                <tr key={i.id} className="border-t border-brand-100 hover:bg-brand-50/40 transition">
                  <td className="px-3 py-2.5 font-mono text-[11px] text-ink-soft">{i.id}</td>
                  <td className="px-3 py-2.5">{new Date(i.date).toLocaleDateString()}</td>
                  <td className="px-3 py-2.5">{i.description}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums font-semibold">${i.amount.toLocaleString()}</td>
                  <td className="px-3 py-2.5">
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">{i.status}</span>
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <Button variant="secondary" size="md" className="!h-8 !px-2"><Download className="w-3.5 h-3.5" /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function UsageCard({ icon, label, used, limit }: { icon: React.ReactNode; label: string; used: number; limit: number; suffix?: string }) {
  const pct = (used / limit) * 100;
  return (
    <div className="qi-card p-4">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider font-semibold text-ink-mute">
        {icon}
        {label}
      </div>
      <div className="mt-2 text-xl font-bold text-ink tabular-nums">
        {used.toLocaleString()} <span className="text-ink-mute text-sm font-normal">/ {limit.toLocaleString()}</span>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-ink-line/40 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${Math.min(100, pct)}%`, background: pct > 90 ? "#EF4444" : pct > 75 ? "#F59E0B" : "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }}
        />
      </div>
    </div>
  );
}
