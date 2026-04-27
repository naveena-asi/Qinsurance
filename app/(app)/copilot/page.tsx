"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Sparkles, Send, User, BarChart3, Layers, AlertTriangle, FileText, Search } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Msg = { id: string; role: "user" | "assistant"; body: string; sources?: { label: string; href: string }[] };

const SUGGESTED = [
  { label: "What's our combined ratio in TX?",                    icon: BarChart3,    },
  { label: "Show me top 3 markets I should appoint with",         icon: Layers,       },
  { label: "Which renewals expire in next 14 days?",              icon: FileText,     },
  { label: "Any TPA underperforming this quarter?",               icon: AlertTriangle },
  { label: "Summarise April bordereaux variance",                 icon: Search,       },
];

const SEED: Msg[] = [
  {
    id: "m1",
    role: "user",
    body: "What's our loss ratio trend across the book?",
  },
  {
    id: "m2",
    role: "assistant",
    body: "Across all 7 LoBs, weighted loss ratio has improved from **71% (Q1 2024)** to **62% (Q4 2025)** — a 9-point compression driven by:\n\n1. **Underwriting tightening** in Commercial Auto (still hot at 78%)\n2. **Cyber program scale** — BlueLine MGA running at a 52% LR\n3. **CAT-zone reweighting** in Homeowners (post-2024 hurricane season)\n\nThe one outlier is Commercial Auto (78% LR). Recommend reviewing TrailMark MGA — their Trucking program is at 102% combined ratio and one short-haul program is paused.",
    sources: [
      { label: "Carrier · Portfolio analytics", href: "/carrier/portfolio" },
      { label: "MGA · Capacity utilisation",     href: "/mga/capacity" },
      { label: "MGA · TPA performance",          href: "/mga/claims-oversight" },
    ],
  },
];

export default function Page() {
  const [messages, setMessages] = useState<Msg[]>(SEED);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, thinking]);

  function send(text?: string) {
    const body = (text ?? draft).trim();
    if (!body) return;
    const userMsg: Msg = { id: `u-${Date.now()}`, role: "user", body };
    setMessages((m) => [...m, userMsg]);
    setDraft("");
    setThinking(true);
    setTimeout(() => {
      const reply = mockReply(body);
      setMessages((m) => [...m, reply]);
      setThinking(false);
    }, 900);
  }

  return (
    <div className="px-6 py-8 max-w-4xl mx-auto space-y-6">
      <div>
        <div className="qi-chip mb-3 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> AI copilot · beta
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
          "What's killing my Texas auto book this quarter?" Get the answer in one prompt.
        </h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          Ask anything about your book in plain English — loss ratios, renewals at risk, claim
          trends, competitor moves, market appetite. Copilot reads the underlying data and
          deep-links straight to the surface where you can act on the answer.
        </p>
      </div>

      {/* Suggested */}
      <Card className="p-4">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2">Try asking…</div>
        <div className="flex items-center gap-2 flex-wrap">
          {SUGGESTED.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.label}
                onClick={() => send(s.label)}
                className="inline-flex items-center gap-2 h-8 px-3 rounded-full bg-white border border-ink-line text-ink-soft hover:border-brand-300 hover:text-brand-700 hover:bg-brand-50/60 transition text-[12px]"
              >
                <Icon className="w-3.5 h-3.5" />
                {s.label}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Chat */}
      <Card className="p-5 min-h-[480px] flex flex-col gap-4">
        <div className="flex-1 space-y-4 overflow-y-auto">
          {messages.map((m) => <Bubble key={m.id} msg={m} />)}
          {thinking && (
            <div className="flex items-start gap-3">
              <span
                className="w-9 h-9 rounded-tile text-white flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
              >
                <Sparkles className="w-4 h-4" />
              </span>
              <div className="flex items-center gap-1 mt-2.5">
                <Dot delay={0} />
                <Dot delay={150} />
                <Dot delay={300} />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); send(); }}
          className="flex items-end gap-2 pt-3 border-t border-brand-100"
        >
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder="Ask about your book…"
            rows={1}
            className="flex-1 rounded-lg border border-ink-line bg-white px-3 py-2 text-sm focus:outline-none focus:border-brand-500 focus:shadow-ring resize-none min-h-[40px] max-h-[160px]"
          />
          <Button type="submit" disabled={!draft.trim()} size="lg">
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </Card>

      <Card className="p-3 bg-amber-50/40 border-amber-200">
        <div className="text-[11px] text-amber-900">
          <b>Demo only.</b> Copilot answers are seeded — production-ready with retrieval over the
          underlying data and tool-use into the operating surfaces.
        </div>
      </Card>
    </div>
  );
}

