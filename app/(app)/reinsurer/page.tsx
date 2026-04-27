"use client";

import Link from "next/link";
import { ArrowRight, FileText, Receipt, Layers, Calendar, BarChart3, Shield } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { TREATIES, RECOVERIES, RETROS } from "@/lib/content/desk-data";

export default function Page() {
  const active = TREATIES.filter((t) => t.status === "Active");
  const renewal = TREATIES.filter((t) => t.status === "Renewal");
  const totalAssumed = active.reduce((s, t) => s + t.premiumYTD, 0);
  const totalLoss = active.reduce((s, t) => s + t.lossYTD, 0);
  const pendingRecoveries = RECOVERIES.filter((r) => r.status === "Pending").reduce((s, r) => s + r.recoveryDue, 0);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Reinsurer ops · Ironwood Re</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Reinsurer workspace</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Treaty book, claims recoveries from cedents, retrocessions out to your panel.
            The capital-management layer beneath every primary carrier.
          </p>
        </div>
        <Link href="/directory/ironwood-re"><Button variant="secondary">View public profile <ArrowRight className="w-4 h-4" /></Button></Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat k="Active treaties" v={String(active.length)} sub={`${renewal.length} up for renewal`} tone="brand" />
        <Stat k="YTD assumed premium" v={`$${(totalAssumed / 1e6).toFixed(1)}M`} sub="across treaty book" />
        <Stat k="YTD loss" v={`$${(totalLoss / 1e6).toFixed(1)}M`} sub="paid + reserved" />
        <Stat k="Pending recoveries" v={`$${(pendingRecoveries / 1e6).toFixed(2)}M`} sub="invoiced to cedents" tone="rose" />
      </div>

      <section>
        <h2 className="text-lg font-bold text-ink mb-3">Day-to-day surfaces</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <FeatureCard href="/reinsurer/treaties"  icon={<FileText />} title="Treaty book"        blurb="Active treaties — quota share, surplus, XoL, stop-loss. Cedent-by-cedent." />
          <FeatureCard href="/reinsurer/recoveries" icon={<Receipt />}  title="Claims recoveries" blurb="Cedent loss invoices waiting on payment. Pending · paid · disputed." />
          <FeatureCard href="/reinsurer/retro"      icon={<Layers />}   title="Retrocessions"     blurb="Risk you cede out to your panel — Hannover Re, Swiss Re, Lloyd's." />
          <FeatureCard href="/reinsurer/renewals"   icon={<Calendar />} title="Renewal calendar"  blurb="Treaties up for 1/1, 7/1, 4/1 renewals — submission, terms, signed." />
          <FeatureCard href="/reinsurer/portfolio"  icon={<BarChart3 />}title="Portfolio analytics" blurb="Loss ratio by cedent, by line, by attachment layer. CAT exposure heatmap." />
          <FeatureCard href="/reinsurance/simulator" icon={<Shield />}  title="Cession simulator" blurb="Move ceded-% slider — see surplus relief and combined ratio shift." />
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
