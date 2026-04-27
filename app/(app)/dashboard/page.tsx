"use client";

import Link from "next/link";
import { useSession } from "@/lib/session";
import { personaById } from "@/lib/personas";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import {
  ArrowRight, Sparkles, PlayCircle, Play,
  Boxes, Layers, Activity, Shield, BookOpen, Download, Share2, Users,
  UserPlus, ShieldCheck, FileText, Receipt, AlertTriangle, CreditCard, RefreshCcw, Scale,
  Building2, Plus,
} from "lucide-react";
import { DemoBanner } from "@/components/app/DemoBanner";
import type { BandKey } from "@/lib/tokens";

export default function DashboardPage() {
  const user = useSession((s) => s.user);
  const onboarding = useSession((s) => s.onboarding);
  const persona = personaById(onboarding.persona);

  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-10">
      <DemoBanner />

      {/* Greeting + primary CTA */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Qinsurance · v0.1
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
            Welcome back, {firstName}.
          </h1>
          <p className="text-ink-soft mt-1.5 max-w-xl">
            {persona
              ? `Your home is set to "${persona.title}." Below: every operational flow your role actually touches — not a brochure, real interactive features.`
              : "Below: every operational flow this portal opens — not a brochure, real interactive features. Pick one to jump in."}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Link href="/reinsurance/simulator">
            <Button variant="secondary">
              <Sparkles className="w-4 h-4" />
              Cession simulator
            </Button>
          </Link>
          <Link href="/chain">
            <Button variant="secondary">Value Chain</Button>
          </Link>
          <Link href="/flow/run">
            <Button>
              <PlayCircle className="w-4 h-4" />
              Run a policy <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* ============ OPERATIONAL FLOWS (the real features) ============ */}
      <section>
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-ink">Operate — 8 lifecycle flows</h2>
            <p className="text-sm text-ink-soft">
              Each stage is a multi-screen interactive feature. Data you enter in one stage threads into the next.
            </p>
          </div>
          <Link href="/flow/run" className="qi-link text-sm inline-flex items-center gap-1">
            Run all 8 end-to-end <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <FlowCard
            order={1}
            title="Acquire"
            blurb="Lead source → contact → prefill → rating → quote."
            href="/flow/acquire/try"
            icon={<UserPlus />}
            band="presale"
            screens={5}
          />
          <FlowCard
            order={2}
            title="Underwrite"
            blurb="Review → risk score → pricing → endorsements → reinsurance → bind."
            href="/flow/underwrite/try"
            icon={<ShieldCheck />}
            band="risk"
            screens={6}
          />
          <FlowCard
            order={3}
            title="Issue & Administer"
            blurb="Bound-risk summary → policy # → dec page → delivery."
            href="/flow/issue/try"
            icon={<FileText />}
            band="risk"
            screens={3}
          />
          <FlowCard
            order={4}
            title="Bill & Collect"
            blurb="Plan + cadence + method → installment schedule → payments → DSO."
            href="/flow/bill/try"
            icon={<Receipt />}
            band="financial"
            screens={3}
          />
          <FlowCard
            order={5}
            title="Claims"
            blurb="FNOL → coverage → triage → reserve → assignment → settlement → close."
            href="/flow/claims/try"
            icon={<AlertTriangle />}
            band="service"
            screens={7}
          />
          <FlowCard
            order={6}
            title="Payments"
            blurb="Approved claim → breakdown (deductible · LAE · subro · salvage) → disburse."
            href="/flow/payments/try"
            icon={<CreditCard />}
            band="financial"
            screens={2}
          />
          <FlowCard
            order={7}
            title="Renew / Retain"
            blurb="Reprice → retention curve → send offer or non-renew."
            href="/flow/renew/try"
            icon={<RefreshCcw />}
            band="strategy"
            screens={2}
          />
          <FlowCard
            order={8}
            title="Reinsurance cession"
            blurb="Per-policy cede % against the treaty → net retained premium + loss."
            href="/flow/reinsurance/try"
            icon={<Scale />}
            band="strategy"
            screens={1}
          />
        </div>
      </section>

      {/* ============ PARTNER OPS ============ */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-bold text-ink">Partner ops — day-to-day workspaces</h2>
          <p className="text-sm text-ink-soft">
            Each partner type has its own operational surface — pipelines, programs, renewals, due diligence.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <ExploreCard
            title="Carrier ops"
            blurb="Submissions pipeline · Book of business · Portfolio analytics · Reinsurance program."
            href="/carrier"
            icon={<Shield />}
            band="risk"
          />
          <ExploreCard
            title="MGA ops"
            blurb="Programs · Create program · Bordereaux · Fronting due diligence."
            href="/mga"
            icon={<Layers />}
            band="strategy"
          />
          <ExploreCard
            title="Broker ops"
            blurb="Account pipeline · Renewal calendar · Appointed markets."
            href="/broker"
            icon={<Users />}
            band="presale"
          />
          <ExploreCard
            title="Wholesale ops"
            blurb="Submissions kanban · E&S markets · Surplus-lines tax tracker."
            href="/wholesaler"
            icon={<Building2 />}
            band="financial"
          />
          <ExploreCard
            title="Reinsurer ops"
            blurb="Treaty book · Claims recoveries · Retrocessions · Renewal calendar · Portfolio."
            href="/reinsurer"
            icon={<Shield />}
            band="strategy"
          />
          <ExploreCard
            title="Customer portal"
            blurb="My policies · My claims · File a claim · Billing · Contacts."
            href="/insured"
            icon={<Users />}
            band="service"
          />
          <ExploreCard
            title="Captive insurer"
            blurb="Self-insured layer — tower, retained losses, capital, dividends to parent."
            href="/captive"
            icon={<Shield />}
            band="strategy"
          />
          <ExploreCard
            title="Agency management"
            blurb="Producers, licensing, commission splits, carrier contracts."
            href="/agency"
            icon={<Users />}
            band="presale"
          />
          <ExploreCard
            title="Templates library"
            blurb="Pitch decks · diligence · operating plans · strategy memos · compliance · models."
            href="/templates"
            icon={<FileText />}
            band="financial"
          />
          <ExploreCard
            title="M&A workspace"
            blurb="Deal pipeline · diligence · comps · valuation · integration."
            href="/ma"
            icon={<Layers />}
            band="strategy"
          />
        </div>
      </section>

      {/* ============ DISTRIBUTION ============ */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-bold text-ink">Distribution &amp; leads</h2>
          <p className="text-sm text-ink-soft">Carriers / Brokers / MGAs directory and the lead-management features that connect them.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <ExploreCard
            title="Distribution directory"
            blurb="Carriers · Brokers · Wholesalers · MGAs in the network."
            href="/directory"
            icon={<Building2 />}
            band="presale"
          />
          <ExploreCard
            title="List my company"
            blurb="7-step partner onboarding — type, profile, coverage, appetite, compliance, contact."
            href="/directory/onboard"
            icon={<UserPlus />}
            band="presale"
          />
          <ExploreCard
            title="Leads"
            blurb="Inbound capture, qualify, and pin matches against carrier appetite."
            href="/leads"
            icon={<Users />}
            band="strategy"
          />
          <ExploreCard
            title="New lead"
            blurb="Capture an inbound prospect from any source."
            href="/leads/new"
            icon={<Plus />}
            band="financial"
          />
        </div>
      </section>

      {/* ============ CROSS-CUTTING ============ */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-bold text-ink">Cross-cutting tools</h2>
          <p className="text-sm text-ink-soft">Documents, tickets, audit, reports, copilot.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <ExploreCard title="AI copilot"        blurb="Ask anything about your book — Copilot reads the data and links to the surfaces." href="/copilot"    icon={<Sparkles />} band="strategy" />
          <ExploreCard title="Reports"           blurb="Saved + template reports across LoB, claims, finance, distribution, reinsurance." href="/reports"    icon={<BookOpen />} band="financial" />
          <ExploreCard title="Documents library" blurb="Org-wide repository — treaty wordings, filings, bordereaux, contracts, audits." href="/documents"  icon={<FileText />} band="presale" />
          <ExploreCard title="Tickets"           blurb="Customer service queue with SLA + priority routing." href="/tickets"    icon={<AlertTriangle />} band="service" />
          <ExploreCard title="Audit log"         blurb="Every action — who, what, when, from where. Filterable by actor and action."   href="/audit"      icon={<Activity />} band="risk" />
          <ExploreCard title="API & webhooks"    blurb="Issue API keys, scope them, and route real-time events to your endpoints."     href="/settings/api" icon={<ShieldCheck />} band="strategy" />
        </div>
      </section>

      {/* ============ EXPLORE ============ */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-bold text-ink">Explore — the industry map</h2>
          <p className="text-sm text-ink-soft">Learn how the pieces fit together before (or while) running a flow.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <ExploreCard
            title="Value Chain (11 components)"
            blurb="KPMG 11-component chain with activities, KPIs, tools, and insurtech overlay."
            href="/chain"
            icon={<Boxes />}
            band="presale"
          />
          <ExploreCard
            title="Sub-sectors (22)"
            blurb="Commercial · Personal · L&H · Specialty — compare up to 3 side-by-side."
            href="/sectors"
            icon={<Layers />}
            band="risk"
          />
          <ExploreCard
            title="Lifecycle pipeline"
            blurb="Animated 8-stage flow, play/pause/0.5–2×, scrub bar, narration."
            href="/flow"
            icon={<Activity />}
            band="strategy"
          />
          <ExploreCard
            title="Reinsurance module"
            blurb="Treaty (QS · Surplus · XoL), Facultative, Flow, and the cession simulator."
            href="/reinsurance"
            icon={<Shield />}
            band="risk"
          />
          <ExploreCard
            title="Glossary (35 terms)"
            blurb="CAC, LAE, IBNR, XoL, Surplus Lines — deep-linked to where each shows up."
            href="/glossary"
            icon={<BookOpen />}
            band="financial"
          />
          <ExploreCard
            title="Workspace"
            blurb="Members, annotations, comments — all tied to components and stages."
            href="/workspace"
            icon={<Users />}
            band="service"
          />
        </div>
      </section>

      {/* ============ SHARE ============ */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-bold text-ink">Share &amp; export</h2>
          <p className="text-sm text-ink-soft">
            Use the Share / Export buttons inside each explorer, or open a clean embed directly.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <ExploreCard
            title="Export PNG / PDF"
            blurb="Current view PNG, full infographic PNG, persona-aware PDF report."
            href="/chain"
            icon={<Download />}
            band="presale"
          />
          <ExploreCard
            title="Embed in Notion / slides"
            blurb="3 iframe sizes (16:9 · 4:3 · card) with OG/Twitter unfurls."
            href="/embed/chain"
            icon={<Share2 />}
            band="strategy"
          />
          <ExploreCard
            title="Board-deck PDF"
            blurb="Cover page + chain + lifecycle + reinsurance + KPI appendix."
            href="/print/report"
            icon={<FileText />}
            band="service"
          />
        </div>
      </section>
    </div>
  );
}

/* ------------------------------ Cards ------------------------------ */

function FlowCard({
  order, title, blurb, href, icon, band, screens,
}: {
  order: number;
  title: string;
  blurb: string;
  href: string;
  icon: React.ReactNode;
  band: BandKey;
  screens: number;
}) {
  return (
    <Link href={href}>
      <Card interactive className="p-5 h-full relative group">
        <div className="flex items-center gap-2.5">
          <IconTile icon={icon} band={band} />
          <div className="ml-auto text-[10px] font-semibold text-ink-mute">#{order}</div>
        </div>
        <div className="mt-3 text-sm font-bold text-ink leading-tight">{title}</div>
        <div className="mt-1 text-xs text-ink-soft leading-snug">{blurb}</div>
        <div className="mt-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-brand-700 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-full">
            {screens} screen{screens === 1 ? "" : "s"}
          </span>
          <span className="text-[11px] text-brand-700 font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
            <Play className="w-3 h-3" /> Run
          </span>
        </div>
      </Card>
    </Link>
  );
}

function ExploreCard({
  title, blurb, href, icon, band,
}: {
  title: string;
  blurb: string;
  href: string;
  icon: React.ReactNode;
  band: BandKey;
}) {
  return (
    <Link href={href}>
      <Card interactive className="p-5 h-full group">
        <IconTile icon={icon} band={band} />
        <div className="mt-3 text-sm font-bold text-ink">{title}</div>
        <div className="mt-1 text-xs text-ink-soft leading-snug">{blurb}</div>
        <div className="mt-3 text-[11px] text-brand-700 font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
          Open <ArrowRight className="w-3 h-3" />
        </div>
      </Card>
    </Link>
  );
}
