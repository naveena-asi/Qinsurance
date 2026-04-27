"use client";

import { useMemo, useState } from "react";
import { Search, Filter, Plus, Star, Download, Play, Calendar } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { REPORT_TEMPLATES, type ReportTemplate } from "@/lib/content/round6-data";
import { cn } from "@/lib/cn";

const CAT_TONE: Record<ReportTemplate["category"], { bg: string; fg: string }> = {
  Underwriting: { bg: "#EDE9FE", fg: "#581585" },
  Claims:       { bg: "#FEE2E2", fg: "#B91C1C" },
  Finance:      { bg: "#FEF3C7", fg: "#B45309" },
  Distribution: { bg: "#DCFCE7", fg: "#15803D" },
  Reinsurance:  { bg: "#FCE7F3", fg: "#BE185D" },
  Compliance:   { bg: "#DBEAFE", fg: "#1D4ED8" },
};

const CATS: ("ALL" | ReportTemplate["category"])[] = ["ALL", "Underwriting", "Claims", "Finance", "Distribution", "Reinsurance", "Compliance"];

export default function Page() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<typeof CATS[number]>("ALL");
  const [view, setView] = useState<"saved" | "all">("saved");

  const filtered = useMemo(() => {
    return REPORT_TEMPLATES
      .filter((r) => view === "all" || r.saved)
      .filter((r) => cat === "ALL" || r.category === cat)
      .filter((r) => q.trim() === "" || r.title.toLowerCase().includes(q.toLowerCase()));
  }, [q, cat, view]);

  const saved = REPORT_TEMPLATES.filter((r) => r.saved).length;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Reports</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Reports</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Saved + template reports across the portfolio. Run on-demand, schedule, or export.
          </p>
        </div>
        <Button><Plus className="w-4 h-4" /> Build a custom report</Button>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setView("saved")}
          className={cn(
            "h-9 px-3 rounded-full text-[12px] font-semibold border transition",
            view === "saved" ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
          )}
        >
          Saved ({saved})
        </button>
        <button
          onClick={() => setView("all")}
          className={cn(
            "h-9 px-3 rounded-full text-[12px] font-semibold border transition",
            view === "all" ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
          )}
        >
          All templates ({REPORT_TEMPLATES.length})
        </button>
      </div>

      <div className="qi-card p-3 flex flex-col md:flex-row gap-3">
        <Input icon={<Search className="w-4 h-4" />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search reports…" />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-3.5 h-3.5 text-ink-mute" />
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              "h-7 px-2.5 rounded-full text-[11px] font-semibold border transition",
              cat === c ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
            )}
          >
            {c === "ALL" ? "All" : c}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {filtered.map((r) => {
          const tone = CAT_TONE[r.category];
          return (
            <Card key={r.id} className="p-5">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-tile flex items-center justify-center shrink-0" style={{ background: tone.bg, color: tone.fg }}>
                  <Calendar className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="text-sm font-bold text-ink">{r.title}</div>
                    {r.saved && <Star className="w-3 h-3 fill-amber-400 text-amber-400" />}
                  </div>
                  <div className="text-[11px] text-ink-soft mt-0.5">{r.description}</div>
                  <div className="mt-2 flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{r.category}</span>
                    <span className="text-[11px] text-ink-mute">{r.cadence}</span>
                    {r.lastRun && <span className="text-[11px] text-ink-mute">· last run {new Date(r.lastRun).toLocaleDateString()}</span>}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-end gap-2">
                <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]"><Download className="w-3.5 h-3.5" /> Export CSV</Button>
                <Button size="md" className="!h-8 !px-2.5 !text-[11px]"><Play className="w-3.5 h-3.5" /> Run now</Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
