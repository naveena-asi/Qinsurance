"use client";

import Link from "next/link";
import { ArrowRight, Users, Calendar, Building2, FileText, DollarSign, FilePlus, Edit3 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { ACCOUNTS, RENEWALS } from "@/lib/content/broker-ops";

export default function Page() {
  const inFlight = ACCOUNTS.filter((a) => a.stage === "MARKETING" || a.stage === "QUOTED").length;
  const next30 = RENEWALS.filter((r) => {
    const days = Math.round((new Date(r.expires).getTime() - Date.now()) / 86400000);
    return days <= 30 && days > 0;
  }).length;
  const totalEstPremium = ACCOUNTS.filter((a) => a.stage !== "LOST").reduce((s, a) => s + a.premiumEstimate, 0);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Broker ops · Axis Commercial Brokerage</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Broker workspace</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Pipeline, renewals, and the markets you place into. Brokers own the relationship with the
            insured — these surfaces help you keep accounts in flight and renewals from slipping.
          </p>
        </div>
        <Link href="/directory/axis-brokerage"><Button variant="secondary">View public profile <ArrowRight className="w-4 h-4" /></Button></Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat k="Active pipeline" v={String(inFlight)} sub="marketing + quoted" tone="brand" />
        <Stat k="Renewals next 30d" v={String(next30)} sub="needs attention" />
        <Stat k="Pipeline est. premium" v={`$${(totalEstPremium / 1000).toFixed(0)}K`} sub="across all stages" />
        <Stat k="Win rate (90d)" v={"31%"} sub="bound / quoted" />
      </div>

      <section>
        <h2 className="text-lg font-bold text-ink mb-3">Day-to-day surfaces</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <FeatureCard
            href="/broker/pipeline"
            icon={<Users />}
            title="Account pipeline"
            blurb="5-stage kanban: Prospect · Marketing · Quoted · Bound · Lost. Track markets approached and quotes in."
          />
          <FeatureCard
            href="/broker/renewals"
            icon={<Calendar />}
            title="Renewal calendar"
            blurb="30 / 60 / 90 / 180-day buckets — every account up for renewal across the book."
          />
          <FeatureCard
            href="/broker/markets"
            icon={<Building2 />}
            title="Appointed markets"
            blurb="Your carrier + MGA appointments. YTD volume, hit ratio, contingent eligibility."
          />
          <FeatureCard
            href="/broker/commissions"
            icon={<DollarSign />}
            title="Commissions tracker"
            blurb="YTD earned + paid commissions across markets. Contingent tiers + outstanding."
          />
          <FeatureCard
            href="/broker/cois"
            icon={<FilePlus />}
            title="Certificates of Insurance"
            blurb="ACORD 25 / 28 issuance — landlord, vendor, project bonds, subcontractors."
          />
          <FeatureCard
            href="/broker/endorsements"
            icon={<Edit3 />}
            title="Endorsement requests"
            blurb="Mid-term policy changes — add location, increase limit, schedule equipment."
          />
          <FeatureCard
            href="/leads"
            icon={<FileText />}
            title="Inbound leads"
            blurb="Capture inbound prospects and route them to the right market."
          />
          <FeatureCard
            href="/flow/run"
            icon={<ArrowRight />}
            title="Run a quote end-to-end"
            blurb="Walk an account through Acquire → Underwrite → Issue."
          />
        </div>
      </section>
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

function FeatureCard({ href, icon, title, blurb }: { href: string; icon: React.ReactNode; title: string; blurb: string }) {
  return (
    <Link href={href}>
      <Card interactive className="p-5 h-full">
        <IconTile icon={icon} band="presale" />
        <div className="mt-3 text-sm font-bold text-ink">{title}</div>
        <div className="text-xs text-ink-soft mt-1 leading-snug">{blurb}</div>
        <div className="mt-3 text-[11px] text-brand-700 font-semibold inline-flex items-center gap-1">
          Open <ArrowRight className="w-3 h-3" />
        </div>
      </Card>
    </Link>
  );
}
