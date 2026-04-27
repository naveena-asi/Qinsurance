"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, AlertTriangle, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CAPACITY } from "@/lib/content/mga-deep";
import { programById } from "@/lib/content/mga-ops";
import { cn } from "@/lib/cn";

export default function Page() {
  const totalCap = CAPACITY.reduce((s, c) => s + c.capacityM, 0);
  const totalYtd = CAPACITY.reduce((s, c) => s + c.ytdGwpM, 0);
  const totalForecast = CAPACITY.reduce((s, c) => s + c.forecastFullYearM, 0);
  const utilization = totalCap > 0 ? totalForecast / totalCap : 0;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/mga" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> MGA hub
      </Link>

      <div>
        <div className="qi-chip mb-3">MGA · Capacity</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Capacity utilisation</h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          How much carrier paper each program is consuming vs. committed capacity. Pace is annualised
          run-rate — over 100% means you're approaching the cap.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <Stat k="Committed capacity" v={`$${totalCap.toFixed(0)}M`} sub="across all programs" />
        <Stat k="YTD GWP" v={`$${totalYtd.toFixed(1)}M`} sub="actual year-to-date" tone="brand" />
        <Stat k="Forecast full-year" v={`$${totalForecast.toFixed(0)}M`} sub={`${(utilization * 100).toFixed(0)}% of capacity`} tone={utilization > 0.95 ? "rose" : "emerald"} />
      </div>

      <div className="space-y-3">
        {CAPACITY.map((c) => {
          const program = programById(c.programId);
          if (!program) return null;
          const ytdPct = (c.ytdGwpM / c.capacityM) * 100;
          const forecastPct = (c.forecastFullYearM / c.capacityM) * 100;
          const overCap = forecastPct > 100;
          return (
            <Card key={c.programId} className={cn("p-5", overCap && "border-rose-200 bg-rose-50/20")}>
              <div className="flex items-start gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link href={`/mga/programs/${c.programId}`} className="text-sm font-bold text-ink hover:text-brand-700">
                      {program.name}
                    </Link>
                    <span className="text-[11px] text-ink-mute">{program.lob}</span>
                    {overCap && (
                      <span className="inline-flex items-center gap-1 h-5 px-2 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                        <AlertTriangle className="w-3 h-3" /> Over capacity
                      </span>
                    )}
                    {c.pace > 0.7 && c.pace < 1 && (
                      <span className="inline-flex items-center gap-1 h-5 px-2 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                        <TrendingUp className="w-3 h-3" /> Approaching cap
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-ink-mute mt-0.5">
                    Fronted by <span className="text-ink font-semibold">{program.fronting.carrierName}</span> · {c.monthsElapsed} months elapsed
                  </div>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-[11px]">
                  <Cell k="Capacity" v={`$${c.capacityM}M`} />
                  <Cell k="YTD GWP" v={`$${c.ytdGwpM.toFixed(1)}M`} />
                  <Cell k="Forecast" v={`$${c.forecastFullYearM.toFixed(1)}M`} tone={overCap ? "rose" : undefined} />
                  <Cell k="Pace" v={`${(c.pace * 100).toFixed(0)}%`} tone={c.pace > 1 ? "rose" : c.pace > 0.7 ? "amber" : undefined} />
                </div>
              </div>

              {/* Capacity bar with pace marker */}
              <div className="mt-4">
                <div className="relative h-4 rounded-full bg-ink-line/40 overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ width: `${Math.min(100, ytdPct)}%`, background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 rounded-full opacity-50"
                    style={{ width: `${Math.min(100, forecastPct)}%`, background: overCap ? "linear-gradient(90deg,#EF4444,#DC2626)" : "linear-gradient(90deg,#9c4dcc,#9c4dcc)" }}
                  />
                  {/* 100% marker */}
                  <div className="absolute top-0 bottom-0 w-px bg-ink" style={{ left: "100%" }} />
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-ink-mute">
                  <span>YTD {ytdPct.toFixed(0)}%</span>
                  <span>Forecast {forecastPct.toFixed(0)}%</span>
                  <span>Cap 100%</span>
                </div>
              </div>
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

function Cell({ k, v, tone }: { k: string; v: string; tone?: "rose" | "amber" }) {
  const c = tone === "rose" ? "text-rose-700" : tone === "amber" ? "text-amber-700" : "text-ink";
  return (
    <div>
      <div className="text-ink-mute text-[10px]">{k}</div>
      <div className={`font-semibold tabular-nums ${c}`}>{v}</div>
    </div>
  );
}
