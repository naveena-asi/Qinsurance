"use client";

import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MY_POLICIES } from "@/lib/content/insured-data";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const TONE = {
  Active:         { bg: "#DCFCE7", fg: "#15803D" },
  PendingRenewal: { bg: "#FEF3C7", fg: "#B45309" },
  Cancelled:      { bg: "#FEE2E2", fg: "#B91C1C" },
} as const;

export default function Page() {
  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/insured" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> My insurance
      </Link>

      <div>
        <div className="qi-chip mb-3">Customer · My policies</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">My policies</h1>
        <p className="text-ink-soft mt-1.5">Your in-force, pending-renewal, and historic policies.</p>
      </div>

      <div className="space-y-3">
        {MY_POLICIES.map((p) => {
          const tone = TONE[p.status];
          return (
            <Card key={p.id} className={cn("p-5", p.status === "Cancelled" && "opacity-70")}>
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="text-base font-bold text-ink">{p.lob}</div>
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                      {p.status === "PendingRenewal" ? "Pending renewal" : p.status}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-ink-soft mt-0.5">{p.policyNumber}</div>
                  <div className="text-[11px] text-ink-mute mt-0.5">
                    Carrier: <CompanyLink name={p.carrier} fallbackClass="text-ink-mute" />
                  </div>
                  {p.property && <div className="text-[11px] text-ink-soft mt-1">{p.property}</div>}
                </div>
                <div className="grid grid-cols-3 gap-3 text-[11px]">
                  <Cell k="Premium" v={`$${p.premium.toLocaleString()}/yr`} />
                  <Cell k="Effective" v={new Date(p.effective).toLocaleDateString()} />
                  <Cell k="Expires" v={new Date(p.expires).toLocaleDateString()} />
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="secondary"><Download className="w-4 h-4" /> Dec page</Button>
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
