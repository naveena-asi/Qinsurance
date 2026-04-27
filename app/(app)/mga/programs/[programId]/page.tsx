"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  ArrowLeft, ArrowRight, CheckCircle2, XCircle, Layers, Building2,
  FileText, Shield, Sparkles, Pause,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { programById, bordereauxForProgram } from "@/lib/content/mga-ops";
import { companyById } from "@/lib/content/directory";
import { CompanyLink } from "@/components/directory/CompanyLink";

export default function Page() {
  const params = useParams<{ programId: string }>();
  const p = programById(params.programId);
  if (!p) return notFound();

  const carrier = companyById(p.fronting.carrierId);
  const bord = bordereauxForProgram(p.id);
  const ytdCeded = bord.reduce((s, b) => s + b.cededPremium, 0);
  const ytdLoss = bord.reduce((s, b) => s + b.cededLoss, 0);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/mga/programs" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> All programs
      </Link>

      {/* Hero */}
      <Card className="p-6 md:p-7">
        <div className="flex items-start gap-4">
          <IconTile icon={<Layers />} band="strategy" size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold tracking-tight text-ink">{p.name}</h1>
              <StatusBadge status={p.status} />
              {p.status === "PAUSED" && <Pause className="w-4 h-4 text-rose-600" />}
            </div>
            <div className="text-sm text-ink-soft mt-1">{p.lob} · {p.targetMarket}</div>
            <div className="mt-3 text-[11px] text-ink-mute">
              {p.launchedAt && <>Launched {new Date(p.launchedAt).toLocaleDateString()} · </>}
              States: {p.states}
            </div>
          </div>
        </div>

        {p.pausedReason && (
          <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-sm p-3">
            <b>Paused —</b> {p.pausedReason}
          </div>
        )}
      </Card>

      {/* KPI strip */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat k="YTD GWP" v={`$${p.livePremiumM}M`} tone="brand" />
        <Stat k="Capacity" v={`$${p.fronting.capacity}M`} sub="committed by carrier" />
        <Stat k="Combined ratio" v={p.combinedRatio ? `${p.combinedRatio}%` : "—"} />
        <Stat k="Policies in force" v={p.policiesInForce.toLocaleString()} />
      </div>

      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-4">
        {/* Carrier paper */}
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" /> Carrier paper
          </div>
          <div className="mt-3 flex items-center gap-3">
            <span
              className="w-12 h-12 rounded-xl text-white flex items-center justify-center font-bold"
              style={{ background: carrier
                ? `linear-gradient(135deg, hsl(${carrier.brandHue} 76% 60%), hsl(${(carrier.brandHue + 30) % 360} 80% 50%))`
                : "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
            >
              {p.fronting.carrierName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              {carrier ? (
                <Link href={`/directory/${carrier.id}`} className="text-sm font-bold text-ink hover:text-brand-700 transition">
                  {p.fronting.carrierName}
                </Link>
              ) : (
                <div className="text-sm font-bold text-ink">{p.fronting.carrierName}</div>
              )}
              <div className="text-[11px] text-ink-mute">Fronting carrier</div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <KPI k="Ceded share" v={`${p.fronting.cededPct}%`} />
            <KPI k="Fronting fee" v={`${p.fronting.fee}%`} />
            <KPI k="Capacity" v={`$${p.fronting.capacity}M`} />
          </div>
        </Card>

        {/* Reinsurance panel */}
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" /> Reinsurance panel
          </div>
          <div className="mt-3 space-y-2">
            {p.reinsurance.map((r) => (
              <div key={r.name} className="flex items-center justify-between gap-3">
                <CompanyLink name={r.name} className="text-sm font-semibold" fallbackClass="text-sm text-ink font-semibold" />
                <div className="flex items-center gap-2 flex-1 max-w-[200px]">
                  <div className="flex-1 h-2 rounded-full bg-ink-line/40 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${r.share}%`, background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }} />
                  </div>
                  <span className="text-xs text-ink-soft tabular-nums w-10 text-right">{r.share}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* UW guidelines */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-emerald-700 inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" /> Underwriting guidelines
          </div>
          <ul className="mt-3 space-y-2">
            {p.uwGuidelines.map((g) => (
              <li key={g} className="flex items-start gap-2 text-sm text-ink">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                {g}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-rose-700 inline-flex items-center gap-1.5">
            <XCircle className="w-3.5 h-3.5" /> Declines
          </div>
          <ul className="mt-3 space-y-2">
            {p.declines.map((g) => (
              <li key={g} className="flex items-start gap-2 text-sm text-ink">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                {g}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Bordereaux */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" /> Bordereaux history
          </div>
          <div className="text-[11px] text-ink-mute">
            YTD ceded premium <b className="text-ink">${(ytdCeded / 1e6).toFixed(2)}M</b> · ceded loss <b className="text-ink">${(ytdLoss / 1e6).toFixed(2)}M</b>
          </div>
        </div>

        {bord.length === 0 ? (
          <div className="text-sm text-ink-soft text-center py-6">No bordereaux yet — first one ships when the program goes ACTIVE.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                  <th className="text-left px-3 py-2">Month</th>
                  <th className="text-right px-3 py-2">Policies</th>
                  <th className="text-right px-3 py-2">Premium</th>
                  <th className="text-right px-3 py-2">Ceded prem</th>
                  <th className="text-right px-3 py-2">Ceding comm</th>
                  <th className="text-right px-3 py-2">Claims</th>
                  <th className="text-right px-3 py-2">Ceded loss</th>
                  <th className="text-left px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {bord.map((b) => (
                  <tr key={b.id} className="border-t border-brand-100">
                    <td className="px-3 py-2 font-semibold">{b.month}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{b.policiesBound}</td>
                    <td className="px-3 py-2 text-right tabular-nums">${b.premiumWritten.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right tabular-nums">${b.cededPremium.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-emerald-700">${b.cedingCommission.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{b.claimsReported}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-rose-700">${b.cededLoss.toLocaleString()}</td>
                    <td className="px-3 py-2">
                      <BordStatusPill status={b.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* P&L deep-link */}
      <Link href={`/mga/programs/${p.id}/pnl`} className="block">
        <Card interactive className="p-5 flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-bold text-ink">Open program P&amp;L</div>
            <div className="text-[11px] text-ink-soft mt-0.5">YTD revenue, commissions, expenses, net income with margin.</div>
          </div>
          <ArrowRight className="w-4 h-4 text-ink-mute" />
        </Card>
      </Link>

      {/* Connected actions */}
      <Card className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="text-sm text-ink-soft">
          <Sparkles className="w-3.5 h-3.5 text-brand-600 inline mr-1" />
          Run the cession simulator on this program's economics.
        </div>
        <Link href="/reinsurance/simulator">
          <Button>Open simulator <ArrowRight className="w-4 h-4" /></Button>
        </Link>
      </Card>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub?: string; tone?: "brand" }) {
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${tone === "brand" ? "text-brand-700" : "text-ink"}`}>{v}</div>
      {sub && <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>}
    </Card>
  );
}

function KPI({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-ink-mute">{k}</div>
      <div className="text-base font-bold text-ink tabular-nums">{v}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: import("@/lib/content/mga-ops").ProgramStatus }) {
  const map: Record<typeof status, { bg: string; fg: string; label: string }> = {
    DRAFT:           { bg: "#EDE9FE", fg: "#581585", label: "Draft" },
    PENDING_CARRIER: { bg: "#FEF3C7", fg: "#B45309", label: "Pending carrier" },
    ACTIVE:          { bg: "#DCFCE7", fg: "#15803D", label: "Active" },
    PAUSED:          { bg: "#FEE2E2", fg: "#B91C1C", label: "Paused" },
    WIND_DOWN:       { bg: "#F3F4F6", fg: "#475569", label: "Wind-down" },
  };
  const m = map[status];
  return <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: m.bg, color: m.fg }}>{m.label}</span>;
}

function BordStatusPill({ status }: { status: "Draft" | "Submitted" | "Reconciled" }) {
  const map = {
    Draft:      { bg: "#FEF3C7", fg: "#B45309" },
    Submitted:  { bg: "#DBEAFE", fg: "#1D4ED8" },
    Reconciled: { bg: "#DCFCE7", fg: "#15803D" },
  } as const;
  const m = map[status];
  return <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: m.bg, color: m.fg }}>{status}</span>;
}
