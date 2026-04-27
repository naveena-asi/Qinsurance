"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { Search, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { IconTile } from "@/components/ui/IconTile";
import { GLOSSARY } from "@/lib/content/glossary";
import { cn } from "@/lib/cn";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return GLOSSARY;
    return GLOSSARY.filter((t) =>
      t.term.toLowerCase().includes(s) ||
      t.short.toLowerCase().includes(s) ||
      t.abbr?.toLowerCase().includes(s) ||
      t.category.toLowerCase().includes(s),
    );
  }, [q]);

  const byLetter = useMemo(() => {
    const map = new Map<string, typeof GLOSSARY>();
    const sorted = [...filtered].sort((a, b) => a.term.localeCompare(b.term));
    for (const t of sorted) {
      const letter = t.term[0].toUpperCase();
      const arr = map.get(letter) ?? [];
      arr.push(t);
      map.set(letter, arr);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-8">
      <div>
        <div className="qi-chip mb-3">M5 · Glossary</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
          DAC, ULAE, IBNR, Bordereaux — vocabulary a junior should own by month two.
        </h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          {GLOSSARY.length} plain-English definitions across KPIs, reinsurance, products,
          distribution, regulation, and the AI stack. Every term deep-links into the chain
          or lifecycle page where it's actually used.
        </p>
      </div>

      <div className="qi-card p-3">
        <Input
          placeholder="Search — CAC, LAE, quota share, IBNR, NFIP…"
          icon={<Search className="w-4 h-4" />}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoFocus
        />
      </div>

      {/* A-Z jump */}
      <div className="flex flex-wrap gap-1.5">
        {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((L) => {
          const has = byLetter.some(([l]) => l === L);
          return (
            <a
              key={L}
              href={has ? `#letter-${L}` : undefined}
              className={cn(
                "w-7 h-7 rounded-full text-[11px] font-semibold inline-flex items-center justify-center transition",
                has ? "bg-white border border-brand-200 text-brand-700 hover:bg-brand-50" : "bg-white/60 border border-ink-line text-ink-mute cursor-default",
              )}
            >
              {L}
            </a>
          );
        })}
      </div>

      {/* Groups */}
      {byLetter.length === 0 && (
        <Card className="p-8 text-center">
          <div className="w-12 h-12 mx-auto rounded-tile bg-brand-50 text-brand-700 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="mt-3 font-semibold text-ink">No terms match “{q}”</div>
          <div className="text-sm text-ink-soft mt-1">Try CAC, loss ratio, XoL, or MGA.</div>
        </Card>
      )}

      {byLetter.map(([letter, terms]) => (
        <section key={letter} id={`letter-${letter}`} className="space-y-3">
          <div className="flex items-center gap-3">
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
            >
              {letter}
            </span>
            <div className="h-px flex-1 bg-brand-100" />
            <span className="text-[11px] text-ink-mute font-semibold">{terms.length}</span>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {terms.map((t) => (
              <Link key={t.id} href={`/glossary/${t.id}`}>
                <Card interactive className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-bold text-ink">{t.term}</div>
                    {t.abbr && (
                      <span className="text-[10px] font-bold text-brand-700 bg-brand-50 border border-brand-100 rounded px-1.5 py-0.5">
                        {t.abbr}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-[11px] text-ink-mute">{t.category}</div>
                  <div className="mt-2 text-sm text-ink-soft leading-snug line-clamp-2">{t.short}</div>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
