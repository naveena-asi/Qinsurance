"use client";

import { useMemo, useState } from "react";
import { Search, Filter, FileText, Download, Share2, Upload } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ORG_DOCS, type OrgDocCategory, type OrgDocOwner } from "@/lib/content/round6-data";
import { cn } from "@/lib/cn";

const CAT_TONE: Record<OrgDocCategory, { bg: string; fg: string }> = {
  Policy:        { bg: "#EDE9FE", fg: "#581585" },
  Filing:        { bg: "#DBEAFE", fg: "#1D4ED8" },
  Treaty:        { bg: "#FCE7F3", fg: "#BE185D" },
  Bordereaux:    { bg: "#FEF3C7", fg: "#B45309" },
  "Audit Report":{ bg: "#FEE2E2", fg: "#B91C1C" },
  Contract:      { bg: "#DCFCE7", fg: "#15803D" },
  "Internal Memo":{bg: "#F3E8FF", fg: "#7E22CE" },
};

const OWNERS: ("ALL" | OrgDocOwner)[] = ["ALL", "Underwriting", "Claims", "Compliance", "Reinsurance", "Distribution", "Finance", "Legal"];
const CATS: ("ALL" | OrgDocCategory)[] = ["ALL", "Policy", "Filing", "Treaty", "Bordereaux", "Audit Report", "Contract", "Internal Memo"];

export default function Page() {
  const [q, setQ] = useState("");
  const [owner, setOwner] = useState<"ALL" | OrgDocOwner>("ALL");
  const [cat, setCat] = useState<"ALL" | OrgDocCategory>("ALL");

  const filtered = useMemo(() => {
    return ORG_DOCS
      .filter((d) => owner === "ALL" || d.owner === owner)
      .filter((d) => cat === "ALL" || d.category === cat)
      .filter((d) => q.trim() === "" || d.title.toLowerCase().includes(q.toLowerCase()) || d.uploadedBy.toLowerCase().includes(q.toLowerCase()))
      .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
  }, [q, owner, cat]);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Org documents</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Documents library</h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Org-wide repository — treaty wordings, SERFF filings, bordereaux, contracts, audit reports, internal memos.
          </p>
        </div>
        <Button><Upload className="w-4 h-4" /> Upload document</Button>
      </div>

      <div className="qi-card p-3 flex flex-col md:flex-row gap-3">
        <Input icon={<Search className="w-4 h-4" />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or uploader…" />
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-3.5 h-3.5 text-ink-mute" />
          <span className="text-[11px] text-ink-mute mr-1">Owner</span>
          {OWNERS.map((o) => (
            <button
              key={o}
              onClick={() => setOwner(o)}
              className={cn(
                "h-7 px-2.5 rounded-full text-[11px] font-semibold border transition",
                owner === o ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {o === "ALL" ? "All" : o}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-3.5 h-3.5 text-ink-mute" />
          <span className="text-[11px] text-ink-mute mr-1">Category</span>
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
      </div>

      <Card className="p-0 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center">
            <FileText className="w-6 h-6 mx-auto text-ink-mute" />
            <div className="mt-2 text-ink font-semibold">No documents match</div>
          </div>
        ) : (
          <div className="divide-y divide-brand-100">
            {filtered.map((d) => {
              const tone = CAT_TONE[d.category];
              return (
                <div key={d.id} className="p-4 flex items-center gap-3 hover:bg-brand-50/40 transition">
                  <span className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: tone.bg, color: tone.fg }}>
                    <FileText className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-ink truncate">{d.title}</div>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-ink-mute flex-wrap">
                      <span className="inline-flex items-center h-4 px-1.5 rounded text-[9px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{d.category}</span>
                      <span className="inline-flex items-center h-4 px-1.5 rounded text-[9px] font-bold bg-ink-line/40 text-ink-soft">{d.owner}</span>
                      <span>{d.size}</span>
                      <span>·</span>
                      <span>uploaded {new Date(d.uploadedAt).toLocaleDateString()} by {d.uploadedBy}</span>
                      {d.shared && <span className="text-brand-700 font-semibold">· Shared</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button variant="secondary" size="md" className="!h-8 !px-2"><Share2 className="w-3.5 h-3.5" /></Button>
                    <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]"><Download className="w-3.5 h-3.5" /> Download</Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
