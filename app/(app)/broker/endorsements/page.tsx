"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Filter, Plus, ArrowUp, ArrowDown } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ENDORSEMENT_REQUESTS, type EndorsementRequest } from "@/lib/content/broker-deep";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const TONE: Record<EndorsementRequest["status"], { bg: string; fg: string }> = {
  Requested: { bg: "#EDE9FE", fg: "#581585" },
  "With UW": { bg: "#FEF3C7", fg: "#B45309" },
  Approved:  { bg: "#DBEAFE", fg: "#1D4ED8" },
  Bound:     { bg: "#DCFCE7", fg: "#15803D" },
  Declined:  { bg: "#FEE2E2", fg: "#B91C1C" },
};

export default function Page() {
  const [filter, setFilter] = useState<"ALL" | EndorsementRequest["status"]>("ALL");
  const filtered = useMemo(() => filter === "ALL" ? ENDORSEMENT_REQUESTS : ENDORSEMENT_REQUESTS.filter((e) => e.status === filter), [filter]);

  const totalImpact = ENDORSEMENT_REQUESTS.filter((e) => e.status !== "Declined").reduce((s, e) => s + e.premiumImpact, 0);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/broker" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Broker hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Broker · Endorsements</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Endorsement requests</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Mid-term policy changes — add locations, increase limits, schedule equipment, change coverage. Tracks state with the carrier underwriter.
          </p>
        </div>
        <Button><Plus className="w-4 h-4" /> New endorsement</Button>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <Stat k="Open requests" v={String(ENDORSEMENT_REQUESTS.filter((e) => e.status === "Requested" || e.status === "With UW").length)} sub="awaiting decision" tone="brand" />
        <Stat k="Approved (not bound)" v={String(ENDORSEMENT_REQUESTS.filter((e) => e.status === "Approved").length)} sub="awaiting effective" />
        <Stat k="Premium impact YTD" v={`$${totalImpact.toLocaleString()}`} sub="additional / return premium" />
      </div>

      <div className="qi-card p-3 flex items-center gap-2 flex-wrap">
        <Filter className="w-3.5 h-3.5 text-ink-mute" />
        {(["ALL", "Requested", "With UW", "Approved", "Bound", "Declined"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "h-7 px-2.5 rounded-full text-[11px] font-semibold border transition",
              filter === s ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
            )}
          >
            {s === "ALL" ? "All" : s}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map((e) => {
          const tone = TONE[e.status];
          return (
            <Card key={e.id} className="p-4">
              <div className="flex items-start gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-bold text-ink">{e.id}</span>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                      {e.status}
                    </span>
                    <span className="qi-chip !h-5 !px-2 !text-[10px]">{e.type}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-ink">{e.insured}</div>
                  <div className="text-[11px] text-ink-mute mt-0.5">
                    Policy <span className="font-mono">{e.policyNumber}</span> · <CompanyLink name={e.carrier} fallbackClass="text-ink-mute" /> · requested by {e.requestedBy}
                  </div>
                  <div className="mt-1 text-sm text-ink-soft">{e.description}</div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right text-[11px]">
                    <div className="text-ink-mute">Premium impact</div>
                    <div className={cn("text-base font-bold tabular-nums inline-flex items-center gap-1", e.premiumImpact >= 0 ? "text-rose-700" : "text-emerald-700")}>
                      {e.premiumImpact >= 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                      ${Math.abs(e.premiumImpact).toLocaleString()}
                    </div>
                    <div className="text-ink-mute mt-1">{new Date(e.requestedAt).toLocaleDateString()}{e.decidedAt && ` → ${new Date(e.decidedAt).toLocaleDateString()}`}</div>
                  </div>
                  {e.status === "Approved" && <Button size="md" className="!h-8 !px-2.5 !text-[11px]">Bind endorsement</Button>}
                </div>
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
