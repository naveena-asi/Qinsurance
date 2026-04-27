"use client";

import Link from "next/link";
import { ArrowLeft, AlertTriangle, CheckCircle2, Clock, Star, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { TPA_METRICS, type TPAMetric } from "@/lib/content/mga-deep";
import { programById } from "@/lib/content/mga-ops";
import { cn } from "@/lib/cn";

const RATING_TONE: Record<TPAMetric["rating"], { bg: string; fg: string; icon: React.ComponentType<{ className?: string }> }> = {
  "Outperforming":  { bg: "#DCFCE7", fg: "#15803D", icon: TrendingUp },
  "On track":       { bg: "#FEF3C7", fg: "#B45309", icon: Clock },
  "Underperforming":{ bg: "#FEE2E2", fg: "#B91C1C", icon: AlertTriangle },
};

export default function Page() {
  const totalOpen = TPA_METRICS.reduce((s, t) => s + t.openClaims, 0);
  const totalClosed = TPA_METRICS.reduce((s, t) => s + t.closedYTD, 0);
  const underperforming = TPA_METRICS.filter((t) => t.rating === "Underperforming").length;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/mga" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> MGA hub
      </Link>

      <div>
        <div className="qi-chip mb-3">MGA · Claims oversight</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">TPA performance</h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          Third-party administrator scorecards across your programs. Cycle time, reopen rate, litigation,
          and customer satisfaction. Underperforming TPAs get a 6-month audit + corrective action plan.
        </p>
      </div>

      <div className="grid sm:grid-cols-4 gap-3">
        <Stat k="Open claims" v={String(totalOpen)} sub="across all TPAs" tone="brand" />
        <Stat k="Closed YTD" v={String(totalClosed)} sub="by all TPAs" />
        <Stat k="Avg cycle time" v={`${(TPA_METRICS.reduce((s, t) => s + t.avgCycleTimeDays, 0) / TPA_METRICS.length).toFixed(0)}d`} sub="weighted" />
        <Stat k="Underperforming" v={String(underperforming)} sub="needs review" tone={underperforming > 0 ? "rose" : "emerald"} />
      </div>

      <div className="space-y-3">
        {TPA_METRICS.map((t) => {
          const tone = RATING_TONE[t.rating];
          const Icon = tone.icon;
          const programs = t.programs.map((id) => programById(id)).filter(Boolean);
          return (
            <Card key={t.tpaName} className="p-5">
              <div className="flex items-start gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="text-base font-bold text-ink">{t.tpaName}</div>
                    <span className="inline-flex items-center gap-1 h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                      <Icon className="w-3 h-3" /> {t.rating}
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] text-ink-soft">
                    Programs: {programs.map((p, i) => (
                      <span key={p!.id}>
                        <Link href={`/mga/programs/${p!.id}`} className="text-brand-700 hover:underline">{p!.name}</Link>
                        {i < programs.length - 1 ? " · " : ""}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={cn("w-3.5 h-3.5", i < Math.round(t.claimSatisfaction) ? "fill-amber-400 text-amber-400" : "text-ink-line")} />
                  ))}
                  <span className="text-[11px] text-ink-mute ml-1 tabular-nums">{t.claimSatisfaction.toFixed(1)}</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <Metric k="Open" v={String(t.openClaims)} />
                <Metric k="Closed YTD" v={String(t.closedYTD)} />
                <Metric k="Cycle time" v={`${t.avgCycleTimeDays}d`} tone={t.avgCycleTimeDays > 25 ? "rose" : t.avgCycleTimeDays < 12 ? "emerald" : undefined} />
                <Metric k="Reopen rate" v={`${t.reopenedRate.toFixed(1)}%`} tone={t.reopenedRate > 5 ? "rose" : t.reopenedRate < 3 ? "emerald" : undefined} />
                <Metric k="Litigation" v={`${t.litigationRate.toFixed(1)}%`} tone={t.litigationRate > 10 ? "rose" : t.litigationRate < 3 ? "emerald" : undefined} />
                <Metric k="Avg fraud hits" v={String(t.avgFraudHits)} />
              </div>

              {t.rating === "Underperforming" && (
                <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-[12px] p-3 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <b>Corrective action plan:</b> 6-month audit started — quarterly TPA scorecard reviews,
                    cycle time target ≤22d, litigation target ≤8%. Re-evaluate at Sep '26.
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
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

function Metric({ k, v, tone }: { k: string; v: string; tone?: "rose" | "emerald" }) {
  const c = tone === "rose" ? "text-rose-700" : tone === "emerald" ? "text-emerald-700" : "text-ink";
  return (
    <div className="qi-card p-3">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-0.5 text-base font-bold tabular-nums ${c}`}>{v}</div>
    </div>
  );
}
