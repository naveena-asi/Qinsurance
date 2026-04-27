"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, ExternalLink, Globe, Share2, Code2 } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { IconTile } from "@/components/ui/IconTile";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import { copyToClipboard } from "@/lib/export";

type SizePreset = { id: string; label: string; w: number; h: number };

const SIZES: SizePreset[] = [
  { id: "16x9", label: "16:9", w: 800, h: 450 },
  { id: "4x3",  label: "4:3",  w: 720, h: 540 },
  { id: "card", label: "Card", w: 480, h: 560 },
];

type Props = {
  open: boolean;
  onClose: () => void;
  /** Route path inside the app (e.g. "/chain?c=underwriting"). */
  appPath: string;
  /** Route path inside the embed tree (e.g. "/embed/chain?c=underwriting"). */
  embedPath: string;
  /** Title + description used in the OG preview. */
  title: string;
  description: string;
};

export function ShareDialog({ open, onClose, appPath, embedPath, title, description }: Props) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [origin, setOrigin] = useState<string>("");
  const [size, setSize] = useState<SizePreset>(SIZES[0]);

  useEffect(() => {
    if (typeof window !== "undefined") setOrigin(window.location.origin);
  }, []);

  const publicUrl = origin ? origin + appPath : appPath;
  const embedUrl = origin ? origin + embedPath : embedPath;

  const iframeSnippet = useMemo(
    () => `<iframe src="${embedUrl}" width="${size.w}" height="${size.h}" frameborder="0" loading="lazy" style="border-radius:12px;border:1px solid #EDE9FE;"></iframe>`,
    [embedUrl, size],
  );

  async function copy(key: string, text: string) {
    await copyToClipboard(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 1800);
  }

  return (
    <Drawer open={open} onClose={onClose} ariaLabel="Share" width={560}>
      <div className="p-6 md:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <IconTile icon={<Share2 />} band="presale" size="lg" />
          <div>
            <h2 className="text-xl font-bold text-ink">Share</h2>
            <p className="text-sm text-ink-soft mt-1">
              Copy a public link or grab the iframe snippet to embed this view in Notion, Slides, or your deck.
            </p>
          </div>
        </div>

        {/* OG preview */}
        <div className="qi-card overflow-hidden">
          <div className="aspect-[1.91/1] relative" style={{ background: "linear-gradient(135deg,#8633B8,#9c4dcc 55%,#9c4dcc)" }}>
            <div className="absolute inset-0 bg-white/10" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
              <Logo compact />
              <div className="mt-3 text-xl md:text-2xl font-bold max-w-md leading-tight">{title}</div>
              <div className="mt-2 text-xs md:text-sm opacity-90 max-w-md leading-snug">{description}</div>
            </div>
          </div>
          <div className="px-4 py-2.5 bg-white flex items-center justify-between">
            <div className="text-[11px] text-ink-mute truncate">{publicUrl}</div>
            <div className="text-[10px] text-ink-mute font-semibold">OG · Twitter preview</div>
          </div>
        </div>

        {/* Public link */}
        <Section
          icon={<Globe className="w-3.5 h-3.5" />}
          title="Public link"
          subtitle="Read-only — works without sign-in for public modules."
        >
          <CopyField
            value={publicUrl}
            copied={copiedKey === "link"}
            onCopy={() => copy("link", publicUrl)}
            trailing={
              <a
                href={appPath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-brand-700 font-semibold hover:text-brand-900"
              >
                Open <ExternalLink className="w-3 h-3" />
              </a>
            }
          />
        </Section>

        {/* Embed */}
        <Section
          icon={<Code2 className="w-3.5 h-3.5" />}
          title="Embed iframe"
          subtitle="Paste into Notion / Confluence / docs that accept HTML embeds."
        >
          <div className="flex items-center gap-2 mb-3">
            {SIZES.map((s) => (
              <button
                key={s.id}
                onClick={() => setSize(s)}
                className={cn(
                  "h-7 px-3 rounded-full text-[11px] font-semibold border transition",
                  size.id === s.id
                    ? "bg-brand-600 text-white border-brand-600 shadow-[0_4px_10px_rgba(106,27,154,0.24)]"
                    : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
                )}
              >
                {s.label} · {s.w}×{s.h}
              </button>
            ))}
          </div>

          <CopyField value={iframeSnippet} mono copied={copiedKey === "iframe"} onCopy={() => copy("iframe", iframeSnippet)} />

          <div className="mt-2">
            <a
              href={embedPath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-brand-700 font-semibold hover:text-brand-900"
            >
              Open embed in new tab <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </Section>

        <div className="text-[11px] text-ink-mute pt-3 border-t border-brand-100">
          For private / team-only sharing (authed link, per-workspace access) — that lands with M5 (workspaces + Stripe).
        </div>
      </div>
    </Drawer>
  );
}

function Section({
  icon, title, subtitle, children,
}: { icon: React.ReactNode; title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-1">
        {icon} {title}
      </div>
      <div className="text-xs text-ink-soft mb-3">{subtitle}</div>
      {children}
    </section>
  );
}

function CopyField({
  value, copied, onCopy, mono, trailing,
}: {
  value: string; copied: boolean; onCopy: () => void; mono?: boolean; trailing?: React.ReactNode;
}) {
  return (
    <div className="relative">
      <textarea
        readOnly
        value={value}
        rows={mono ? 4 : 1}
        className={cn(
          "w-full rounded-btn border border-ink-line bg-white text-ink p-3 pr-20 resize-none focus:outline-none focus:border-brand-500 focus:shadow-ring",
          mono ? "font-mono text-[11px] leading-snug" : "text-sm",
        )}
      />
      <button
        onClick={onCopy}
        className={cn(
          "absolute top-2 right-2 inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-[11px] font-semibold border transition",
          copied
            ? "bg-emerald-600 text-white border-emerald-600"
            : "bg-white text-brand-700 border-brand-200 hover:border-brand-400",
        )}
      >
        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
        {copied ? "Copied" : "Copy"}
      </button>
      {trailing && <div className="mt-2">{trailing}</div>}
    </div>
  );
}
