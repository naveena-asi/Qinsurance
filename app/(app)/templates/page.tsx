"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, FileText, Layers, ListChecks, Briefcase, Calculator, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { TEMPLATES, TEMPLATE_CATEGORIES, type TemplateCategory } from "@/lib/content/templates";
import { personaById } from "@/lib/personas";
import { cn } from "@/lib/cn";

const CAT_TONE: Record<TemplateCategory, { bg: string; fg: string; icon: React.ComponentType<{ className?: string }> }> = {
  "Pitch Deck":      { bg: "#EDE9FE", fg: "#581585", icon: Briefcase },
  "Diligence":       { bg: "#FEE2E2", fg: "#B91C1C", icon: ListChecks },
  "Operating Plan":  { bg: "#DBEAFE", fg: "#1D4ED8", icon: FileText },
  "Strategy Memo":   { bg: "#FCE7F3", fg: "#BE185D", icon: Layers },
  "Compliance":      { bg: "#FEF3C7", fg: "#B45309", icon: ShieldCheck },
  "Financial Model": { bg: "#DCFCE7", fg: "#15803D", icon: Calculator },
};

export default function Page() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"ALL" | TemplateCategory>("ALL");

  const filtered = useMemo(() => {
    return TEMPLATES
      .filter((t) => cat === "ALL" || t.category === cat)
      .filter((t) =>
        q.trim() === "" ||
        t.title.toLowerCase().includes(q.toLowerCase()) ||
        t.description.toLowerCase().includes(q.toLowerCase()) ||
        t.sections.some((s) => s.toLowerCase().includes(q.toLowerCase())),
      );
  }, [q, cat]);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <div>
        <div className="qi-chip mb-3">Templates library</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
          Don't start the deck from a blank Google Slide at 11 PM the night before.
        </h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          Pitch decks, diligence checklists, operating playbooks, strategy memos, compliance
          packets, financial models — every one already structured around the value chain,
          lifecycle, and sub-sectors. Download in two clicks; edit, don't author.
        </p>
      </div>

      <div className="qi-card p-3">
        <Input icon={<Search className="w-4 h-4" />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search templates — pitch deck, diligence, capital, cyber UW…" />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => setCat("ALL")}
          className={cn(
            "h-8 px-3 rounded-full text-[11px] font-semibold border transition",
            cat === "ALL" ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
          )}
        >
          All <span className="text-[10px] tabular-nums opacity-80 ml-1">{TEMPLATES.length}</span>
        </button>
        {TEMPLATE_CATEGORIES.map((c) => {
          const tone = CAT_TONE[c];
          const Icon = tone.icon;
          const active = cat === c;
          const count = TEMPLATES.filter((t) => t.category === c).length;
          return (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "h-8 px-3 rounded-full text-[11px] font-semibold border transition inline-flex items-center gap-1.5",
                active ? "border-transparent" : "bg-white border-ink-line hover:border-brand-300",
              )}
              style={active ? { background: tone.bg, color: tone.fg, borderColor: tone.fg } : undefined}
            >
              <Icon className="w-3 h-3" />
              {c}
              <span className="text-[10px] tabular-nums opacity-80">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {filtered.map((t) => {
          const tone = CAT_TONE[t.category];
          const Icon = tone.icon;
          return (
            <Link key={t.id} href={`/templates/${t.id}`}>
              <Card interactive className="p-5 h-full">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-tile flex items-center justify-center shrink-0" style={{ background: tone.bg, color: tone.fg }}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{t.category}</span>
                      <span className="text-[10px] text-ink-mute">{t.format}</span>
                      <span className="text-[10px] text-ink-mute">·</span>
                      <span className="text-[10px] text-ink-mute">{t.estPages}</span>
                      <span className="text-[10px] text-ink-mute">·</span>
                      <span className={cn(
                        "inline-flex items-center h-4 px-1.5 rounded text-[9px] font-bold",
                        t.difficulty === "Quick" ? "bg-emerald-100 text-emerald-700" : t.difficulty === "Standard" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-700",
                      )}>
                        {t.difficulty}
                      </span>
                    </div>
                    <div className="mt-2 text-sm font-bold text-ink leading-tight">{t.title}</div>
                    <div className="text-[12px] text-ink-soft mt-1 leading-snug line-clamp-2">{t.description}</div>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-brand-100">
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute mb-1.5">Best for</div>
                  <div className="flex flex-wrap gap-1">
                    {t.bestFor.slice(0, 3).map((p) => {
                      const persona = personaById(p);
                      return persona ? (
                        <span key={p} className="qi-chip !h-5 !px-2 !text-[10px]">{persona.title}</span>
                      ) : null;
                    })}
                    {t.bestFor.length > 3 && <span className="text-[10px] text-ink-mute">+{t.bestFor.length - 3}</span>}
                  </div>
                </div>

                <div className="mt-3 text-[11px] text-brand-700 font-semibold inline-flex items-center gap-1">
                  Open template <ArrowRight className="w-3 h-3" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
