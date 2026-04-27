"use client";

import Link from "next/link";
import { ArrowRight, Inbox, Building2, FileText, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { WHOLESALE_SUBMISSIONS, SURPLUS_LINES_TAXES } from "@/lib/content/wholesaler-ops";

export default function Page() {
  const inbox = WHOLESALE_SUBMISSIONS.filter((s) => s.status === "INBOX").length;
  const placing = WHOLESALE_SUBMISSIONS.filter((s) => s.status === "PLACING").length;
  const quoted = WHOLESALE_SUBMISSIONS.filter((s) => s.status === "QUOTED").length;
  const overdue = SURPLUS_LINES_TAXES.filter((t) => t.status === "Overdue").length;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Wholesale ops · AmWest Wholesale</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Wholesale workspace</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Submissions in from retail brokers; placements out to E&amp;S markets, Lloyd's, MGAs.
            Diligent-search affidavits and surplus-lines tax compliance per state.
          </p>
        </div>
        <Link href="/directory/amwest-wholesale"><Button variant="secondary">View public profile <ArrowRight className="w-4 h-4" /></Button></Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat k="Inbox" v={String(inbox)} sub="from retail brokers" tone="brand" />
        <Stat k="Placing" v={String(placing)} sub="out to E&S markets" />
        <Stat k="Quoted (open)" v={String(quoted)} sub="awaiting bind" />
        <Stat k="Overdue tax filings" v={String(overdue)} sub="across states" tone={overdue > 0 ? "rose" : undefined} />
      </div>

      <section>
        <h2 className="text-lg font-bold text-ink mb-3">Day-to-day surfaces</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <FeatureCard
            href="/wholesaler/pipeline"
            icon={<Inbox />}
            title="Submissions pipeline"
            blurb="5-stage kanban: Inbox · Placing · Quoted · Bound · Declined. Per-submission diligent-search status."
          />
          <FeatureCard
            href="/wholesaler/markets"
            icon={<Building2 />}
            title="E&S markets"
            blurb="Lloyd's syndicates, E&S carriers, MGAs your wholesale shop has appointments with."
          />
          <FeatureCard
            href="/wholesaler/tax"
            icon={<FileText />}
            title="Surplus-lines tax"
            blurb="Per-state filing tracker — rate, YTD tax owed, due date, status."
          />
          <FeatureCard
            href="/directory?type=BROKER"
            icon={<ArrowRight />}
            title="Retail broker network"
            blurb="The retail brokers sending submissions in to your shop."
          />
        </div>
      </section>
    </div>
  );
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "rose" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "rose" ? "text-rose-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}

function FeatureCard({ href, icon, title, blurb }: { href: string; icon: React.ReactNode; title: string; blurb: string }) {
  return (
    <Link href={href}>
      <Card interactive className="p-5 h-full">
        <IconTile icon={icon} band="financial" />
        <div className="mt-3 text-sm font-bold text-ink">{title}</div>
        <div className="text-xs text-ink-soft mt-1 leading-snug">{blurb}</div>
        <div className="mt-3 text-[11px] text-brand-700 font-semibold inline-flex items-center gap-1">
          Open <ArrowRight className="w-3 h-3" />
        </div>
      </Card>
    </Link>
  );
}
