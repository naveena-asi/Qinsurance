"use client";

import { Suspense } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Link2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { GLOSSARY, glossaryById } from "@/lib/content/glossary";
import { componentById } from "@/lib/content/components";
import { stageById } from "@/lib/content/stages";
import { sectorById } from "@/lib/content/sectors";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const params = useParams<{ termId: string }>();
  const term = glossaryById(params.termId);
  if (!term) return notFound();

  const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
  const idx = sorted.findIndex((t) => t.id === term.id);
  const prev = sorted[idx - 1];
  const next = sorted[idx + 1];

  return (
    <div className="px-6 py-8 max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <Link href="/glossary" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
          <ArrowLeft className="w-4 h-4" /> All terms
        </Link>
        <div className="text-[11px] text-ink-mute">{term.category}</div>
      </div>

      <Card className="p-6 md:p-8">
        <div className="flex items-start gap-4">
          <IconTile icon={<BookOpen />} band="presale" size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-ink">{term.term}</h1>
              {term.abbr && (
                <span className="text-xs font-bold text-brand-700 bg-brand-50 border border-brand-100 rounded px-2 py-0.5">
                  {term.abbr}
                </span>
              )}
            </div>
            <p className="mt-2 text-ink-soft leading-relaxed">{term.short}</p>
          </div>
        </div>

        <div className="mt-6 text-sm text-ink leading-relaxed">{term.long}</div>

        {term.sources?.length ? (
          <div className="mt-5 text-[11px] text-ink-mute">
            <b className="text-ink">Sources:</b> {term.sources.join(" · ")}
          </div>
        ) : null}
      </Card>

      {/* See also */}
      {term.seeAlso?.length ? (
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2">See also</div>
          <div className="flex flex-wrap gap-2">
            {term.seeAlso.map((id) => {
              const t = glossaryById(id);
              if (!t) return null;
              return (
                <Link key={id} href={`/glossary/${id}`} className="qi-chip hover:bg-brand-100 transition">
                  {t.term}{t.abbr ? ` · ${t.abbr}` : ""}
                </Link>
              );
            })}
          </div>
        </Card>
      ) : null}

      {/* Related */}
      {(term.relatedComponents?.length || term.relatedStages?.length || term.relatedSectors?.length) ? (
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2 inline-flex items-center gap-1.5">
            <Link2 className="w-3.5 h-3.5" /> Where this appears
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            {(term.relatedComponents ?? []).map((id) => {
              const c = componentById(id);
              if (!c) return null;
              return (
                <Link key={`c-${id}`} href={`/chain?c=${id}`} className="qi-card p-3 flex items-center gap-2 hover:shadow-cardHover hover:-translate-y-0.5 transition">
                  <IconTile icon={<c.icon />} band={c.band} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] text-ink-mute">Component</div>
                    <div className="text-sm font-semibold text-ink truncate">{c.name}</div>
                  </div>
                </Link>
              );
            })}
            {(term.relatedStages ?? []).map((id) => {
              const s = stageById(id);
              if (!s) return null;
              return (
                <Link key={`s-${id}`} href={`/flow?stage=${id}`} className="qi-card p-3 flex items-center gap-2 hover:shadow-cardHover hover:-translate-y-0.5 transition">
                  <IconTile icon={<s.icon />} band="strategy" size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] text-ink-mute">Stage</div>
                    <div className="text-sm font-semibold text-ink truncate">{s.name}</div>
                  </div>
                </Link>
              );
            })}
            {(term.relatedSectors ?? []).map((id) => {
              const sec = sectorById(id);
              if (!sec) return null;
              return (
                <Link key={`sec-${id}`} href={`/sectors?s=${id}`} className="qi-card p-3 flex items-center gap-2 hover:shadow-cardHover hover:-translate-y-0.5 transition">
                  <IconTile icon={<BookOpen />} band="risk" size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] text-ink-mute">Sub-sector</div>
                    <div className="text-sm font-semibold text-ink truncate">{sec.name}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>
      ) : null}

      {/* Prev/next */}
      <div className="flex items-center justify-between pt-2">
        {prev ? (
          <Link href={`/glossary/${prev.id}`}>
            <Button variant="secondary"><ArrowLeft className="w-4 h-4" /> {prev.term}</Button>
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/glossary/${next.id}`}>
            <Button>{next.term} <ArrowRight className="w-4 h-4" /></Button>
          </Link>
        ) : <span />}
      </div>
    </div>
  );
}
