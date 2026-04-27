"use client";

import { useState } from "react";
import { FileImage, FileText, Film, Loader2, Download, CheckCircle2, AlertTriangle } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import { exportElementAsPng, exportFullInfographicPng, exportReportPdf } from "@/lib/export";

type Props = {
  open: boolean;
  onClose: () => void;
  /** DOM id of the element to capture for "Current view PNG" */
  targetId?: string;
  /** Used in filenames */
  viewLabel?: string;
  /** Optional persona / company context forwarded to /print/report */
  personaId?: string;
  companyName?: string;
};

type Status =
  | { kind: "idle" }
  | { kind: "running"; label: string }
  | { kind: "done"; label: string }
  | { kind: "error"; label: string; message: string };

export function ExportDialog({
  open, onClose, targetId, viewLabel = "qinsurance", personaId, companyName,
}: Props) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const reportUrl = (() => {
    const sp = new URLSearchParams();
    if (personaId) sp.set("p", personaId);
    if (companyName) sp.set("co", companyName);
    const q = sp.toString();
    return `/print/report${q ? `?${q}` : ""}`;
  })();

  async function run(label: string, fn: () => Promise<void>) {
    setStatus({ kind: "running", label });
    try {
      await fn();
      setStatus({ kind: "done", label });
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : String(e);
      setStatus({ kind: "error", label, message });
    }
  }

  function doCurrentPng() {
    if (!targetId) {
      setStatus({ kind: "error", label: "Current view PNG", message: "No target set for this view." });
      return;
    }
    const el = document.getElementById(targetId);
    if (!el) {
      setStatus({ kind: "error", label: "Current view PNG", message: `DOM element #${targetId} not found.` });
      return;
    }
    void run("Current view PNG", () => exportElementAsPng(el, `${viewLabel}.png`));
  }

  function doFullPng() {
    void run("Full infographic PNG", () => exportFullInfographicPng(reportUrl, `${viewLabel}-report.png`));
  }

  function doPdf() {
    void run("PDF report", () => exportReportPdf(reportUrl, `${viewLabel}-report.pdf`));
  }

  const busy = status.kind === "running";

  return (
    <Drawer open={open} onClose={onClose} ariaLabel="Export" width={520}>
      <div className="p-6 md:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <IconTile icon={<Download />} band="strategy" size="lg" />
          <div>
            <h2 className="text-xl font-bold text-ink">Export</h2>
            <p className="text-sm text-ink-soft mt-1">
              Download this view as a PNG, a full persona-aware report PDF, or the whole thing as one big infographic image.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <Option
            title="Current view — PNG"
            description="Capture what's on screen right now (the explorer area). Best for slide decks."
            icon={<FileImage />}
            onClick={doCurrentPng}
            disabled={busy || !targetId}
            note={!targetId ? "Not available for this view." : undefined}
          />
          <Option
            title="Full infographic — PNG"
            description="A single tall image: value chain + lifecycle + reinsurance + KPI appendix."
            icon={<FileImage />}
            onClick={doFullPng}
            disabled={busy}
            highlight
          />
          <Option
            title="Persona-aware report — PDF"
            description="Multi-page A4 PDF: cover → chain → lifecycle → reinsurance → KPI appendix."
            icon={<FileText />}
            onClick={doPdf}
            disabled={busy}
          />
          <Option
            title="Animated GIF"
            description="Queued for the render worker in M4b. Client-side GIF capture coming with server-side gifski."
            icon={<Film />}
            onClick={() => {}}
            disabled
            soon
          />
        </div>

        <StatusLine status={status} />

        <div className="text-[11px] text-ink-mute pt-3 border-t border-brand-100">
          Tip: for the highest-fidelity PDF, run the export from a desktop-width browser window so the
          capture renders at full resolution.
        </div>
      </div>
    </Drawer>
  );
}

function Option({
  title, description, icon, onClick, disabled, note, highlight, soon,
}: {
  title: string; description: string; icon: React.ReactNode;
  onClick: () => void; disabled?: boolean; note?: string; highlight?: boolean; soon?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "group w-full text-left rounded-card border p-4 flex items-start gap-3 transition",
        disabled
          ? "bg-brand-50/30 border-brand-100/70 cursor-not-allowed opacity-70"
          : "bg-white border-ink-line hover:border-brand-300 hover:shadow-card hover:-translate-y-0.5",
        highlight && !disabled && "ring-2 ring-brand-200",
      )}
    >
      <span
        className="w-10 h-10 rounded-tile flex items-center justify-center text-white shrink-0"
        style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
      >
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className="text-sm font-semibold text-ink">{title}</div>
          {soon && (
            <span className="inline-flex items-center h-5 px-2 rounded-full bg-amber-50 text-amber-800 text-[10px] font-semibold border border-amber-200">
              Soon
            </span>
          )}
        </div>
        <div className="text-xs text-ink-soft mt-0.5 leading-snug">{description}</div>
        {note && <div className="mt-2 text-[11px] text-ink-mute">{note}</div>}
      </div>
    </button>
  );
}

function StatusLine({ status }: { status: Status }) {
  if (status.kind === "idle") return null;
  if (status.kind === "running") {
    return (
      <div className="rounded-xl bg-brand-50 border border-brand-100 text-brand-800 text-sm p-3 flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span>{status.label} — rendering…</span>
      </div>
    );
  }
  if (status.kind === "done") {
    return (
      <div className="rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm p-3 flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4" />
        <span>{status.label} downloaded.</span>
      </div>
    );
  }
  return (
    <div className="rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm p-3 flex items-start gap-2">
      <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
      <div>
        <div className="font-semibold">{status.label} failed</div>
        <div className="text-xs mt-0.5">{status.message}</div>
      </div>
    </div>
  );
}
