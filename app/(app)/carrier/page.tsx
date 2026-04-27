"use client";

import Link from "next/link";
import { ArrowRight, Users, BookOpen, BarChart3, Shield, FileText, Layers, ShieldCheck, AlertTriangle, Handshake, GitBranch } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { SUBMISSIONS, BOOK, PORTFOLIO_BY_LOB } from "@/lib/content/carrier-ops";

export default function Page() {
  const newCount = SUBMISSIONS.filter((s) => s.stage === "NEW").length;
  const quotedCount = SUBMISSIONS.filter((s) => s.stage === "QUOTED").length;
  const inForce = BOOK.filter((p) => p.status === "InForce" || p.status === "PendingRenewal").length;
  const totalPremiumM = PORTFOLIO_BY_LOB.reduce((s, x) => s + x.premiumM, 0);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Carrier ops · Pinnacle P&amp;C</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Carrier workspace</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            The day-to-day a carrier runs: incoming submissions pipeline, in-force book of business,
            portfolio analytics, and the reinsurance program that backs all of it.
          </p>
        </div>
        <Link href="/directory/pinnacle-pc"><Button variant="secondary">View public profile <ArrowRight className="w-4 h-4" /></Button></Link>
      </div>

      {/* KPI strip */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat k="New submissions" v={String(newCount)} sub="awaiting clearance" tone="brand" />
        <Stat k="Quotes outstanding" v={String(quotedCount)} sub="working with brokers" />
        <Stat k="Policies in force" v={String(inForce)} sub="active book" />
        <Stat k="Estimated US GWP" v={`$${totalPremiumM}M`} sub="across all LoBs" />
      </div>

      {/* Operational features */}
      <section>
        <h2 className="text-lg font-bold text-ink mb-3">Day-to-day surfaces</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <FeatureCard
            href="/carrier/uw-desk"
            icon={<ShieldCheck />}
            title="Underwriter desk"
            blurb="Daily UW queue — referrals, bind authority, CAT exceptions, treaty reviews. Take a card to decide."
          />
          <FeatureCard
            href="/carrier/claims-desk"
            icon={<AlertTriangle />}
            title="Adjuster desk"
            blurb="Open claims by stage — FNOL triage, coverage, investigation, negotiation, awaiting auth, subrogation."
          />
          <FeatureCard
            href="/carrier/pipeline"
            icon={<Users />}
            title="Submissions pipeline"
            blurb="5-stage kanban: New · Cleared · Quoted · Bound · Lost. UW assignment, hit probability, days open."
          />
          <FeatureCard
            href="/carrier/book"
            icon={<BookOpen />}
            title="Book of business"
            blurb="In-force policies, renewal status, premium, agent of record. Filter by LoB / state / status."
          />
          <FeatureCard
            href="/carrier/portfolio"
            icon={<BarChart3 />}
            title="Portfolio analytics"
            blurb="Premium + loss ratio by LoB · state · channel. 8-quarter loss-ratio trend."
          />
          <FeatureCard
            href="/reinsurance/simulator"
            icon={<Shield />}
            title="Reinsurance program"
            blurb="Cession simulator — see surplus relief and combined-ratio shift live."
          />
          <FeatureCard
            href="/flow/run"
            icon={<FileText />}
            title="Run a policy end-to-end"
            blurb="Walk a policy through Acquire → Underwrite → Issue → Bill → Claims → Payments → Renew → Reinsurance."
          />
          <FeatureCard
            href="/carrier/appointments"
            icon={<Handshake />}
            title="Producer appointments"
            blurb="All appointed agents, brokers, wholesalers, MGAs. Production volume + loss ratio + contract dates."
          />
          <FeatureCard
            href="/carrier/filings"
            icon={<FileText />}
            title="SERFF filings"
            blurb="Rate / rule / form filings to state DOIs. Status, reviewer notes, effective dates."
          />
          <FeatureCard
            href="/carrier/schedule-p"
            icon={<GitBranch />}
            title="Schedule P"
            blurb="Statutory loss-development triangle with chain-ladder ultimate + IBNR projection."
          />
          <FeatureCard
            href="/directory?type=BROKER"
            icon={<Layers />}
            title="Distribution"
            blurb="Brokers and MGAs your carrier appoints. Manage relationships and appetite."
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
        <IconTile icon={icon} band="risk" />
        <div className="mt-3 text-sm font-bold text-ink">{title}</div>
        <div className="text-xs text-ink-soft mt-1 leading-snug">{blurb}</div>
        <div className="mt-3 text-[11px] text-brand-700 font-semibold inline-flex items-center gap-1">
          Open <ArrowRight className="w-3 h-3" />
        </div>
      </Card>
    </Link>
  );
}
