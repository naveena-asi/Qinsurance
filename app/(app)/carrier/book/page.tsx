"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { BOOK } from "@/lib/content/carrier-ops";
import { CompanyLink } from "@/components/directory/CompanyLink";
import { cn } from "@/lib/cn";

const STATUSES = ["ALL", "InForce", "PendingRenewal", "Cancelled"] as const;

export default function Page() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<typeof STATUSES[number]>("ALL");

  const filtered = useMemo(() => {
    return BOOK
      .filter((p) => filter === "ALL" || p.status === filter)
      .filter((p) => q.trim() === "" ||
        p.insured.toLowerCase().includes(q.toLowerCase()) ||
        p.lob.toLowerCase().includes(q.toLowerCase()) ||
        p.state.toLowerCase().includes(q.toLowerCase()) ||
        p.id.toLowerCase().includes(q.toLowerCase()),
      );
  }, [q, filter]);

  const totals = useMemo(() => {
    const inForce = BOOK.filter((p) => p.status === "InForce" || p.status === "PendingRenewal");
    const totalPremium = inForce.reduce((s, p) => s + p.premium, 0);
    return { count: inForce.length, premium: totalPremium };
  }, []);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/carrier" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Carrier hub
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Carrier · Book of business</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Book of business</h1>
          <p className="text-ink-soft mt-1.5">All policies on the books — sortable by status, LoB, state, agent.</p>
        </div>
        <div className="text-right">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">In-force premium</div>
          <div className="text-2xl font-bold text-brand-700 tabular-nums">${totals.premium.toLocaleString()}</div>
          <div className="text-[11px] text-ink-mute">{totals.count} policies</div>
        </div>
      </div>

      <div className="qi-card p-3 flex flex-col md:flex-row gap-3">
        <Input icon={<Search className="w-4 h-4" />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search policy #, insured, LoB, state…" />
        <div className="flex items-center gap-1.5">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                "h-9 px-3 rounded-full text-[11px] font-semibold border transition whitespace-nowrap",
                filter === s ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {s === "ALL" ? "All" : s === "PendingRenewal" ? "Pending Renewal" : s === "InForce" ? "In Force" : s}
            </button>
          ))}
        </div>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-brand-50/40 text-[10px] uppercase tracking-wider text-ink-mute">
                <Th>Policy #</Th>
                <Th>Insured</Th>
                <Th>LoB</Th>
                <Th>State</Th>
                <Th align="right">Premium</Th>
                <Th>Effective</Th>
                <Th>Expires</Th>
                <Th>Agent</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-t border-brand-100 hover:bg-brand-50/40 transition">
                  <Td><span className="font-mono text-[11px] text-ink-soft">{p.id}</span></Td>
                  <Td><CompanyLink name={p.insured} className="font-semibold" fallbackClass="font-semibold text-ink" /></Td>
                  <Td>{p.lob}</Td>
                  <Td>{p.state}</Td>
                  <Td align="right" className="tabular-nums">${p.premium.toLocaleString()}</Td>
                  <Td>{new Date(p.effective).toLocaleDateString()}</Td>
                  <Td>{new Date(p.expires).toLocaleDateString()}</Td>
                  <Td><CompanyLink name={p.agent} fallbackClass="text-ink" /></Td>
                  <Td><StatusPill status={p.status} /></Td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="text-center py-10 text-ink-mute">No matches.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Th({ children, align = "left" }: { children: React.ReactNode; align?: "left" | "right" }) {
  return <th className={`px-3 py-2 font-semibold ${align === "right" ? "text-right" : "text-left"}`}>{children}</th>;
}
function Td({ children, align = "left", className = "" }: { children: React.ReactNode; align?: "left" | "right"; className?: string }) {
  return <td className={`px-3 py-2.5 ${align === "right" ? "text-right" : "text-left"} ${className}`}>{children}</td>;
}
function StatusPill({ status }: { status: "InForce" | "PendingRenewal" | "Cancelled" }) {
  const map = {
    InForce:        { bg: "#DCFCE7", fg: "#15803D", label: "In Force" },
    PendingRenewal: { bg: "#FEF3C7", fg: "#B45309", label: "Pending Renewal" },
    Cancelled:      { bg: "#FEE2E2", fg: "#B91C1C", label: "Cancelled" },
  } as const;
  const m = map[status];
  return <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold" style={{ background: m.bg, color: m.fg }}>{m.label}</span>;
}
