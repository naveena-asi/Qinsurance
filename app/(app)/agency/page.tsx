"use client";

import { useMemo, useState } from "react";
import { Users, Plus, AlertTriangle, Shield, FileText, Crown, ArrowRight, Calendar } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PRODUCERS, AGENCY_CONTRACTS, type Producer } from "@/lib/content/round7-data";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const ROLE_TONE: Record<Producer["role"], { bg: string; fg: string }> = {
  Principal:           { bg: "#FEE2E2", fg: "#B91C1C" },
  "Senior Producer":   { bg: "#EDE9FE", fg: "#581585" },
  Producer:            { bg: "#DBEAFE", fg: "#1D4ED8" },
  "Producer Trainee":  { bg: "#FEF3C7", fg: "#B45309" },
  CSR:                 { bg: "#F3F4F6", fg: "#475569" },
};

const STATUS_TONE: Record<Producer["status"], { bg: string; fg: string }> = {
  Active:     { bg: "#DCFCE7", fg: "#15803D" },
  Onboarding: { bg: "#FEF3C7", fg: "#B45309" },
  Suspended:  { bg: "#FEE2E2", fg: "#B91C1C" },
};

const CONTRACT_TONE = {
  Active:     { bg: "#DCFCE7", fg: "#15803D" },
  Expiring:   { bg: "#FEF3C7", fg: "#B45309" },
  Renewing:   { bg: "#DBEAFE", fg: "#1D4ED8" },
  Terminated: { bg: "#F3F4F6", fg: "#475569" },
} as const;

export default function Page() {
  const [tab, setTab] = useState<"roster" | "licensing" | "splits" | "contracts">("roster");

  const totals = {
    headcount: PRODUCERS.length,
    active: PRODUCERS.filter((p) => p.status === "Active").length,
    book: PRODUCERS.reduce((s, p) => s + p.ytdBookM, 0),
    revenue: PRODUCERS.reduce((s, p) => s + p.ytdRevenueK, 0),
    licensingGap: PRODUCERS.filter((p) => p.ceCreditsThisCycle < p.ceRequired && p.ceRequired > 0).length,
  };

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Agency management · Pinnacle Insurance Agency</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Agency management</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Producers, licensing, commission splits, and carrier contracts — what an agency principal runs day-to-day.
          </p>
        </div>
        <Button><Plus className="w-4 h-4" /> New producer</Button>
      </div>

      <div className="grid sm:grid-cols-4 gap-3">
        <Stat k="Headcount" v={String(totals.headcount)} sub={`${totals.active} active`} tone="brand" />
        <Stat k="Book of business" v={`$${totals.book.toFixed(1)}M`} sub="YTD written" />
        <Stat k="YTD agency revenue" v={`$${totals.revenue}K`} sub="commissions earned" tone="emerald" />
        <Stat k="CE compliance gaps" v={String(totals.licensingGap)} sub="below required hours" tone={totals.licensingGap > 0 ? "rose" : undefined} />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-brand-100">
        {(["roster", "licensing", "splits", "contracts"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "relative h-11 px-4 text-sm transition capitalize",
              tab === t ? "text-ink font-semibold" : "text-ink-soft hover:text-brand-700",
            )}
          >
            {t === "splits" ? "Commission splits" : t}
            {tab === t && (
              <span
                className="absolute left-3 right-3 -bottom-px h-[3px] rounded-t-full"
                style={{ background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }}
              />
            )}
          </button>
        ))}
      </div>

      {tab === "roster" && <RosterTab />}
      {tab === "licensing" && <LicensingTab />}
      {tab === "splits" && <SplitsTab />}
      {tab === "contracts" && <ContractsTab />}
    </div>
  );
}

/* ---------------- Roster ---------------- */

