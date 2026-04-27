"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Search, Download, Filter } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { MY_DOCUMENTS, type DocumentEntry } from "@/lib/content/round5-data";
import { cn } from "@/lib/cn";

const CATEGORY_TONE: Record<DocumentEntry["category"], { bg: string; fg: string }> = {
  "Declarations Page": { bg: "#EDE9FE", fg: "#581585" },
  "Policy Wording":    { bg: "#DBEAFE", fg: "#1D4ED8" },
  "Endorsement":       { bg: "#FEF3C7", fg: "#B45309" },
  "COI":               { bg: "#FCE7F3", fg: "#BE185D" },
  "Invoice":           { bg: "#DCFCE7", fg: "#15803D" },
  "Claim Letter":      { bg: "#FEE2E2", fg: "#B91C1C" },
  "Renewal Offer":     { bg: "#F3E8FF", fg: "#7E22CE" },
};

const CATEGORIES: ("ALL" | DocumentEntry["category"])[] = ["ALL", "Declarations Page", "Policy Wording", "Endorsement", "COI", "Invoice", "Claim Letter", "Renewal Offer"];

export default function Page() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<typeof CATEGORIES[number]>("ALL");

  const filtered = useMemo(() => {
    return MY_DOCUMENTS
      .filter((d) => filter === "ALL" || d.category === filter)
      .filter((d) => q.trim() === "" || d.title.toLowerCase().includes(q.toLowerCase()) || (d.policyNumber ?? "").toLowerCase().includes(q.toLowerCase()));
  }, [q, filter]);

  // Group by policy
  const grouped = useMemo(() => {
    const m = new Map<string, DocumentEntry[]>();
    for (const d of filtered) {
      const key = d.policyNumber ?? "—";
      const arr = m.get(key) ?? [];
      arr.push(d);
      m.set(key, arr);
    }
    return Array.from(m.entries()).sort();
  }, [filtered]);

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/insured" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> My insurance
      </Link>

      <div>
        <div className="qi-chip mb-3">Customer · Documents</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Documents library</h1>
        <p className="text-ink-soft mt-1.5">Dec pages, policy wordings, endorsements, COIs, invoices, claim letters, renewal offers.</p>
      </div>

      <div className="qi-card p-3 flex flex-col md:flex-row gap-3">
        <Input icon={<Search className="w-4 h-4" />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or policy #…" />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-3.5 h-3.5 text-ink-mute" />
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={cn(
              "h-7 px-2.5 rounded-full text-[11px] font-semibold border transition",
              filter === c ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
            )}
          >
            {c === "ALL" ? "All" : c}
          </button>
        ))}
      </div>

      {grouped.length === 0 && (
        <Card className="p-10 text-center">
          <FileText className="w-6 h-6 mx-auto text-ink-mute" />
          <div className="mt-2 text-ink font-semibold">No documents match</div>
          <div className="text-sm text-ink-soft mt-1">Try a different category or search term.</div>
        </Card>
      )}

      {grouped.map(([policy, docs]) => (
        <Card key={policy} className="p-0 overflow-hidden">
          <div className="px-5 py-3 border-b border-brand-100">
            <div className="text-sm font-bold text-ink font-mono">{policy}</div>
            <div className="text-[11px] text-ink-mute">{docs.length} document{docs.length === 1 ? "" : "s"}</div>
          </div>
          <div className="divide-y divide-brand-100">
            {docs.map((d) => {
              const tone = CATEGORY_TONE[d.category];
              return (
                <div key={d.id} className="p-4 flex items-center gap-3">
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: tone.bg, color: tone.fg }}
                  >
                    <FileText className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-ink truncate">{d.title}</div>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-ink-mute">
                      <span className="inline-flex items-center h-4 px-1.5 rounded text-[9px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{d.category}</span>
                      <span>{d.size}</span>
                      <span>·</span>
                      <span>{new Date(d.uploadedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]"><Download className="w-3.5 h-3.5" /> Download</Button>
                </div>
              );
            })}
          </div>
        </Card>
      ))}
    </div>
  );
}
