"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Download, Share2, FileText, ListChecks, Briefcase, Layers, Calculator, ShieldCheck, Users, Eye, Loader2, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { templateById, type TemplateCategory } from "@/lib/content/templates";
import { downloadTemplate } from "@/lib/template-export";
import { copyToClipboard } from "@/lib/export";
import { personaById } from "@/lib/personas";
import { componentById } from "@/lib/content/components";
import { stageById } from "@/lib/content/stages";
import { sectorById } from "@/lib/content/sectors";

const CAT_TONE: Record<TemplateCategory, { bg: string; fg: string; icon: React.ComponentType<{ className?: string }> }> = {
  "Pitch Deck":      { bg: "#EDE9FE", fg: "#581585", icon: Briefcase },
  "Diligence":       { bg: "#FEE2E2", fg: "#B91C1C", icon: ListChecks },
  "Operating Plan":  { bg: "#DBEAFE", fg: "#1D4ED8", icon: FileText },
  "Strategy Memo":   { bg: "#FCE7F3", fg: "#BE185D", icon: Layers },
  "Compliance":      { bg: "#FEF3C7", fg: "#B45309", icon: ShieldCheck },
  "Financial Model": { bg: "#DCFCE7", fg: "#15803D", icon: Calculator },
};

export default function Page() {
  const params = useParams<{ templateId: string }>();
  const t = templateById(params.templateId);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [shared, setShared] = useState(false);

  if (!t) return notFound();
  const tone = CAT_TONE[t.category];
  const Icon = tone.icon;
  const fileExt = t.format === "Spreadsheet" ? "CSV" : "PDF";

  async function onDownload() {
    if (!t) return;
    setDownloading(true);
    try {
      await downloadTemplate(t);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2200);
    } finally {
      setDownloading(false);
    }
  }

  async function onShare() {
    if (typeof window === "undefined") return;
    await copyToClipboard(window.location.href);
    setShared(true);
    setTimeout(() => setShared(false), 1800);
  }

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/templates" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> All templates
      </Link>

      {/* Hero */}
      <Card className="p-6 md:p-7">
        <div className="flex items-start gap-4 flex-wrap">
          <span className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ background: tone.bg, color: tone.fg }}>
            <Icon className="w-6 h-6" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{t.category}</span>
              <span className="text-[11px] text-ink-mute">{t.format}</span>
              <span className="text-[11px] text-ink-mute">·</span>
              <span className="text-[11px] text-ink-mute">{t.estPages}</span>
              <span className="text-[11px] text-ink-mute">·</span>
              <span className={`inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold ${
                t.difficulty === "Quick" ? "bg-emerald-100 text-emerald-700" :
                t.difficulty === "Standard" ? "bg-amber-100 text-amber-800" :
                "bg-rose-100 text-rose-700"
              }`}>{t.difficulty}</span>
            </div>
            <h1 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight text-ink">{t.title}</h1>
            <p className="text-ink-soft mt-2 leading-relaxed">{t.description}</p>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-brand-100 flex items-center gap-2 flex-wrap">
          <Link href={`/templates/${t.id}/view`}>
            <Button><Eye className="w-4 h-4" /> View template</Button>
          </Link>
          <Button variant="secondary" onClick={onDownload} disabled={downloading}>
            {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : downloaded ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Download className="w-4 h-4" />}
            {downloading ? "Generating…" : downloaded ? "Downloaded" : `Download ${fileExt}`}
          </Button>
          <Button variant="secondary" onClick={onShare}>
            {shared ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            {shared ? "Link copied" : "Share"}
          </Button>
        </div>
      </Card>

      {/* What's inside */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3">What's inside ({t.sections.length} sections)</div>
        <ol className="space-y-2 list-none">
          {t.sections.map((s, i) => (
            <li key={i} className="flex items-start gap-3 text-sm">
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 mt-0.5"
                style={{ background: tone.fg }}
              >
                {i + 1}
              </span>
              <span className="text-ink leading-relaxed">{s}</span>
            </li>
          ))}
        </ol>
      </Card>

      {/* Best for */}
      <Card className="p-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3 inline-flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5" /> Best for these personas
        </div>
        <div className="flex flex-wrap gap-2">
          {t.bestFor.map((p) => {
            const persona = personaById(p);
            if (!persona) return null;
            const PI = persona.icon;
            return (
              <Link
                key={p}
                href={persona.defaultRoute}
                className="qi-card p-3 flex items-center gap-2 hover:shadow-cardHover hover:-translate-y-0.5 transition"
              >
                <span className="w-8 h-8 rounded-tile bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                  <PI className="w-3.5 h-3.5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-ink">{persona.title}</div>
                  <div className="text-[10px] text-ink-mute">Default workspace →</div>
                </div>
              </Link>
            );
          })}
        </div>
      </Card>

      {/* Linked surfaces */}
      {(t.linkedComponents?.length || t.linkedStages?.length || t.linkedSectors?.length) ? (
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3">Pairs well with</div>
          <div className="grid md:grid-cols-3 gap-2">
            {(t.linkedComponents ?? []).map((id) => {
              const c = componentById(id);
              if (!c) return null;
              return (
                <Link key={id} href={`/chain?c=${id}`} className="qi-card p-3 flex items-center gap-2 hover:shadow-cardHover hover:-translate-y-0.5 transition">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-ink-mute">Component</span>
                  <span className="text-sm font-semibold text-ink ml-auto">{c.name}</span>
                </Link>
              );
            })}
            {(t.linkedStages ?? []).map((id) => {
              const s = stageById(id);
              if (!s) return null;
              return (
                <Link key={id} href={`/flow?stage=${id}`} className="qi-card p-3 flex items-center gap-2 hover:shadow-cardHover hover:-translate-y-0.5 transition">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-ink-mute">Stage</span>
                  <span className="text-sm font-semibold text-ink ml-auto">{s.name}</span>
                </Link>
              );
            })}
            {(t.linkedSectors ?? []).map((id) => {
              const sec = sectorById(id);
              if (!sec) return null;
              return (
                <Link key={id} href={`/sectors?s=${id}`} className="qi-card p-3 flex items-center gap-2 hover:shadow-cardHover hover:-translate-y-0.5 transition">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-ink-mute">Sector</span>
                  <span className="text-sm font-semibold text-ink ml-auto">{sec.name}</span>
                </Link>
              );
            })}
          </div>
        </Card>
      ) : null}

      <div className="flex items-center justify-end pt-2">
        <Link href="/templates"><Button variant="secondary">Back to templates <ArrowRight className="w-4 h-4" /></Button></Link>
      </div>
    </div>
  );
}
