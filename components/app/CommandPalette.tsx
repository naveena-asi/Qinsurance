"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Boxes, Activity, Layers, BookOpen, Users, CornerDownLeft, ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { COMPONENTS } from "@/lib/content/components";
import { STAGES } from "@/lib/content/stages";
import { SECTORS } from "@/lib/content/sectors";
import { GLOSSARY } from "@/lib/content/glossary";
import { PERSONAS } from "@/lib/personas";

type Kind = "component" | "stage" | "sector" | "term" | "persona" | "module";

type Item = {
  kind: Kind;
  id: string;
  title: string;
  subtitle?: string;
  href: string;
};

function buildIndex(): Item[] {
  const out: Item[] = [];
  out.push(
    { kind: "module", id: "dashboard",   title: "Dashboard",      subtitle: "Go to dashboard",        href: "/dashboard" },
    { kind: "module", id: "chain",       title: "Value Chain",    subtitle: "11 components",           href: "/chain" },
    { kind: "module", id: "sectors",     title: "Sub-sectors",    subtitle: "Commercial / Personal / L&H / Specialty", href: "/sectors" },
    { kind: "module", id: "flow",        title: "Lifecycle",      subtitle: "8-stage pipeline",        href: "/flow" },
    { kind: "module", id: "reinsurance", title: "Reinsurance",    subtitle: "Treaty, fac, flow, simulator", href: "/reinsurance" },
    { kind: "module", id: "sim",         title: "Cession simulator", subtitle: "Ceded-% simulator",    href: "/reinsurance/simulator" },
    { kind: "module", id: "carrier-ops",   title: "Carrier ops",            subtitle: "Pipeline · Book · Portfolio · Reinsurance", href: "/carrier" },
    { kind: "module", id: "mga-ops",       title: "MGA ops",                subtitle: "Programs · Bordereaux · Due diligence",    href: "/mga" },
    { kind: "module", id: "broker-ops",    title: "Broker ops",             subtitle: "Pipeline · Renewals · Markets",            href: "/broker" },
    { kind: "module", id: "wholesaler-ops",title: "Wholesale ops",          subtitle: "Submissions · Markets · Surplus-lines tax", href: "/wholesaler" },
    { kind: "module", id: "reinsurer-ops", title: "Reinsurer ops",          subtitle: "Treaty book · Recoveries · Retro · Renewals", href: "/reinsurer" },
    { kind: "module", id: "uw-desk",       title: "Underwriter desk",       subtitle: "Carrier · daily UW queue",                  href: "/carrier/uw-desk" },
    { kind: "module", id: "claims-desk",   title: "Adjuster desk",          subtitle: "Carrier · daily claims queue",              href: "/carrier/claims-desk" },
    { kind: "module", id: "appointments",  title: "Producer appointments",  subtitle: "Carrier · agent / broker / MGA roster",     href: "/carrier/appointments" },
    { kind: "module", id: "serff",         title: "SERFF filings",          subtitle: "Carrier · rate / rule / form pipeline",     href: "/carrier/filings" },
    { kind: "module", id: "schedule-p",    title: "Schedule P",             subtitle: "Carrier · loss-dev triangle + IBNR",        href: "/carrier/schedule-p" },
    { kind: "module", id: "insured",       title: "Customer portal",        subtitle: "My policies · My claims · File a claim",   href: "/insured" },
    { kind: "module", id: "file-claim",    title: "File a claim",           subtitle: "Customer FNOL form",                        href: "/insured/file-claim" },
    { kind: "module", id: "notifications", title: "Notifications",          subtitle: "Inbox — annotations · leads · claims",      href: "/notifications" },
    { kind: "module", id: "settings",      title: "Settings",               subtitle: "Profile · notifications · security",        href: "/settings" },
    { kind: "module", id: "mga-prog-new",   title: "Create program",        subtitle: "MGA program-creation wizard",               href: "/mga/programs/new" },
    { kind: "module", id: "treaty-renewals",title: "Treaty renewals",       subtitle: "MGA · reinsurance renewal calendar",        href: "/mga/treaty-renewals" },
    { kind: "module", id: "capacity",       title: "Capacity utilisation", subtitle: "MGA · capacity vs. forecast",               href: "/mga/capacity" },
    { kind: "module", id: "tpa",            title: "TPA performance",       subtitle: "MGA · third-party admin scorecards",        href: "/mga/claims-oversight" },
    { kind: "module", id: "commissions",    title: "Commissions tracker",   subtitle: "Broker · YTD earned + paid + contingent",   href: "/broker/commissions" },
    { kind: "module", id: "markets",        title: "Appointed markets",     subtitle: "Broker · carrier + MGA appointments",       href: "/broker/markets" },
    { kind: "module", id: "cois",           title: "Certificates of Insurance", subtitle: "Broker · ACORD 25 / 28 issuance",       href: "/broker/cois" },
    { kind: "module", id: "endorsements",   title: "Endorsement requests",  subtitle: "Broker · mid-term policy changes",          href: "/broker/endorsements" },
    { kind: "module", id: "billing",        title: "My billing",            subtitle: "Customer · invoices + autopay",             href: "/insured/billing" },
    { kind: "module", id: "my-end",         title: "My endorsements",       subtitle: "Customer · request a policy change",        href: "/insured/endorsements" },
    { kind: "module", id: "my-docs",        title: "My documents",          subtitle: "Customer · documents library",              href: "/insured/documents" },
    { kind: "module", id: "copilot",        title: "AI copilot",            subtitle: "Ask anything about your book",              href: "/copilot" },
    { kind: "module", id: "documents-org",  title: "Documents library",     subtitle: "Org-wide · treaty / filings / bordereaux",  href: "/documents" },
    { kind: "module", id: "tickets",        title: "Tickets",               subtitle: "Service desk queue",                        href: "/tickets" },
    { kind: "module", id: "audit",          title: "Audit log",             subtitle: "Activity feed across the platform",         href: "/audit" },
    { kind: "module", id: "reports",        title: "Reports",               subtitle: "Saved + template reports",                  href: "/reports" },
    { kind: "module", id: "api-keys",       title: "API keys & webhooks",   subtitle: "Settings · integrations",                   href: "/settings/api" },
    { kind: "module", id: "billing-set",    title: "Billing & usage",       subtitle: "Settings · plan + invoices + usage",        href: "/settings/billing" },
    { kind: "module", id: "captive",        title: "Captive insurer",       subtitle: "Self-insured · tower · retained losses",    href: "/captive" },
    { kind: "module", id: "agency",         title: "Agency management",     subtitle: "Producers · licensing · splits · contracts", href: "/agency" },
    { kind: "module", id: "templates",      title: "Templates library",     subtitle: "Pitch decks · diligence · memos · models",  href: "/templates" },
    { kind: "module", id: "ma",             title: "M&A workspace",         subtitle: "Deals · diligence · comps · integration",   href: "/ma" },
    { kind: "module", id: "directory",   title: "Distribution directory", subtitle: "Carriers · Brokers · Wholesalers · MGAs", href: "/directory" },
    { kind: "module", id: "onboard",     title: "List my company",        subtitle: "Partner onboarding wizard",  href: "/directory/onboard" },
    { kind: "module", id: "leads",       title: "Leads",                  subtitle: "Capture, qualify, match",    href: "/leads" },
    { kind: "module", id: "leads-new",   title: "New lead",               subtitle: "Capture an inbound lead",    href: "/leads/new" },
    { kind: "module", id: "glossary",    title: "Glossary",       subtitle: `${GLOSSARY.length} terms`, href: "/glossary" },
    { kind: "module", id: "workspace",   title: "Workspace",      subtitle: "Members + annotations",   href: "/workspace" },
    { kind: "module", id: "pricing",     title: "Pricing",        subtitle: "Free / Team / Enterprise", href: "/pricing" },
  );
  for (const c of COMPONENTS) {
    out.push({ kind: "component", id: c.id, title: c.name, subtitle: `Component #${c.order}`, href: `/chain?c=${c.id}` });
  }
  for (const s of STAGES) {
    out.push({ kind: "stage", id: s.id, title: s.name, subtitle: `Stage #${s.order} · ${s.blurb}`, href: `/flow?stage=${s.id}` });
  }
  for (const sec of SECTORS) {
    const parentLabel = ({ COMMERCIAL: "Commercial P&C", PERSONAL: "Personal P&C", LH: "Life & Health", SPECIALTY: "Specialty" } as const)[sec.parent];
    out.push({ kind: "sector", id: sec.id, title: sec.name, subtitle: parentLabel, href: `/sectors?s=${sec.id}` });
  }
  for (const t of GLOSSARY) {
    out.push({
      kind: "term",
      id: t.id,
      title: t.abbr ? `${t.term} · ${t.abbr}` : t.term,
      subtitle: t.short,
      href: `/glossary/${t.id}`,
    });
  }
  for (const p of PERSONAS) {
    out.push({ kind: "persona", id: p.id, title: p.title, subtitle: "Persona default view", href: p.defaultRoute });
  }
  return out;
}

