"use client";

import { Suspense } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  ArrowLeft, ArrowRight, ExternalLink, Mail, MapPin, Calendar, Users as UsersIcon,
  CheckCircle2, XCircle, Sparkles, Building2, LayoutDashboard,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CompanyAvatar, TypeBadge } from "@/components/directory/CompanyAvatar";
import { companyById, TYPE_BLURB } from "@/lib/content/directory";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const params = useParams<{ companyId: string }>();
  const c = companyById(params.companyId);
  if (!c) return notFound();

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <Link href={`/directory?type=${c.type}`} className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
          <ArrowLeft className="w-4 h-4" /> Back to directory
        </Link>
        <div className="flex items-center gap-2">
          {(c.type === "CARRIER" || c.type === "MGA" || c.type === "BROKER") && (
            <Link href={c.type === "CARRIER" ? "/carrier" : c.type === "MGA" ? "/mga" : "/broker"}>
              <Button variant="secondary">
                <LayoutDashboard className="w-4 h-4" />
                Open {c.type === "CARRIER" ? "carrier" : c.type === "MGA" ? "MGA" : "broker"} ops
              </Button>
            </Link>
          )}
          <Link href={`/leads/new?match=${c.id}`}>
            <Button>
              <Sparkles className="w-4 h-4" />
              Send a lead
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Hero */}
      <Card className="p-6 md:p-8">
        <div className="flex items-start gap-5">
          <CompanyAvatar company={c} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center flex-wrap gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-ink">{c.name}</h1>
              <TypeBadge type={c.type} />
              {c.highlight && (
                <span className="inline-flex items-center gap-1 h-6 px-2 rounded-full text-[10px] font-bold text-brand-700 bg-brand-50 border border-brand-100">
                  <Sparkles className="w-3 h-3" /> Featured
                </span>
              )}
            </div>
            <p className="text-ink-soft mt-1.5">{c.tagline}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-ink-mute">
              <span className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" /> {c.hq}</span>
              <span className="inline-flex items-center gap-1"><Calendar className="w-3 h-3" /> Founded {c.founded}</span>
              <span className="inline-flex items-center gap-1"><UsersIcon className="w-3 h-3" /> {c.employees} employees</span>
              <span className="text-ink-mute">·</span>
              <span className="text-ink-soft">{TYPE_BLURB[c.type]}</span>
            </div>
          </div>
        </div>

        <p className="mt-6 text-sm text-ink leading-relaxed">{c.description}</p>
      </Card>

      {/* KPI strip — carrier only */}
      {c.type === "CARRIER" && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {c.amBest && <Tile k="AM Best" v={c.amBest} />}
          {typeof c.gwpUsdBillions === "number" && <Tile k="US GWP" v={`$${c.gwpUsdBillions}B`} accent />}
          {typeof c.combinedRatio === "number" && <Tile k="Combined ratio" v={`${c.combinedRatio}%`} />}
          <Tile k="Quote API" v={c.ratesByApi ? "Available" : "—"} />
        </div>
      )}

      {/* Coverage + appetite */}
      <div className="grid md:grid-cols-[1.1fr_1fr] gap-4">
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Lines of business</div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {c.lobs.map((l) => <span key={l} className="qi-chip !h-7">{l}</span>)}
          </div>

          <div className="mt-5 text-[11px] uppercase tracking-wider font-semibold text-ink-mute">States</div>
          <div className="mt-2 text-sm text-ink">
            {c.states === "All 50" || c.states === "50 + DC" ? (
              <span>{c.states}</span>
            ) : (
              <div className="flex flex-wrap gap-1">
                {(c.selectedStates ?? []).map((s) => (
                  <span key={s} className="inline-flex items-center h-6 px-2 rounded-full text-[10px] font-semibold bg-brand-50 text-brand-700 border border-brand-100">{s}</span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-5 text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Channels served</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(c.channelsServed ?? []).map((ch) => (
              <span key={ch} className="inline-flex items-center h-6 px-2.5 rounded-full text-[11px] font-semibold bg-white border border-ink-line text-ink-soft">
                {ch}
              </span>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-emerald-700 inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" /> Appetite
          </div>
          <ul className="mt-2 space-y-1.5">
            {c.appetite.map((a) => (
              <li key={a} className="text-sm text-ink flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                {a}
              </li>
            ))}
          </ul>

          {c.appetiteRedFlags && c.appetiteRedFlags.length > 0 && (
            <>
              <div className="mt-5 text-[11px] uppercase tracking-wider font-semibold text-rose-700 inline-flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5" /> Outside appetite
              </div>
              <ul className="mt-2 space-y-1.5">
                {c.appetiteRedFlags.map((a) => (
                  <li key={a} className="text-sm text-ink flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </>
          )}
        </Card>
      </div>

      {/* Connect */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Connect</div>
        <div className="mt-3 grid md:grid-cols-3 gap-3">
          <ConnectTile
            icon={<Mail className="w-4 h-4" />}
            label="Submissions email"
            value={c.contactEmail}
            href={`mailto:${c.contactEmail}`}
          />
          <ConnectTile
            icon={<Calendar className="w-4 h-4" />}
            label="Appointment lead time"
            value={`${c.appointmentLeadTimeDays} business days`}
          />
          <ConnectTile
            icon={<Building2 className="w-4 h-4" />}
            label="Quote API"
            value={c.ratesByApi ? "Available — POST /quote" : "Not available"}
            href={c.ratesByApi ? "#" : undefined}
          />
        </div>

        <div className="mt-5 flex items-center gap-2">
          <Link href={`/leads/new?match=${c.id}`}>
            <Button>
              <Sparkles className="w-4 h-4" />
              Send a lead
            </Button>
          </Link>
          <a href={`mailto:${c.contactEmail}`}>
            <Button variant="secondary">
              <Mail className="w-4 h-4" />
              Email submissions
            </Button>
          </a>
          <Link href={`/directory?type=${c.type}`} className="qi-link text-sm ml-auto">
            More {c.type === "CARRIER" ? "carriers" : c.type === "BROKER" ? "brokers" : c.type === "WHOLESALER" ? "wholesalers" : "MGAs"} →
          </Link>
        </div>
      </Card>
    </div>
  );
}

function Tile({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${accent ? "text-brand-700" : "text-ink"}`}>{v}</div>
    </Card>
  );
}

function ConnectTile({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const inner = (
    <div className="qi-card p-4 flex items-start gap-3 transition hover:shadow-cardHover hover:-translate-y-0.5">
      <span className="w-9 h-9 rounded-tile bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{label}</div>
        <div className="text-sm font-semibold text-ink truncate">{value}</div>
      </div>
      {href && <ExternalLink className="w-3.5 h-3.5 text-ink-mute shrink-0 mt-1" />}
    </div>
  );
  return href ? <a href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer">{inner}</a> : inner;
}
