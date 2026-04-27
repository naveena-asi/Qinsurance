"use client";

import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MY_CLAIMS } from "@/lib/content/insured-data";

const TONE = {
  Reported:       { bg: "#EDE9FE", fg: "#581585" },
  "Under Review": { bg: "#FEF3C7", fg: "#B45309" },
  Approved:       { bg: "#DBEAFE", fg: "#1D4ED8" },
  Paid:           { bg: "#DCFCE7", fg: "#15803D" },
  Denied:         { bg: "#FEE2E2", fg: "#B91C1C" },
} as const;

export default function Page() {
  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/insured" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> My insurance
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Customer · My claims</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">My claims</h1>
          <p className="text-ink-soft mt-1.5">Status + last update from each adjuster, in plain English.</p>
        </div>
        <Link href="/insured/file-claim">
          <Button><AlertTriangle className="w-4 h-4" /> File a new claim</Button>
        </Link>
      </div>

      <div className="space-y-3">
        {MY_CLAIMS.map((c) => {
          const tone = TONE[c.status];
          return (
            <Card key={c.id} className="p-5">
              <div className="flex items-start gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="font-mono text-sm font-bold text-ink">{c.claimNumber}</div>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{c.status}</span>
                  </div>
                  <div className="text-sm text-ink mt-1">{c.description}</div>
                  <div className="text-[11px] text-ink-mute mt-1">
                    Loss date {new Date(c.lossDate).toLocaleDateString()} · Policy {c.policyNumber}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <Cell k={c.status === "Paid" ? "Paid" : "Reserve"} v={`$${c.reserveOrPaid.toLocaleString()}`} />
                  <Cell k="Last update" v={new Date(c.lastUpdate).toLocaleDateString()} />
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
      <div className="text-ink-mute">{k}</div>
      <div className="text-ink font-semibold whitespace-nowrap">{v}</div>
    </div>
  );
}