function rank(item: Item, q: string): number {
  if (!q) return 0;
  const qn = q.toLowerCase();
  const t = item.title.toLowerCase();
  const s = (item.subtitle ?? "").toLowerCase();
  let score = 0;
  if (t === qn) score += 1000;
  if (t.startsWith(qn)) score += 300;
  if (t.includes(qn)) score += 120;
  if (s.includes(qn)) score += 40;
  // token matches
  const toks = qn.split(/\s+/).filter(Boolean);
  for (const tok of toks) {
    if (t.includes(tok)) score += 8;
    if (s.includes(tok)) score += 3;
  }
  return score;
}

const KIND_ORDER: Kind[] = ["module", "component", "stage", "sector", "term", "persona"];

const KIND_LABEL: Record<Kind, string> = {
  module: "Modules",
  component: "Value chain",
  stage: "Lifecycle stages",
  sector: "Sub-sectors",
  term: "Glossary",
  persona: "Personas",
};

const KIND_ICON: Record<Kind, React.ComponentType<{ className?: string }>> = {
  module: Search,
  component: Boxes,
  stage: Activity,
  sector: Layers,
  term: BookOpen,
  persona: Users,
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const index = useMemo(() => buildIndex(), []);

  // Global hotkeys: ⌘K / Ctrl+K / "/"
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }
      if (!open && e.key === "/" && !isTypingTarget(e.target)) {
        e.preventDefault();
        setOpen(true);
        return;
      }
      if (open && e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      setQ("");
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo(() => {
    const s = q.trim();
    if (!s) {
      // Default: show module shortcuts first, then top glossary
      return [
        ...index.filter((i) => i.kind === "module"),
        ...index.filter((i) => i.kind === "component").slice(0, 5),
        ...index.filter((i) => i.kind === "stage").slice(0, 4),
      ];
    }
    return index
      .map((it) => ({ it, score: rank(it, s) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30)
      .map((x) => x.it);
  }, [index, q]);

  useEffect(() => {
    setCursor(0);
  }, [q]);

  function navigate(item: Item) {
    setOpen(false);
    router.push(item.href);
  }

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => Math.min(results.length - 1, c + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setCursor((c) => Math.max(0, c - 1)); }
    else if (e.key === "Enter") {
      e.preventDefault();
      const it = results[cursor];
      if (it) navigate(it);
    }
  }

  // Group items by kind for display, preserving sort order
  const grouped = useMemo(() => {
    const m = new Map<Kind, Item[]>();
    for (const it of results) {
      const arr = m.get(it.kind) ?? [];
      arr.push(it);
      m.set(it.kind, arr);
    }
    return KIND_ORDER.map((k) => [k, m.get(k) ?? []] as const).filter(([, arr]) => arr.length);
  }, [results]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setOpen(false)}
          />
          <motion.div
            role="dialog"
            aria-label="Command palette"
            className="fixed z-50 left-1/2 -translate-x-1/2 top-[14vh] w-[min(640px,94vw)]"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
          >
            <div className="qi-card overflow-hidden">
              {/* Search row */}
              <div className="flex items-center gap-2 px-4 h-14 border-b border-brand-100">
                <Search className="w-4 h-4 text-ink-mute" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Jump to a module, component, stage, sub-sector, term, or persona…"
                  className="flex-1 h-full bg-transparent outline-none text-ink text-[15px] placeholder:text-ink-mute"
                />
                <kbd className="hidden sm:inline-flex items-center gap-1 text-[10px] text-ink-mute border border-ink-line rounded px-1.5 py-0.5">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-[60vh] overflow-y-auto py-2">
                {results.length === 0 && (
                  <div className="p-10 text-center text-ink-soft text-sm">
                    No matches for “{q}”. Try a different term.
                  </div>
                )}

                {grouped.map(([kind, items]) => (
                  <div key={kind} className="px-2 pb-2">
                    <div className="flex items-center gap-2 px-3 py-1.5 text-[10px] uppercase tracking-wider font-semibold text-ink-mute">
                      {KIND_LABEL[kind]}
                    </div>
                    <div>
                      {items.map((it) => {
                        const absolute = results.indexOf(it);
                        const active = absolute === cursor;
                        const Icon = KIND_ICON[kind];
                        return (
                          <button
                            key={`${it.kind}-${it.id}`}
                            onMouseEnter={() => setCursor(absolute)}
                            onClick={() => navigate(it)}
                            className={cn(
                              "w-full flex items-center gap-3 px-3 h-10 rounded-lg text-left transition",
                              active ? "bg-brand-50 text-ink" : "hover:bg-brand-50/60 text-ink-soft",
                            )}
                          >
                            <span
                              className={cn(
                                "w-7 h-7 rounded-tile flex items-center justify-center shrink-0",
                                active ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-700",
                              )}
                            >
                              <Icon className="w-3.5 h-3.5" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-[13px] font-semibold text-ink truncate">{it.title}</span>
                              {it.subtitle && <span className="block text-[11px] text-ink-mute truncate">{it.subtitle}</span>}
                            </span>
                            {active && (
                              <CornerDownLeft className="w-3.5 h-3.5 text-brand-700" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer hints */}
              <div className="border-t border-brand-100 px-4 py-2 flex items-center gap-4 text-[10px] text-ink-mute">
                <span className="inline-flex items-center gap-1"><ArrowUpDown className="w-3 h-3" /> Navigate</span>
                <span className="inline-flex items-center gap-1"><CornerDownLeft className="w-3 h-3" /> Open</span>
                <span className="ml-auto">⌘K / Ctrl+K · /</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function isTypingTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || el.isContentEditable === true;
}