function Bubble({ msg }: { msg: Msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={cn("flex items-start gap-3", isUser && "flex-row-reverse")}>
      <span
        className={cn("w-9 h-9 rounded-tile flex items-center justify-center shrink-0 text-white")}
        style={{ background: isUser ? "linear-gradient(135deg,#475569,#94A3B8)" : "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
      >
        {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
      </span>
      <div className={cn("max-w-[78%] rounded-2xl p-3.5 text-sm leading-relaxed", isUser ? "bg-brand-600 text-white" : "bg-brand-50/40 border border-brand-100 text-ink")}>
        <FormatMarkdownLite text={msg.body} />
        {msg.sources && msg.sources.length > 0 && (
          <div className="mt-3 pt-3 border-t border-brand-200/60 flex flex-wrap gap-1.5">
            {msg.sources.map((s) => (
              <Link key={s.href} href={s.href} className="inline-flex items-center h-6 px-2 rounded-full text-[10px] font-semibold bg-white border border-brand-200 text-brand-700 hover:bg-brand-50">
                {s.label} →
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FormatMarkdownLite({ text }: { text: string }) {
  // Render newlines as paragraphs and **bold** segments
  const parts = text.split("\n\n");
  return (
    <>
      {parts.map((p, i) => (
        <p key={i} className={i > 0 ? "mt-2.5" : ""}>
          {p.split(/(\*\*[^*]+\*\*)/).map((seg, j) => seg.startsWith("**") && seg.endsWith("**")
            ? <b key={j}>{seg.slice(2, -2)}</b>
            : <span key={j}>{seg}</span>)}
        </p>
      ))}
    </>
  );
}

function Dot({ delay }: { delay: number }) {
  return (
    <span
      className="w-1.5 h-1.5 rounded-full bg-brand-500"
      style={{ animation: `qi-pulse 1.2s ${delay}ms infinite ease-in-out` }}
    />
  );
}

function mockReply(prompt: string): Msg {
  const p = prompt.toLowerCase();
  if (p.includes("combined ratio") && p.includes("tx")) {
    return {
      id: `a-${Date.now()}`,
      role: "assistant",
      body: "Texas runs **combined ratio of ~96.0%** YTD — slightly above your overall portfolio of 92%. The drag is concentrated in:\n\n1. **Commercial Auto** in TX — 18% LR pts above target after the trucking renewals.\n2. **CAT season hangover** — 4 hail claims pending in San Antonio MSA.\n\nGood news: Property and BOP in TX are both running profitable (LR 58% and 55%).",
      sources: [
        { label: "Carrier · Portfolio (by state)",   href: "/carrier/portfolio" },
        { label: "Carrier · Submissions pipeline",   href: "/carrier/pipeline" },
      ],
    };
  }
  if (p.includes("renewal") && (p.includes("14") || p.includes("two weeks") || p.includes("next"))) {
    return {
      id: `a-${Date.now()}`,
      role: "assistant",
      body: "**3 renewals expire in the next 14 days:**\n\n1. Northwood Manufacturing — 8d — $198K — Marketing\n2. Skyline Coffee Co. — 14d — $78K — Pending\n3. Aspen Mountain Lodge — 19d — $92K — Renewed\n\nNorthwood is the riskiest — already in marketing and only 8 days out.",
      sources: [{ label: "Broker · Renewal calendar", href: "/broker/renewals" }],
    };
  }
  if (p.includes("tpa") || p.includes("underperform")) {
    return {
      id: `a-${Date.now()}`,
      role: "assistant",
      body: "**Crawford (Trucking)** is currently flagged Underperforming:\n\n- Cycle time: **28 days** (target 22)\n- Reopen rate: **6.4%** (target <5)\n- Litigation: **14.2%** (target <8)\n- Customer satisfaction: **3.6 / 5**\n\nA 6-month corrective-action plan is in place; quarterly TPA scorecard reviews start next month. The other 3 TPAs are on track or outperforming.",
      sources: [{ label: "MGA · TPA performance", href: "/mga/claims-oversight" }],
    };
  }
  if (p.includes("market") && p.includes("appoint")) {
    return {
      id: `a-${Date.now()}`,
      role: "assistant",
      body: "Based on your appetite + book gaps, **3 markets to consider:**\n\n1. **Cytora** — AI commercial risk, fits your Cyber expansion play\n2. **Lloyd's syndicate 2845** — adds excess casualty capacity ($25M+)\n3. **Akinova** — reinsurance marketplace for non-standard placements\n\nCurrent appointments are well-balanced across primary + specialty; the gap is in excess casualty placements above your existing wholesale partners.",
      sources: [
        { label: "Broker · Appointed markets",  href: "/broker/markets" },
        { label: "Wholesale · E&S markets",      href: "/wholesaler/markets" },
      ],
    };
  }
  if (p.includes("bordereaux") || p.includes("variance")) {
    return {
      id: `a-${Date.now()}`,
      role: "assistant",
      body: "**April bordereaux** variance vs. March:\n\n- Cyber for SMB Tech: GWP **−4.4%** (premium softening)\n- Trucking long-haul: GWP **−9.5%**, ceded loss **−43%** (good news)\n- Pet D2C: GWP **−4.2%**, normal seasonal\n- Equine: data not yet drafted\n\nNo material reconciliation issues; one program (Trucking short-haul) is paused.",
      sources: [{ label: "MGA · Bordereaux", href: "/mga/bordereaux" }],
    };
  }
  return {
    id: `a-${Date.now()}`,
    role: "assistant",
    body: "I'd answer this from your book data in production. For now — try one of the suggested prompts above for a worked example.",
    sources: [{ label: "Reports · Templates", href: "/reports" }],
  };
}
