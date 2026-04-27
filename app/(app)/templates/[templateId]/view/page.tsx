"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, Download, Share2, Briefcase, ListChecks, FileText, Layers, Calculator, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { templateById, type TemplateCategory, type TemplateDoc } from "@/lib/content/templates";
import { downloadTemplate } from "@/lib/template-export";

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
  if (!t) return notFound();
  const tone = CAT_TONE[t.category];
  const Icon = tone.icon;
  const isDeck = t.format === "Slide deck";
  const isChecklist = t.format === "Checklist";
  const isSpreadsheet = t.format === "Spreadsheet";

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-5">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Link href={`/templates/${t.id}`} className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
          <ArrowLeft className="w-4 h-4" /> Template detail
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => navigator.clipboard?.writeText(window.location.href)}>
            <Share2 className="w-4 h-4" /> Copy link
          </Button>
          <Button onClick={() => downloadTemplate(t)}>
            <Download className="w-4 h-4" /> Download
          </Button>
        </div>
      </div>

      {/* Cover sheet */}
      <Card className="p-0 overflow-hidden">
        <div
          className="p-8 text-white relative"
          style={{ background: "linear-gradient(135deg,#6a1b9a 0%,#9c4dcc 50%,#9c4dcc 100%)" }}
        >
          <div className="text-[11px] uppercase tracking-wider font-bold opacity-90 inline-flex items-center gap-1.5">
            <Icon className="w-3.5 h-3.5" /> Qinsurance · {t.category}
          </div>
          <h1 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">{t.title}</h1>
          <p className="mt-3 text-sm opacity-90 max-w-2xl">{t.description}</p>
          <div className="mt-5 flex items-center gap-4 text-[11px] opacity-90 flex-wrap">
            <span>{t.format}</span>
            <span>·</span>
            <span>{t.estPages}</span>
            <span>·</span>
            <span>{t.difficulty}</span>
            <span>·</span>
            <span>{t.sections.length} sections</span>
          </div>
        </div>
      </Card>

      {/* Sections rendered as the right format */}
      {isDeck && <DeckPreview t={t} tone={tone} />}
      {isChecklist && <ChecklistPreview t={t} tone={tone} />}
      {isSpreadsheet && <SpreadsheetPreview t={t} tone={tone} />}
      {!isDeck && !isChecklist && !isSpreadsheet && <MemoPreview t={t} tone={tone} />}

      {/* Footer */}
      <Card className="p-5 bg-amber-50/40 border-amber-200">
        <div className="text-[11px] text-amber-900">
          <b>This is a template preview.</b> Click <b>Download</b> to get a real PDF{t.format === "Spreadsheet" ? " (or CSV for spreadsheet templates)" : ""} you can edit in your own tools — the structure is preserved with placeholder content per section.
        </div>
      </Card>
    </div>
  );
}

/* ---------------- Slide deck preview ---------------- */

