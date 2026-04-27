"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Building2, Plus, Search, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  COMPANIES, TYPE_LABEL, TYPE_BLURB, type CompanyType,
} from "@/lib/content/directory";
import { CompanyAvatar, TypeBadge } from "@/components/directory/CompanyAvatar";
import { cn } from "@/lib/cn";

const TABS: CompanyType[] = ["CARRIER", "BROKER", "WHOLESALER", "MGA"];

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const router = useRouter();
  const params = useSearchParams();

  const initial = (params.get("type") as CompanyType) || "CARRIER";
  const [tab, setTab] = useState<CompanyType>(TABS.includes(initial) ? initial : "CARRIER");
  const [q, setQ] = useState("");

  function setTabAndUrl(t: CompanyType) {
    setTab(t);
    const sp = new URLSearchParams(params.toString());
    sp.set("type", t);
    router.replace(`/directory?${sp.toString()}`, { scroll: false });
  }

  const list = useMemo(() => {
    const base = COMPANIES.filter((c) => c.type === tab);
    if (!q.trim()) return base;
    const s = q.toLowerCase();
    return base.filter(
      (c) => c.name.toLowerCase().includes(s) ||
             c.tagline.toLowerCase().includes(s) ||
             c.lobs.some((l) => l.toLowerCase().includes(s)) ||
             (c.selectedStates ?? []).some((st) => st.toLowerCase().includes(s)),
    );
  }, [tab, q]);

  const counts = useMemo(() => {
    const m: Record<CompanyType, number> = { CARRIER: 0, BROKER: 0, WHOLESALER: 0, MGA: 0 };
    for (const c of COMPANIES) m[c.type]++;
    return m;
  }, []);

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">Marketing &amp; Distribution · Directory</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
            Placing a risk you've never written? Stop emailing 14 underwriters.
          </h1>
          <p className="text-ink-soft mt-1.5 max-w-2xl">
            Every carrier, broker, wholesaler, and MGA with the LoB they write, the states
            they're in, the appetite they actually have, and the right person to talk to.
            Search, open a profile, or list your own company in minutes.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/leads"><Button variant="secondary">Leads <ArrowRight className="w-4 h-4" /></Button></Link>
          <Link href="/directory/onboard">
            <Button><Plus className="w-4 h-4" />List my company</Button>
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-stretch gap-2 flex-wrap">
        {TABS.map((t) => {
          const active = t === tab;
          return (
            <button
              key={t}
              onClick={() => setTabAndUrl(t)}
              className={cn(
                "rounded-card border px-4 py-3 text-left transition flex items-center gap-3 min-w-[180px]",
                active ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-200" : "bg-white border-ink-line hover:border-brand-300",
              )}
            >
              <span
                className="w-9 h-9 rounded-tile flex items-center justify-center text-white"
                style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
              >
                <Building2 className="w-4 h-4" />
              </span>
              <div>
                <div className="text-sm font-semibold text-ink">{TYPE_LABEL[t]}</div>
                <div className="text-[11px] text-ink-mute">{TYPE_BLURB[t]} · {counts[t]} listed</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="qi-card p-3">
        <Input
          icon={<Search className="w-4 h-4" />}
          placeholder={`Search ${TYPE_LABEL[tab]} by name, LoB, or state…`}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {list.length === 0 && (
          <Card className="p-8 text-center md:col-span-2 lg:col-span-3">
            <div className="text-ink font-semibold">No matches</div>
            <div className="text-sm text-ink-soft mt-1">Try a different LoB or state code.</div>
          </Card>
        )}
        {list.map((c) => (
          <Link key={c.id} href={`/directory/${c.id}`}>
            <Card interactive className="p-5 h-full">
              <div className="flex items-start gap-3">
                <CompanyAvatar company={c} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="text-sm font-bold text-ink truncate">{c.name}</div>
                    {c.highlight && <Sparkles className="w-3 h-3 text-brand-600" />}
                  </div>
                  <div className="text-[11px] text-ink-mute">{c.hq}</div>
                </div>
                <TypeBadge type={c.type} />
              </div>

              <div className="mt-3 text-xs text-ink-soft leading-snug line-clamp-2">{c.tagline}</div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.lobs.slice(0, 3).map((l) => (
                  <span key={l} className="qi-chip !h-6 !px-2 !text-[10px]">{l}</span>
                ))}
                {c.lobs.length > 3 && (
                  <span className="qi-chip !h-6 !px-2 !text-[10px] !bg-white">+{c.lobs.length - 3}</span>
                )}
              </div>

              <div className="mt-3 pt-3 border-t border-brand-100 grid grid-cols-2 gap-2 text-[11px]">
                <Stat k="States" v={c.states === "All 50" || c.states === "50 + DC" ? c.states : `${c.selectedStates?.length ?? 0} states`} />
                {c.amBest && <Stat k="AM Best" v={c.amBest} />}
                {typeof c.gwpUsdBillions === "number" && <Stat k="US GWP" v={`$${c.gwpUsdBillions}B`} />}
                <Stat k="Quote API" v={c.ratesByApi ? "Yes" : "No"} />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-ink-mute">{k}</span>
      <span className="text-ink font-semibold truncate">{v}</span>
    </div>
  );
}
