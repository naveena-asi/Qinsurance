"use client";

import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { TREATIES } from "@/lib/content/desk-data";
import { CompanyLink } from "@/components/directory/CompanyLink";

export default function Page() {
  // Treaties renew on the 1st of inception month. Compute days until next renewal.
  const today = new Date();
  const renewals = TREATIES.map((t) => {
    const inc = new Date(t.inception);
    const next = new Date(inc);
    while (next <= today) next.setFullYear(next.getFullYear() + 1);
    const days = Math.round((next.getTime() - today.getTime()) / 86400000);
    return { t, days, nextDate: next };
  }).sort((a, b) => a.days - b.days);

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/reinsurer" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Reinsurer hub
      </Link>

      <div>
        <div className="qi-chip mb-3">Reinsurer · Renewals</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Renewal calendar</h1>
        <p className="text-ink-soft mt-1.5">Treaties up for renewal — typical industry dates: 1/1, 4/1, 6/1, 7/1.</p>
      </div>

      <div className="space-y-2">
        {renewals.map(({ t, days, nextDate }) => (
          <Card key={t.id} className="p-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-ink">{t.id}</span>
                  <span className="text-[11px] text-ink-mute">{t.type}</span>
                </div>
                <div className="text-sm">
                  Cedent: <CompanyLink name={t.cedent} className="font-semibold" fallbackClass="text-ink font-semibold" /> · {t.lob}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-ink-mute inline-flex items-center gap-1"><Calendar className="w-3 h-3" /> Next renewal</div>
                <div className="text-sm font-bold text-ink">{nextDate.toLocaleDateString()}</div>
                <div className={`text-[11px] font-semibold ${days <= 30 ? "text-rose-700" : days <= 90 ? "text-amber-700" : "text-ink-soft"}`}>
                  {days} days
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
