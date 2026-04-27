"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Plus, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { useLeads, type LeadStatus } from "@/lib/leads";
import { cn } from "@/lib/cn";

const STATUS_LABEL: Record<LeadStatus, string> = {
  NEW: "New",
  QUALIFIED: "Qualified",
  MATCHED: "Matched",
  QUOTED: "Quoted",
  BOUND: "Bound",
  DECLINED: "Declined",
};

const STATUS_TONE: Record<LeadStatus, { bg: string; fg: string }> = {
  NEW:       { bg: "#EDE9FE", fg: "#581585" },
  QUALIFIED: { bg: "#FEF3C7", fg: "#B45309" },
  MATCHED:   { bg: "#FCE7F3", fg: "#BE185D" },
  QUOTED:    { bg: "#DBEAFE", fg: "#1D4ED8" },
  BOUND:     { bg: "#DCFCE7", fg: "#15803D" },
  DECLINED:  { bg: "#FEE2E2", fg: "#B91C1C" },
};

export default function Page() {
  const leads = useLeads((s) => s.leads);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"ALL" | LeadStatus>("ALL");

  const filtered = useMemo(() => {
    let list = leads;
    if (filter !== "ALL") list = list.filter((l) => l.status === filter);
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (l) => l.prospectName.toLowerCase().includes(s) ||
               l.lob.toLowerCase().includes(s) ||
               l.state.toLowerCase().includes(s),
      );
    }
    return list;
  }, [leads, q, filter]);

  const counts = useMemo(() => {
    const m: Record<"ALL" | LeadStatus, number> = {
      ALL: leads.length,
      NEW: 0, QUALIFIED: 0, MATCHED: 0, QUOTED: 0, BOUND: 0, DECLINED: 0,
    };
    for (const l of leads) m[l.status]++;
    return m;
  }, [leads]);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Customer Acquisition · Leads</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
            Most leads die because nobody knew which carrier would bind them.
          </h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Capture every inbound — agent, broker, web, embedded — qualify in seconds, and route
            to the carrier or MGA whose appetite actually matches. No more "I'll pass it to John."
          </p>
        </div>
        <Link href="/leads/new"><Button><Plus className="w-4 h-4" /> New lead</Button></Link>
      </div>

      {/* Status filter */}
      <div className="flex items-center gap-2 flex-wrap">
        {(["ALL", "NEW", "QUALIFIED", "MATCHED", "QUOTED", "BOUND", "DECLINED"] as const).map((s) => {
          const active = filter === s;
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                "h-8 px-3 rounded-full text-[11px] font-semibold border transition inline-flex items-center gap-1.5",
                active
                  ? "bg-brand-600 text-white border-brand-600"
                  : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {s === "ALL" ? "All" : STATUS_LABEL[s as LeadStatus]}
              <span className={cn("text-[10px] tabular-nums", active ? "text-white/80" : "text-ink-mute")}>
                {counts[s]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="qi-card p-3">
        <Input
          icon={<Search className="w-4 h-4" />}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, LoB, or state…"
        />
      </div>

      {/* Lead cards */}
      <div className="grid md:grid-cols-2 gap-3">
        {filtered.length === 0 && (
          <Card className="p-8 md:col-span-2 text-center">
            <div className="text-ink font-semibold">No leads match</div>
            <div className="text-sm text-ink-soft mt-1">Try a different filter or create one.</div>
            <div className="mt-4">
              <Link href="/leads/new"><Button><Plus className="w-4 h-4" /> Create lead</Button></Link>
            </div>
          </Card>
        )}
        {filtered.map((l) => {
          const tone = STATUS_TONE[l.status];
          return (
            <Link key={l.id} href={`/leads/${l.id}`}>
              <Card interactive className="p-5">
                <div className="flex items-start gap-3">
                  <span
                    className="w-10 h-10 rounded-tile text-white flex items-center justify-center font-bold shrink-0"
                    style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
                  >
                    {l.prospectName.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="text-sm font-bold text-ink truncate">{l.prospectName}</div>
                      <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                        {STATUS_LABEL[l.status]}
                      </span>
                    </div>
                    <div className="text-[11px] text-ink-mute">
                      {l.lob} · {l.state} {l.zip} · {l.channel}
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
                  <Stat k="Source" v={l.source} />
                  <Stat k="Matched" v={`${l.matchedCompanyIds.length} co.`} />
                  <Stat k="Contacted" v={`${l.contactedCompanyIds.length} co.`} />
                </div>

                <div className="mt-3 pt-3 border-t border-brand-100 flex items-center justify-between">
                  <span className="text-[11px] text-ink-mute">{new Date(l.createdAt).toLocaleString()}</span>
                  <span className="text-[11px] text-brand-700 font-semibold inline-flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Open
                  </span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-ink-mute text-[10px]">{k}</div>
      <div className="text-ink font-semibold truncate">{v}</div>
    </div>
  );
}
