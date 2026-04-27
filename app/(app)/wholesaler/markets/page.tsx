"use client";

import Link from "next/link";
import { ArrowLeft, Mail, Clock } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { MARKETS } from "@/lib/content/wholesaler-ops";
import { CompanyLink } from "@/components/directory/CompanyLink";

export default function Page() {
  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/wholesaler" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Wholesale hub
      </Link>

      <div>
        <div className="qi-chip mb-3">Wholesale · Markets</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">E&amp;S markets</h1>
        <p className="text-ink-soft mt-1.5">
          Lloyd's syndicates, E&amp;S carriers, and MGAs the wholesale shop has appointments with.
          Click a name to see its directory profile.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {MARKETS.map((m) => (
          <Card key={m.name} className="p-5">
            <div className="flex items-center gap-2 flex-wrap">
              <CompanyLink name={m.name} className="text-base font-bold" fallbackClass="text-base font-bold text-ink" />
              <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold bg-brand-50 text-brand-700 border border-brand-100">{m.type}</span>
            </div>

            <div className="mt-3 text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Appetite</div>
            <ul className="mt-1 space-y-1">
              {m.appetite.map((a) => (
                <li key={a} className="text-sm text-ink flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-brand-500 shrink-0" />
                  {a}
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-3 border-t border-brand-100 grid grid-cols-2 gap-2 text-[11px]">
              <div className="inline-flex items-center gap-1.5"><Mail className="w-3 h-3 text-ink-mute" /><span className="text-ink-soft truncate">{m.contactEmail}</span></div>
              <div className="inline-flex items-center gap-1.5 justify-end"><Clock className="w-3 h-3 text-ink-mute" /><span className="text-ink font-semibold">{m.averageQuoteDays}d quote</span></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
