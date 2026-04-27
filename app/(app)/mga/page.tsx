"use client";

import Link from "next/link";
import { ArrowRight, Layers, FileText, Shield, CheckCircle2, Plus, Building2, Calendar, Gauge, Stethoscope } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { PROGRAMS, BORDEREAUX, DUE_DILIGENCE } from "@/lib/content/mga-ops";

export default function Page() {
  const active = PROGRAMS.filter((p) => p.status === "ACTIVE");
  const totalGwpM = active.reduce((s, p) => s + p.livePremiumM, 0);
  const ddOpen = DUE_DILIGENCE.filter((d) => d.status !== "COMPLETE").length;
  const draftBordereaux = BORDEREAUX.filter((b) => b.status === "Draft").length;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">MGA ops · BlueLine Cyber</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">MGA workspace</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Programs are the unit of work for an MGA — each one is a defined book with carrier paper,
            reinsurance panel, and underwriting rules. Manage capacity, ship bordereaux, run due diligence.
          </p>
        </div>
        <Link href="/directory/blueline-cyber"><Button variant="secondary">View public profile <ArrowRight className="w-4 h-4" /></Button></Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat k="Active programs" v={String(active.length)} sub={`of ${PROGRAMS.length} total`} tone="brand" />
        <Stat k="YTD GWP" v={`$${totalGwpM.toFixed(1)}M`} sub="across active programs" />
        <Stat k="Draft bordereaux" v={String(draftBordereaux)} sub="need submission" />
        <Stat k="Due diligence open" v={String(ddOpen)} sub="across all programs" />
      </div>

      <section>
        <h2 className="text-lg font-bold text-ink mb-3">Day-to-day surfaces</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <FeatureCard
            href="/mga/programs"
            icon={<Layers />}
            title="Programs"
            blurb="All active, pending, paused, draft programs. Carrier paper + reinsurance panel + UW rules."
          />
          <FeatureCard
            href="/mga/programs/new"
            icon={<Plus />}
            title="Create a program"
            blurb="6-step wizard: basics → target market → carrier paper → reinsurance → UW rules → review."
          />
          <FeatureCard
            href="/mga/bordereaux"
            icon={<FileText />}
            title="Bordereaux"
            blurb="Monthly cession reports to fronting carriers and reinsurers. Draft → Submitted → Reconciled."
          />
          <FeatureCard
            href="/mga/diligence"
            icon={<CheckCircle2 />}
            title="Due diligence"
            blurb="13-item checklist for fronting-carrier audit: financial · regulatory · operational · reinsurance · legal."
          />
          <FeatureCard
            href="/mga/treaty-renewals"
            icon={<Calendar />}
            title="Treaty renewals"
            blurb="Reinsurance treaties up for renewal across all programs. Status, days-out, broker, ceded share."
          />
          <FeatureCard
            href="/mga/capacity"
            icon={<Gauge />}
            title="Capacity utilisation"
            blurb="YTD GWP vs. committed capacity per program. Pace alerts when programs approach the cap."
          />
          <FeatureCard
            href="/mga/claims-oversight"
            icon={<Stethoscope />}
            title="TPA performance"
            blurb="Third-party administrator scorecards. Cycle time, reopen rate, litigation, satisfaction."
          />
          <FeatureCard
            href="/directory?type=CARRIER"
            icon={<Building2 />}
            title="Fronting carriers"
            blurb="Browse and connect with carriers offering paper for new programs."
          />
          <FeatureCard
            href="/reinsurance/simulator"
            icon={<Shield />}
            title="Cession simulator"
            blurb="Model program economics — ceded share, ceding commission, net retained."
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
        <IconTile icon={icon} band="strategy" />
        <div className="mt-3 text-sm font-bold text-ink">{title}</div>
        <div className="text-xs text-ink-soft mt-1 leading-snug">{blurb}</div>
        <div className="mt-3 text-[11px] text-brand-700 font-semibold inline-flex items-center gap-1">
          Open <ArrowRight className="w-3 h-3" />
        </div>
      </Card>
    </Link>
  );
}