function DeckPreview({ t, tone }: { t: TemplateDoc; tone: { bg: string; fg: string } }) {
  return (
    <div className="space-y-4">
      {t.sections.map((s, i) => (
        <Card key={i} className="p-0 overflow-hidden">
          {/* Slide-style: 16:9 looking */}
          <div className="aspect-[16/9] bg-white relative">
            <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: "linear-gradient(90deg,#6a1b9a,#9c4dcc)" }} />
            <div className="px-8 py-6 h-full flex flex-col">
              <div className="text-[10px] uppercase tracking-wider font-bold text-ink-mute">
                Slide {i + 1} of {t.sections.length}
              </div>
              <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight text-ink leading-tight">{s}</h2>
              <ul className="mt-6 space-y-3 flex-1">
                {generateBulletsLite(t, s).map((b, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-ink-soft">
                    <span className="mt-1.5 w-2 h-2 rounded-full shrink-0" style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }} />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="text-[10px] text-ink-mute pt-3 border-t border-brand-100">
                {t.title}  ·  Qinsurance template  ·  {i + 1} / {t.sections.length}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

/* ---------------- Memo preview ---------------- */

function MemoPreview({ t, tone }: { t: TemplateDoc; tone: { bg: string; fg: string } }) {
  return (
    <div className="space-y-3">
      {t.sections.map((s, i) => (
        <Card key={i} className="p-6 md:p-7">
          <div className="flex items-start gap-4">
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
              style={{ background: tone.fg }}
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[10px] uppercase tracking-wider font-bold text-ink-mute">
                Section {i + 1} of {t.sections.length}
              </div>
              <h2 className="mt-1 text-xl font-bold text-ink">{s}</h2>
              <div className="mt-4 space-y-3 text-sm text-ink-soft leading-relaxed">
                <p><span className="text-ink-mute italic">[Replace this paragraph]</span> Body content for &quot;{s}&quot;. Anchor with one number, one quote, one chart.</p>
                <p>Tip — {t.category === "Diligence" ? "for diligence sections, add the specific data-room artefact reviewed (file name, version, signed-off date)." : t.category === "Strategy Memo" ? "for strategy memos, end with the explicit recommendation and the 'so what' for the executive reader." : "make this section feel like a finished page — the placeholder is just scaffolding."}</p>
                <ul className="mt-2 space-y-1.5 list-disc pl-5">
                  <li>Point one with concrete number</li>
                  <li>Point two with comparable</li>
                  <li>Point three with implication</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

/* ---------------- Checklist preview ---------------- */

function ChecklistPreview({ t, tone }: { t: TemplateDoc; tone: { bg: string; fg: string } }) {
  return (
    <Card className="p-5 md:p-7">
      <div className="text-[11px] uppercase tracking-wider font-bold text-ink-mute mb-4">{t.sections.length} sections · check off as you complete</div>
      <div className="space-y-5">
        {t.sections.map((s, i) => (
          <div key={i}>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white" style={{ background: tone.fg }}>{i + 1}</span>
              <h3 className="text-sm font-bold text-ink">{s}</h3>
            </div>
            <div className="ml-8 space-y-1.5">
              {generateChecklistItemsLite(t, s).map((item, j) => (
                <label key={j} className="flex items-start gap-2.5 text-sm text-ink cursor-pointer">
                  <input type="checkbox" className="mt-0.5 accent-brand-600 w-4 h-4 shrink-0" />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ---------------- Spreadsheet preview ---------------- */

function SpreadsheetPreview({ t, tone }: { t: TemplateDoc; tone: { bg: string; fg: string } }) {
  return (
    <Card className="p-0 overflow-hidden">
      <div className="px-5 py-3 border-b border-brand-100 flex items-center gap-2">
        <Calculator className="w-3.5 h-3.5 text-ink-mute" />
        <span className="text-sm font-bold text-ink">{t.title}</span>
        <span className="text-[11px] text-ink-mute ml-2">· {t.sections.length} tabs</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
              <th className="text-left px-3 py-2 w-12">#</th>
              <th className="text-left px-3 py-2">Tab / sheet</th>
              <th className="text-left px-3 py-2">Notes</th>
            </tr>
          </thead>
          <tbody>
            {t.sections.map((s, i) => (
              <tr key={i} className="border-t border-brand-100">
                <td className="px-3 py-2.5 font-mono text-[11px] text-ink-mute">{String(i + 1).padStart(2, "0")}</td>
                <td className="px-3 py-2.5 font-semibold text-ink">{s}</td>
                <td className="px-3 py-2.5 text-[11px] text-ink-soft italic">Fill with your data</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-5 py-3 border-t border-brand-100 text-[11px] text-ink-mute bg-brand-50/30">
        Download produces a real <b>.csv</b> with these tabs as rows. Open in Excel / Google Sheets and start modelling.
      </div>
    </Card>
  );
}

/* ---------------- Mini content generators (UI-only) ---------------- */

function generateBulletsLite(t: TemplateDoc, section: string): string[] {
  const lower = section.toLowerCase();
  if (lower.includes("cover") || lower.includes("executive")) return ["Audience and ask", "One-line value prop", "Key metric anchor", "Why now"];
  if (lower.includes("market") || lower.includes("opportunity") || lower.includes("tam")) return ["TAM ($B)", "5-yr CAGR", "Why now — regulatory / market shift", "White space vs. incumbents"];
  if (lower.includes("underwrit") || lower.includes("uw")) return ["Target risk profile", "Mandatory hygiene controls", "Decline criteria", "Referral matrix"];
  if (lower.includes("financial") || lower.includes("p&l") || lower.includes("projection")) return ["5-yr GWP projection", "Loss ratio + sensitivity", "Expense ratio breakdown", "Net combined ratio"];
  if (lower.includes("team")) return ["Founders + key operators", "Track record", "Advisors / board", "Open hires next 12 months"];
  if (lower.includes("risk")) return ["Top 3 risks", "Mitigation per risk", "Kill criteria"];
  return [`Your content for "${section}"`, "Single most important point", "Supporting evidence", "What this implies"];
}

function generateChecklistItemsLite(t: TemplateDoc, section: string): string[] {
  const lower = section.toLowerCase();
  if (lower.includes("financial")) return ["NAIC Yellow / Blue Book pulled", "GAAP reconciled (if applicable)", "Schedule P reviewed", "RBC ratio walkthrough", "Reinsurance recoveries tied"];
  if (lower.includes("regulatory") || lower.includes("license")) return ["NIPR licensing pull complete", "Open SERFF filings reviewed", "Market conduct exam history", "Consumer complaint index", "AML / OFAC program review"];
  if (lower.includes("actuar")) return ["Pricing model walkthrough", "Loss-dev triangle review", "IBNR + tail factor", "Actuarial opinion read", "Sensitivity testing"];
  if (lower.includes("tech")) return ["Core platform reviewed", "API surface documented", "Cyber posture (MFA / EDR / IR)", "Pen-test report", "SaaS dependency map"];
  return [
    `${section} — sub-task 1`,
    `${section} — sub-task 2`,
    `${section} — sub-task 3`,
    `Owner sign-off`,
  ];
}
