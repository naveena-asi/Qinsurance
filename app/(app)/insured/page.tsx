"use client";

import Link from "next/link";
import { ArrowRight, FileText, AlertTriangle, CreditCard, MessageCircle, Shield, BookOpen, Edit3, Folder } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { MY_POLICIES, MY_CLAIMS, MY_CONTACTS } from "@/lib/content/insured-data";
import { CompanyLink } from "@/components/directory/CompanyLink";

export default function Page() {
  const active = MY_POLICIES.filter((p) => p.status === "Active");
  const open = MY_CLAIMS.filter((c) => c.status === "Reported" || c.status === "Under Review" || c.status === "Approved");

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Customer portal · Marlow &amp; Finch Bookshop</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">My insurance</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Your policies, your claims, and how to reach your carriers and adjusters.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/insured/file-claim">
            <button className="qi-btn-primary">
              <AlertTriangle className="w-4 h-4" /> File a claim
            </button>
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat k="Active policies" v={String(active.length)} sub={`across ${new Set(active.map((p) => p.carrier)).size} carriers`} tone="brand" />
        <Stat k="Open claims" v={String(open.length)} sub="with adjusters" />
        <Stat k="Annual premium" v={`$${active.reduce((s, p) => s + p.premium, 0).toLocaleString()}`} sub="combined" />
        <Stat k="Next payment" v={"Jun 15"} sub="$1,155 ACH (PC-2026-0482)" />
      </div>

      <section>
        <h2 className="text-lg font-bold text-ink mb-3">Quick actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <FeatureCard href="/insured/policies"   icon={<FileText />}   title="My policies"   blurb="Active, pending renewal, cancelled. Dec page download." />
          <FeatureCard href="/insured/claims"     icon={<AlertTriangle />} title="My claims"  blurb="Status, reserve, last update from your adjuster." />
          <FeatureCard href="/insured/file-claim" icon={<MessageCircle />} title="File a claim" blurb="Loss type, photos, description — sent straight to FNOL." />
          <FeatureCard href="/insured/billing"      icon={<CreditCard />}  title="Billing"            blurb="Invoices, schedule, autopay setup." />
          <FeatureCard href="/insured/endorsements" icon={<Edit3 />}       title="Endorsement requests" blurb="Add equipment / locations / limits. Sent to your broker." />
          <FeatureCard href="/insured/documents"    icon={<Folder />}      title="Documents library"   blurb="Dec pages, policy wordings, COIs, invoices, claim letters." />
          <FeatureCard href="/glossary"             icon={<BookOpen />}    title="Insurance terms"    blurb="Plain-English definitions of LR, LAE, deductible, etc." />
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink mb-3">Active policies</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {active.map((p) => (
            <Card key={p.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-bold text-ink">{p.lob}</div>
                  <div className="text-[11px] text-ink-mute">
                    Carrier: <CompanyLink name={p.carrier} fallbackClass="text-ink-mute" />
                  </div>
                  <div className="font-mono text-[11px] text-ink-soft mt-1">{p.policyNumber}</div>
                </div>
                <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">Active</span>
              </div>
              {p.property && <div className="mt-3 text-[11px] text-ink-soft">{p.property}</div>}
              <div className="mt-4 grid grid-cols-3 gap-2 text-[11px]">
                <Cell k="Premium" v={`$${p.premium.toLocaleString()}/yr`} />
                <Cell k="Effective" v={new Date(p.effective).toLocaleDateString()} />
                <Cell k="Expires" v={new Date(p.expires).toLocaleDateString()} />
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink mb-3">My contacts</h2>
        <div className="grid md:grid-cols-3 gap-3">
          {MY_CONTACTS.map((c) => (
            <Card key={c.email} className="p-4">
              <div className="text-sm font-bold text-ink">{c.name}</div>
              <div className="text-[11px] text-ink-mute mt-0.5">{c.role}</div>
              <div className="mt-2 text-[11px] text-ink-soft">
                <CompanyLink name={c.carrier} fallbackClass="text-ink-soft" />
              </div>
              <a href={`mailto:${c.email}`} className="mt-2 inline-block qi-link text-[12px] break-all">{c.email}</a>
            </Card>
          ))}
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
        <IconTile icon={icon} band="service" />
        <div className="mt-3 text-sm font-bold text-ink">{title}</div>
        <div className="text-xs text-ink-soft mt-1 leading-snug">{blurb}</div>
        <div className="mt-3 text-[11px] text-brand-700 font-semibold inline-flex items-center gap-1">
          Open <ArrowRight className="w-3 h-3" />
        </div>
      </Card>
    </Link>
  );
}

function Cell({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-ink-mute">{k}</div>
      <div className="text-ink font-semibold truncate">{v}</div>
    </div>
  );
}
