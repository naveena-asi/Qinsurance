"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, FileText, CheckCircle2, AlertTriangle, Send, Download, Building2, Mail } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { detailFor, submissionMeta, type MarketQuote } from "@/lib/content/round5-data";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const QUOTE_TONE: Record<MarketQuote["status"], { bg: string; fg: string }> = {
  Submitted:   { bg: "#EDE9FE", fg: "#581585" },
  Quoted:      { bg: "#DCFCE7", fg: "#15803D" },
  Declined:    { bg: "#FEE2E2", fg: "#B91C1C" },
  Bound:       { bg: "#DBEAFE", fg: "#1D4ED8" },
  "No Response": { bg: "#F3F4F6", fg: "#475569" },
};

export default function Page() {
  const params = useParams<{ submissionId: string }>();
  const detail = detailFor(params.submissionId);
  const meta = submissionMeta(params.submissionId);

  if (!detail || !meta) return notFound();

  const lowestQuote = detail.quotes
    .filter((q) => q.status === "Quoted" && typeof q.premium === "number")
    .reduce<MarketQuote | undefined>((best, q) => (best && (best.premium ?? Infinity) < (q.premium ?? Infinity) ? best : q), undefined);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/wholesaler/pipeline" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> All submissions
      </Link>

      {/* Hero */}
      <Card className="p-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-sm font-bold text-ink">{meta.id}</span>
              <span className="text-base font-bold text-ink">{meta.insured}</span>
              <span className="qi-chip !h-5 !px-2 !text-[10px]">{meta.lob}</span>
              <span className="qi-chip !h-5 !px-2 !text-[10px]">{meta.state}</span>
            </div>
            <div className="mt-1 text-[12px] text-ink-soft">
              From <CompanyLink name={meta.retailerName} fallbackClass="text-ink font-semibold" /> · est. premium ${meta.premiumEstimate.toLocaleString()} · received {new Date(meta.receivedAt).toLocaleDateString()}
            </div>
            <p className="mt-3 text-sm text-ink leading-relaxed">{detail.insuredOverview}</p>
          </div>
          <div className="text-right">
            {lowestQuote && (
              <>
                <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">Best quote</div>
                <div className="text-3xl font-bold text-brand-700 tabular-nums">${lowestQuote.premium!.toLocaleString()}</div>
                <div className="text-[11px] text-ink-mute">{lowestQuote.market}</div>
              </>
            )}
          </div>
        </div>

        {/* Diligent search affidavit */}
        <div className="mt-5 pt-4 border-t border-brand-100">
          {detail.diligentSearchAffidavit ? (
            <div className="inline-flex items-center gap-2 text-[11px] text-emerald-700 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Diligent-search affidavit signed by {detail.diligentSearchAffidavit.signer} on {new Date(detail.diligentSearchAffidavit.signedAt).toLocaleDateString()}
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 text-[11px] text-rose-700 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5" />
              Diligent-search affidavit missing — required before quoting
            </div>
          )}
        </div>
      </Card>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5">
        {/* Risk + market quotes */}
        <div className="space-y-4">
          {/* Risk notes */}
          <Card className="p-5">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Risk notes</div>
            <ul className="mt-3 space-y-2">
              {detail.riskNotes.map((n) => (
                <li key={n} className="flex items-start gap-2 text-sm text-ink">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                  {n}
                </li>
              ))}
            </ul>
          </Card>

          {/* Market quotes */}
          <Card className="p-0 overflow-hidden">
            <div className="px-5 py-3 border-b border-brand-100 flex items-center justify-between">
              <div className="text-sm font-bold text-ink inline-flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 text-ink-mute" /> Market quotes
              </div>
              <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]"><Send className="w-3.5 h-3.5" /> Send to another market</Button>
            </div>
            <div className="divide-y divide-brand-100">
              {detail.quotes.map((q) => {
                const tone = QUOTE_TONE[q.status];
                return (
                  <div key={q.market} className="p-4">
                    <div className="flex items-start gap-3 flex-wrap">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <CompanyLink name={q.market} className="text-sm font-bold" fallbackClass="text-sm font-bold text-ink" />
                          <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>
                            {q.status}
                          </span>
                          <span className="text-[11px] text-ink-mute">{q.daysOpen}d open</span>
                        </div>
                        {q.termsNotes && <div className="mt-1 text-[12px] text-ink-soft">{q.termsNotes}</div>}
                      </div>
                      {q.status === "Quoted" && (
                        <div className="grid grid-cols-3 gap-3 text-[11px] shrink-0">
                          <Cell k="Premium" v={`$${q.premium!.toLocaleString()}`} accent />
                          <Cell k="Limit" v={`$${(q.limit! / 1e6).toFixed(0)}M`} />
                          <Cell k="Retention" v={`$${(q.retention! / 1e6).toFixed(0)}M`} />
                        </div>
                      )}
                      {q.status === "Quoted" && (
                        <Button size="md" className="!h-8 !px-2.5 !text-[11px]">Bind <ArrowRight className="w-3 h-3" /></Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right rail */}
        <div className="space-y-4">
          {/* Attachments */}
          <Card className="p-5">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Attachments</div>
            <div className="mt-3 space-y-2">
              {detail.attachments.map((a) => (
                <div key={a.name} className="qi-card p-3 flex items-center gap-3">
                  <FileText className="w-4 h-4 text-brand-600 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-ink truncate">{a.name}</div>
                    <div className="text-[11px] text-ink-mute">{a.size}</div>
                  </div>
                  <button className="qi-btn-ghost !h-7 !px-2"><Download className="w-3.5 h-3.5" /></button>
                </div>
              ))}
            </div>
          </Card>

          {/* Retailer notes */}
          <Card className="p-5">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Retailer notes</div>
            <ul className="mt-3 space-y-2">
              {detail.retailerNotes.map((n) => (
                <li key={n} className="text-sm text-ink-soft flex items-start gap-2">
                  <Mail className="w-3 h-3 text-brand-600 mt-1 shrink-0" />
                  {n}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Cell({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-ink-mute text-[10px]">{k}</div>
      <div className={`font-semibold tabular-nums ${accent ? "text-brand-700" : "text-ink"}`}>{v}</div>
    </div>
  );
}
