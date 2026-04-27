"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { TREATIES, type Treaty } from "@/lib/content/desk-data";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const TYPE_TONE: Record<Treaty["type"], { bg: string; fg: string }> = {
  "Quota Share": { bg: "#EDE9FE", fg: "#581585" },
  "Surplus":     { bg: "#DBEAFE", fg: "#1D4ED8" },
  "XoL":         { bg: "#FCE7F3", fg: "#BE185D" },
  "Stop Loss":   { bg: "#FEF3C7", fg: "#B45309" },
};

const STATUS_TONE: Record<Treaty["status"], { bg: string; fg: string }> = {
  Active:    { bg: "#DCFCE7", fg: "#15803D" },
  Renewal:   { bg: "#FEF3C7", fg: "#B45309" },
  "Run-off": { bg: "#F3F4F6", fg: "#475569" },
};

export default function Page() {
  const [filter, setFilter] = useState<"ALL" | Treaty["status"]>("ALL");

  const filtered = useMemo(() => filter === "ALL" ? TREATIES : TREATIES.filter((t) => t.status === filter), [filter]);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/reinsurer" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Reinsurer hub
      </Link>

      <div>
        <div className="qi-chip mb-3">Reinsurer · Treaty book</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Treaty book</h1>
        <p className="text-ink-soft mt-1.5">All assumed treaties across cedents — quota share, surplus, XoL, stop-loss.</p>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {(["ALL", "Active", "Renewal", "Run-off"] as const).map((s) => {
          const active = filter === s;
          const count = s === "ALL" ? TREATIES.length : TREATIES.filter((t) => t.status === s).length;
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                "h-8 px-3 rounded-full text-[11px] font-semibold border transition inline-flex items-center gap-1.5",
                active ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {s}
              <span className={cn("text-[10px] tabular-nums", active ? "text-white/80" : "text-ink-mute")}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {filtered.map((t) => {
          const typeT = TYPE_TONE[t.type];
          const statusT = STATUS_TONE[t.status];
          const lossRatio = t.premiumYTD ? (t.lossYTD / t.premiumYTD) * 100 : 0;
          const earned = (t.premiumYTD / t.premiumExpected) * 100;
          return (
            <Card key={t.id} className="p-5">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-bold text-ink">{t.id}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: typeT.bg, color: typeT.fg }}>{t.type}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: statusT.bg, color: statusT.fg }}>{t.status}</span>
                  </div>
                  <div className="mt-1 text-sm">
                    Cedent: <CompanyLink name={t.cedent} className="font-semibold" fallbackClass="text-ink font-semibold" />
                  </div>
                  <div className="text-[11px] text-ink-mute">{t.lob} · inception {new Date(t.inception).toLocaleDateString()}</div>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-[11px]">
                  {t.cededShare !== undefined && <Cell k="Ceded share" v={`${t.cededShare}%`} />}
                  {t.cedingComm !== undefined && <Cell k="Ceding comm" v={`${t.cedingComm}%`} />}
                  {t.attachment !== undefined && <Cell k="Attachment" v={`$${(t.attachment / 1e6).toFixed(0)}M`} />}
                  {t.limit !== undefined && <Cell k="Limit" v={`$${(t.limit / 1e6).toFixed(0)}M`} />}
                  <Cell k="YTD premium" v={`$${(t.premiumYTD / 1e6).toFixed(2)}M`} />
                  <Cell k="YTD loss" v={`$${(t.lossYTD / 1e6).toFixed(2)}M`} />
                </div>
              </div>

              <div className="mt-4 grid md:grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center justify-between text-[10px] mb-1">
                    <span className="text-ink-mute uppercase tracking-wider font-semibold">Premium earned vs expected</span>
                    <span className="text-ink font-semibold">{earned.toFixed(0)}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-ink-line/60 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${Math.min(100, earned)}%`, background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[10px] mb-1">
                    <span className="text-ink-mute uppercase tracking-wider font-semibold">Loss ratio</span>
                    <span className="text-ink font-semibold">{lossRatio.toFixed(0)}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-ink-line/60 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${Math.min(100, lossRatio)}%`, background: lossRatio > 70 ? "#EF4444" : lossRatio > 50 ? "#F59E0B" : "#10B981" }} />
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

function Cell({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-ink-mute text-[10px]">{k}</div>
      <div className="text-ink font-semibold tabular-nums">{v}</div>
    </div>
  );
}
