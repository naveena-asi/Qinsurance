"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import {
  ArrowLeft, ArrowRight, Sparkles, Trash2, Send, CheckCircle2, Mail, Plus, X,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useLeads, topMatchesFor, matchScore, type LeadStatus } from "@/lib/leads";
import { COMPANIES, companyById } from "@/lib/content/directory";
import { CompanyAvatar, TypeBadge } from "@/components/directory/CompanyAvatar";
import { cn } from "@/lib/cn";

const STATUSES: LeadStatus[] = ["NEW", "QUALIFIED", "MATCHED", "QUOTED", "BOUND", "DECLINED"];
const STATUS_TONE: Record<LeadStatus, { bg: string; fg: string }> = {
  NEW:       { bg: "#EDE9FE", fg: "#581585" },
  QUALIFIED: { bg: "#FEF3C7", fg: "#B45309" },
  MATCHED:   { bg: "#FCE7F3", fg: "#BE185D" },
  QUOTED:    { bg: "#DBEAFE", fg: "#1D4ED8" },
  BOUND:     { bg: "#DCFCE7", fg: "#15803D" },
  DECLINED:  { bg: "#FEE2E2", fg: "#B91C1C" },
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const router = useRouter();
  const params = useParams<{ leadId: string }>();
  const lead = useLeads((s) => s.leads.find((l) => l.id === params.leadId));
  const updateStatus = useLeads((s) => s.updateStatus);
  const updateNotes = useLeads((s) => s.updateNotes);
  const toggleMatch = useLeads((s) => s.toggleMatch);
  const markContacted = useLeads((s) => s.markContacted);
  const removeLead = useLeads((s) => s.removeLead);

  const [notes, setNotes] = useState(lead?.notes ?? "");

  const recommended = useMemo(() => {
    if (!lead) return [];
    return topMatchesFor(lead, 6);
  }, [lead]);

  if (!lead) return notFound();

  const matchedCompanies = lead.matchedCompanyIds.map((id) => companyById(id)).filter(Boolean);
  const tone = STATUS_TONE[lead.status];

  function deleteLead() {
    removeLead(lead!.id);
    router.push("/leads");
  }

  function saveNotes() {
    updateNotes(lead!.id, notes);
  }

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/leads" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
          <ArrowLeft className="w-4 h-4" /> All leads
        </Link>
        <Button variant="ghost" onClick={deleteLead}>
          <Trash2 className="w-4 h-4" /> Delete
        </Button>
      </div>

      {/* Hero */}
      <Card className="p-5 md:p-7">
        <div className="flex items-start gap-4">
          <span
            className="w-14 h-14 rounded-2xl text-white flex items-center justify-center text-xl font-bold shrink-0"
            style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
          >
            {lead.prospectName.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold tracking-tight text-ink">{lead.prospectName}</h1>
              <span className="inline-flex items-center h-6 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                {lead.status}
              </span>
            </div>
            <div className="mt-1 text-sm text-ink-soft">
              {lead.lob} · {lead.state} {lead.zip} · {lead.channel} · {lead.source}
            </div>
            <div className="mt-2 text-[11px] text-ink-mute">{lead.prospectEmail}</div>
          </div>
        </div>

        {/* Status workflow */}
        <div className="mt-6 flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mr-1">Status</span>
          {STATUSES.map((s) => {
            const t = STATUS_TONE[s];
            const active = lead.status === s;
            return (
              <button
                key={s}
                onClick={() => updateStatus(lead.id, s)}
                className={cn(
                  "h-7 px-2.5 rounded-full text-[11px] font-bold border transition",
                  active ? "border-transparent" : "border-ink-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700",
                )}
                style={active ? { background: t.bg, color: t.fg, borderColor: t.fg } : undefined}
              >
                {s}
              </button>
            );
          })}
        </div>
      </Card>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5">
        {/* Recommended matches */}
        <div className="space-y-4">
          <div>
            <div className="flex items-end justify-between mb-3">
              <div>
                <h2 className="text-lg font-bold text-ink">Recommended matches</h2>
                <p className="text-xs text-ink-soft">Scored against carrier / MGA appetite + state coverage + channel fit.</p>
              </div>
            </div>

            {recommended.length === 0 ? (
              <Card className="p-6 text-center">
                <div className="text-ink font-semibold">No strong matches yet</div>
                <div className="text-sm text-ink-soft mt-1">Try adjusting the lead's LoB or state.</div>
              </Card>
            ) : (
              <div className="space-y-2">
                {recommended.map((m) => {
                  const c = companyById(m.companyId)!;
                  const matched = lead.matchedCompanyIds.includes(c.id);
                  const contacted = lead.contactedCompanyIds.includes(c.id);
                  return (
                    <Card key={c.id} className="p-4 flex items-center gap-3">
                      <CompanyAvatar company={c} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Link href={`/directory/${c.id}`} className="text-sm font-bold text-ink hover:text-brand-700 transition truncate">
                            {c.name}
                          </Link>
                          <TypeBadge type={c.type} />
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                            {m.score}/100 match
                          </span>
                        </div>
                        <div className="text-[11px] text-ink-mute mt-0.5">
                          {c.tagline}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          size="md"
                          variant={matched ? "primary" : "secondary"}
                          onClick={() => toggleMatch(lead.id, c.id)}
                        >
                          {matched ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                          {matched ? "Pinned" : "Pin match"}
                        </Button>
                        <Button
                          size="md"
                          variant="secondary"
                          disabled={contacted}
                          onClick={() => {
                            markContacted(lead.id, c.id);
                            window.location.href = `mailto:${c.contactEmail}?subject=Submission%20-%20${encodeURIComponent(lead.prospectName)}`;
                          }}
                        >
                          {contacted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
                          {contacted ? "Sent" : "Send"}
                        </Button>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          {/* All companies — fallback */}
          <details className="group">
            <summary className="cursor-pointer text-sm font-semibold text-brand-700 inline-flex items-center gap-1 hover:text-brand-900">
              All directory companies <ArrowRight className="w-3.5 h-3.5 group-open:rotate-90 transition" />
            </summary>
            <div className="mt-3 grid md:grid-cols-2 gap-2">
              {COMPANIES.filter((c) => !recommended.some((r) => r.companyId === c.id)).map((c) => {
                const score = matchScore(lead, c.id);
                const matched = lead.matchedCompanyIds.includes(c.id);
                return (
                  <Card key={c.id} className="p-3 flex items-center gap-2.5">
                    <CompanyAvatar company={c} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-ink truncate">{c.name}</div>
                      <div className="text-[10px] text-ink-mute">{c.type} · {score}/100</div>
                    </div>
                    <button
                      onClick={() => toggleMatch(lead.id, c.id)}
                      className={cn(
                        "h-7 w-7 rounded-full inline-flex items-center justify-center border transition",
                        matched ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300",
                      )}
                      title={matched ? "Remove match" : "Pin match"}
                    >
                      {matched ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </button>
                  </Card>
                );
              })}
            </div>
          </details>
        </div>

        {/* Right rail */}
        <div className="space-y-4">
          {/* Pinned matches summary */}
          <Card className="p-5">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Pinned matches</div>
            {matchedCompanies.length === 0 ? (
              <div className="mt-3 text-sm text-ink-soft">None pinned yet — pin from the list to track follow-up.</div>
            ) : (
              <div className="mt-3 space-y-2">
                {matchedCompanies.map((c) => {
                  if (!c) return null;
                  const contacted = lead.contactedCompanyIds.includes(c.id);
                  return (
                    <div key={c.id} className="flex items-center gap-2.5">
                      <CompanyAvatar company={c} size="sm" />
                      <div className="min-w-0 flex-1">
                        <Link href={`/directory/${c.id}`} className="text-sm font-semibold text-ink hover:text-brand-700 transition truncate block">{c.name}</Link>
                        <div className="text-[10px] text-ink-mute">
                          {contacted ? "Contacted" : "Not yet contacted"}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleMatch(lead.id, c.id)}
                        className="text-ink-mute hover:text-rose-600 transition"
                        title="Remove"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>

          {/* Notes */}
          <Card className="p-5">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Notes</div>
            <textarea
              className="mt-2 w-full rounded-lg border border-ink-line bg-white p-3 text-sm focus:outline-none focus:border-brand-500 focus:shadow-ring min-h-[120px] resize-y"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add internal notes…"
            />
            <div className="mt-3 flex items-center justify-end">
              <Button size="md" variant="secondary" onClick={saveNotes}>Save notes</Button>
            </div>
          </Card>

          {/* Lead facts */}
          <Card className="p-5">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Lead</div>
            <div className="mt-3 space-y-2 text-sm">
              <Line k="ID" v={lead.id} />
              <Line k="Created" v={new Date(lead.createdAt).toLocaleString()} />
              <Line k="LoB" v={lead.lob} />
              <Line k="State / ZIP" v={`${lead.state} / ${lead.zip}`} />
              {lead.classCode && <Line k="Class" v={lead.classCode} />}
              {lead.tivUsd ? <Line k="TIV" v={`$${lead.tivUsd.toLocaleString()}`} /> : null}
              <Line k="Source" v={lead.source} />
              <Line k="Channel" v={lead.channel} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Line({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-ink-mute text-[11px]">{k}</span>
      <span className="text-ink font-semibold text-right break-all">{v}</span>
    </div>
  );
}