function RosterTab() {
  return (
    <div className="space-y-2">
      {PRODUCERS.map((p) => {
        const roleTone = ROLE_TONE[p.role];
        const statusTone = STATUS_TONE[p.status];
        return (
          <Card key={p.id} className={cn("p-4", p.status === "Suspended" && "border-rose-200 bg-rose-50/20")}>
            <div className="flex items-start gap-3 flex-wrap">
              <span
                className="w-10 h-10 rounded-tile text-white flex items-center justify-center font-bold shrink-0"
                style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
              >
                {p.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="text-sm font-bold text-ink">{p.name}</div>
                  {p.role === "Principal" && <Crown className="w-3.5 h-3.5 text-amber-500" />}
                  <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: roleTone.bg, color: roleTone.fg }}>
                    {p.role}
                  </span>
                  <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: statusTone.bg, color: statusTone.fg }}>
                    {p.status}
                  </span>
                  {p.upline && (
                    <span className="text-[11px] text-ink-mute">Reports to {PRODUCERS.find((x) => x.id === p.upline)?.name ?? p.upline}</span>
                  )}
                </div>
                <div className="text-[11px] text-ink-mute mt-0.5">
                  Joined {new Date(p.joined).toLocaleDateString()} · States: {p.states.join(" · ")}
                </div>
                <div className="mt-1 flex items-center gap-1 flex-wrap">
                  {p.licenses.map((l) => <span key={l} className="qi-chip !h-5 !px-2 !text-[10px]">{l}</span>)}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-[11px]">
                <Cell k="Book YTD" v={`$${p.ytdBookM.toFixed(1)}M`} />
                <Cell k="Revenue" v={`$${p.ytdRevenueK}K`} />
                <Cell k="Split" v={`${p.splitToProducer}%`} />
                <Cell k="CE" v={p.ceRequired ? `${p.ceCreditsThisCycle}/${p.ceRequired}` : "—"} tone={p.ceRequired > 0 && p.ceCreditsThisCycle < p.ceRequired ? "rose" : undefined} />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

/* ---------------- Licensing ---------------- */

function LicensingTab() {
  const gaps = PRODUCERS.filter((p) => p.ceRequired > 0 && p.ceCreditsThisCycle < p.ceRequired);

  return (
    <div className="space-y-4">
      {gaps.length > 0 && (
        <Card className="p-4 bg-rose-50/40 border-rose-200">
          <div className="flex items-start gap-2 text-sm text-rose-900">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
            <div>
              <b>{gaps.length} producer{gaps.length === 1 ? "" : "s"} below required CE hours.</b> CE cycles align to NAIC; missing hours can suspend a license.
            </div>
          </div>
        </Card>
      )}
      <Card className="p-0 overflow-hidden">
        <div className="px-5 py-3 border-b border-brand-100 text-sm font-bold text-ink inline-flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-ink-mute" /> Licensing &amp; CE
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                <th className="text-left px-3 py-2">Producer</th>
                <th className="text-left px-3 py-2">License types</th>
                <th className="text-left px-3 py-2">States</th>
                <th className="text-right px-3 py-2">CE hours</th>
                <th className="text-left px-3 py-2">CE status</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCERS.map((p) => {
                const pct = p.ceRequired ? (p.ceCreditsThisCycle / p.ceRequired) * 100 : 100;
                const compliant = pct >= 100;
                return (
                  <tr key={p.id} className="border-t border-brand-100">
                    <td className="px-3 py-2.5 font-semibold">{p.name}</td>
                    <td className="px-3 py-2.5">{p.licenses.join(", ")}</td>
                    <td className="px-3 py-2.5 text-[11px]">{p.states.join(" · ")}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{p.ceCreditsThisCycle}{p.ceRequired ? ` / ${p.ceRequired}` : ""}</td>
                    <td className="px-3 py-2.5">
                      {p.ceRequired === 0 ? (
                        <span className="text-[11px] text-ink-mute">N/A</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-20 rounded-full bg-ink-line/40 overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${Math.min(100, pct)}%`, background: compliant ? "linear-gradient(90deg,#10B981,#059669)" : pct > 75 ? "linear-gradient(90deg,#F59E0B,#D97706)" : "linear-gradient(90deg,#EF4444,#DC2626)" }} />
                          </div>
                          <span className={cn("text-[11px] font-semibold tabular-nums", compliant ? "text-emerald-700" : pct > 75 ? "text-amber-700" : "text-rose-700")}>{pct.toFixed(0)}%</span>
                        </div>
                      )}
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

/* ---------------- Commission splits ---------------- */

function SplitsTab() {
  // hierarchy view
  const principal = PRODUCERS.find((p) => p.role === "Principal")!;
  const directs = PRODUCERS.filter((p) => p.upline === principal.id);
  const indirects = PRODUCERS.filter((p) => p.upline && p.upline !== principal.id && PRODUCERS.find((x) => x.id === p.upline)?.upline === principal.id);

  return (
    <div className="space-y-4">
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3">Commission split waterfall</div>
        <div className="text-sm text-ink-soft mb-4">
          Carrier pays gross commission to the agency. The agency keeps the difference between the carrier rate and the producer's split. Trainees keep less; senior producers keep more.
        </div>

        {/* Tree */}
        <div className="space-y-2">
          <ProducerCard p={principal} highlight />
          <div className="ml-12 space-y-2 border-l-2 border-brand-100 pl-4">
            {directs.map((d) => (
              <div key={d.id} className="space-y-2">
                <ProducerCard p={d} />
                {indirects.filter((i) => i.upline === d.id).length > 0 && (
                  <div className="ml-10 space-y-2 border-l-2 border-brand-100 pl-4">
                    {indirects.filter((i) => i.upline === d.id).map((i) => (
                      <ProducerCard key={i.id} p={i} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

function ProducerCard({ p, highlight }: { p: Producer; highlight?: boolean }) {
  const agencyShare = 100 - p.splitToProducer;
  const roleTone = ROLE_TONE[p.role];
  return (
    <div className={cn("qi-card p-3", highlight && "ring-2 ring-amber-300")}>
      <div className="flex items-center gap-3 flex-wrap">
        <span
          className="w-8 h-8 rounded-tile text-white flex items-center justify-center font-bold text-[10px] shrink-0"
          style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
        >
          {p.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="text-sm font-bold text-ink">{p.name}</div>
            <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: roleTone.bg, color: roleTone.fg }}>{p.role}</span>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-[11px] text-right">
            <div className="text-ink-mute">Producer</div>
            <div className="text-brand-700 font-bold tabular-nums">{p.splitToProducer}%</div>
          </div>
          <div className="text-[11px] text-right">
            <div className="text-ink-mute">Agency</div>
            <div className="text-ink font-bold tabular-nums">{agencyShare}%</div>
          </div>
          <div className="w-32">
            <div className="h-2 rounded-full bg-ink-line/40 overflow-hidden flex">
              <div style={{ width: `${p.splitToProducer}%`, background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }} />
              <div style={{ width: `${agencyShare}%`, background: "linear-gradient(90deg,#9c4dcc,#9c4dcc)" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Contracts ---------------- */

function ContractsTab() {
  return (
    <div className="space-y-2">
      {AGENCY_CONTRACTS.map((c) => {
        const tone = CONTRACT_TONE[c.status];
        const today = new Date();
        const exp = new Date(c.expires);
        const days = Math.round((exp.getTime() - today.getTime()) / 86400000);
        return (
          <Card key={c.id} className={cn("p-4", c.status === "Expiring" && "border-amber-200 bg-amber-50/20", c.status === "Terminated" && "opacity-60")}>
            <div className="flex items-start gap-3 flex-wrap">
              <FileText className="w-4 h-4 text-ink-mute mt-1 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-[11px] text-ink-soft">{c.id}</span>
                  <CompanyLink name={c.carrier} className="text-sm font-bold" fallbackClass="text-sm font-bold text-ink" />
                  <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                    {c.status}
                  </span>
                  {c.contingentEligible && (
                    <span className="text-[10px] font-bold text-brand-700 bg-brand-50 border border-brand-100 rounded-full px-2 py-0.5">Contingent eligible</span>
                  )}
                </div>
                <div className="mt-1 text-[11px] text-ink-mute inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {new Date(c.effective).toLocaleDateString()} → {new Date(c.expires).toLocaleDateString()}
                  <span className="text-ink-mute mx-2">·</span>
                  Base commission {c.agencyCommissionPct}%
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[10px] text-ink-mute">Days to renewal</div>
                <div className={cn("text-base font-bold tabular-nums", days <= 60 && days > 0 ? "text-amber-700" : days < 0 ? "text-rose-700" : "text-ink")}>
                  {days < 0 ? `${Math.abs(days)} ago` : `${days}d`}
                </div>
              </div>
              <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]">View contract <ArrowRight className="w-3 h-3" /></Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

/* ---------------- Helpers ---------------- */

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

function Cell({ k, v, tone }: { k: string; v: string; tone?: "rose" }) {
  const c = tone === "rose" ? "text-rose-700" : "text-ink";
  return (
    <div>
      <div className="text-ink-mute text-[10px]">{k}</div>
      <div className={`font-semibold tabular-nums ${c}`}>{v}</div>
    </div>
  );
}
