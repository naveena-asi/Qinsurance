"use client";

import Link from "next/link";
import { ArrowLeft, Mail, Plus, Star, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { APPOINTED_MARKETS, type AppointedMarket } from "@/lib/content/broker-deep";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const RATING_TONE: Record<AppointedMarket["rating"], { bg: string; fg: string }> = {
  Strong:     { bg: "#DCFCE7", fg: "#15803D" },
  Solid:      { bg: "#DBEAFE", fg: "#1D4ED8" },
  Watch:      { bg: "#FEF3C7", fg: "#B45309" },
  Restricted: { bg: "#FEE2E2", fg: "#B91C1C" },
};

export default function Page() {
  const total = APPOINTED_MARKETS.reduce((s, m) => s + m.ytdWritten, 0);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/broker" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Broker hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Broker · Appointed markets</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Appointed markets</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Carriers and MGAs you have appointment with. Production volume, hit ratio, average quote turnaround, contingent eligibility.
          </p>
        </div>
        <Link href="/directory?type=CARRIER"><Button><Plus className="w-4 h-4" /> Request new appointment</Button></Link>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <Stat k="Active appointments" v={String(APPOINTED_MARKETS.length)} sub="across types" tone="brand" />
        <Stat k="YTD written" v={`$${(total / 1e6).toFixed(2)}M`} sub="across all markets" />
        <Stat k="Avg hit ratio" v={`${(APPOINTED_MARKETS.reduce((s, m) => s + m.hitRatio, 0) / APPOINTED_MARKETS.length).toFixed(0)}%`} sub="quoted-to-bound" />
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {APPOINTED_MARKETS.map((m) => {
          const tone = RATING_TONE[m.rating];
          return (
            <Card key={m.id} className={cn("p-5", m.rating === "Watch" && "border-amber-200 bg-amber-50/20", m.rating === "Restricted" && "border-rose-200 bg-rose-50/20")}>
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <CompanyLink name={m.carrier} className="text-base font-bold" fallbackClass="text-base font-bold text-ink" />
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                      {m.rating}
                    </span>
                    {m.rating === "Watch" && <AlertTriangle className="w-3 h-3 text-amber-600" />}
                  </div>
                  <div className="text-[11px] text-ink-mute mt-0.5">
                    Appointed {new Date(m.appointedSince).toLocaleDateString()} · {m.states}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {m.lobs.map((l) => <span key={l} className="qi-chip !h-5 !px-2 !text-[10px]">{l}</span>)}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-[11px]">
                <Cell k="YTD written" v={`$${(m.ytdWritten / 1000).toFixed(0)}K`} />
                <Cell k="Hit ratio" v={`${m.hitRatio}%`} tone={m.hitRatio < 18 ? "amber" : m.hitRatio > 30 ? "emerald" : undefined} />
                <Cell k="Avg quote turn" v={`${m.avgQuoteDays}d`} />
                <Cell k="Base commission" v={`${m.baseCommission}%`} />
              </div>

              <div className="mt-4 pt-3 border-t border-brand-100 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-3">
                  {m.contingentEligible ? (
                    <span className="inline-flex items-center gap-1 text-brand-700 font-semibold">
                      <Star className="w-3 h-3" /> Contingent eligible
                    </span>
                  ) : (
                    <span className="text-ink-mute">No contingent</span>
                  )}
                </div>
                <a href={`mailto:${m.contactEmail}`} className="qi-link inline-flex items-center gap-1">
                  <Mail className="w-3 h-3" /> Submissions
                </a>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" }) {
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${tone === "brand" ? "text-brand-700" : "text-ink"}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}

function Cell({ k, v, tone }: { k: string; v: string; tone?: "amber" | "emerald" }) {
  const c = tone === "amber" ? "text-amber-700" : tone === "emerald" ? "text-emerald-700" : "text-ink";
  return (
    <div className="qi-card p-2">
      <div className="text-ink-mute text-[10px]">{k}</div>
      <div className={`font-semibold tabular-nums ${c}`}>{v}</div>
    </div>
  );
}
