"use client";

import { useMemo, useState } from "react";
import { Receipt, Check, ArrowRight, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StageFrame, fmtUsd } from "./StageFrame";
import { usePolicyRun, type BillingPlan } from "@/lib/policy-run";
import { cn } from "@/lib/cn";

type Props = { onAdvance?: () => void };

const CADENCES: { id: BillingPlan["cadence"]; label: string }[] = [
  { id: "monthly", label: "Monthly" },
  { id: "quarterly", label: "Quarterly" },
  { id: "semiAnnual", label: "Semi-annual" },
  { id: "annual", label: "Annual" },
];

const MODES: { id: BillingPlan["mode"]; label: string; blurb: string }[] = [
  { id: "direct", label: "Direct bill", blurb: "Carrier bills the insured directly." },
  { id: "agency", label: "Agency bill", blurb: "Agent collects, then remits to the carrier." },
];

const METHODS: { id: BillingPlan["method"]; label: string }[] = [
  { id: "ACH",  label: "ACH" },
  { id: "Card", label: "Card" },
  { id: "Check", label: "Check" },
];

export function BillStage({ onAdvance }: Props) {
  const policy = usePolicyRun((s) => s.policies.find((p) => p.id === s.currentPolicyId));
  const setPlan = usePolicyRun((s) => s.setBillingPlan);
  const markPaid = usePolicyRun((s) => s.markInstallmentPaid);

  const u = policy?.underwrite;
  const issued = policy?.issued;
  const billing = policy?.billing;

  const annualAmount = u ? u.finalPremiumUsd * (issued?.termMonths === 12 ? 1 : 0.5) : 0;

  const stats = useMemo(() => {
    if (!billing) return { paid: 0, outstanding: 0, paidCount: 0, total: 0, onTimePct: 100 };
    const total = billing.installments.length;
    const paid = billing.installments.filter((i) => i.paidAt).reduce((s, i) => s + i.amountUsd, 0);
    const outstanding = billing.installments.filter((i) => !i.paidAt).reduce((s, i) => s + i.amountUsd, 0);
    const paidCount = billing.installments.filter((i) => i.paidAt).length;
    // simple on-time %: paid installments considered on-time (demo)
    const onTimePct = paidCount > 0 ? 100 : 0;
    return { paid, outstanding, paidCount, total, onTimePct };
  }, [billing]);

  if (!issued || !u) {
    return (
      <StageFrame order={4} title="Bill & Collect" icon={Receipt}>
        <Card className="p-6 text-center">
          <div className="text-ink font-semibold">No issued policy</div>
          <div className="text-sm text-ink-soft mt-1">Issue the policy in stage 3 first.</div>
        </Card>
      </StageFrame>
    );
  }

  return (
    <StageFrame order={4} title="Bill & Collect" icon={Receipt} subtitle="Invoice on the right schedule. Collect on time. Reconcile to the GL.">
      {!billing ? (
        <div className="grid md:grid-cols-2 gap-5">
          <PlanPicker setPlan={setPlan} annualAmount={annualAmount} />
          <Card className="p-5">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Billing base</div>
            <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
              <Line k="Premium" v={fmtUsd(u.finalPremiumUsd)} />
              <Line k="Term" v={`${issued.termMonths} months`} />
              <Line k="Billable amount" v={fmtUsd(annualAmount)} />
              <Line k="Effective" v={new Date(issued.effectiveDate).toDateString()} />
            </div>
          </Card>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid md:grid-cols-4 gap-3">
            <Stat k="Collected" v={fmtUsd(stats.paid)} accent />
            <Stat k="Outstanding" v={fmtUsd(stats.outstanding)} />
            <Stat k="Paid" v={`${stats.paidCount} / ${stats.total}`} />
            <Stat k="On-time %" v={`${stats.onTimePct}%`} />
          </div>

          <Card className="p-0 overflow-hidden">
            <div className="px-4 py-3 border-b border-brand-100 flex items-center justify-between">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">
                Installment schedule · {cadenceLabel(billing.cadence)} · {billing.method} · {billing.mode === "direct" ? "Direct bill" : "Agency bill"}
              </div>
            </div>
            <div className="divide-y divide-brand-100">
              {billing.installments.map((i, idx) => (
                <div key={i.id} className={cn(
                  "flex items-center gap-3 px-4 py-3 text-sm",
                  i.paidAt ? "bg-emerald-50/40" : "bg-white",
                )}>
                  <span className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0"
                    style={{ background: i.paidAt ? "#10B981" : "#EDE9FE", color: i.paidAt ? "#fff" : "#581585" }}>
                    {i.paidAt ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-ink font-semibold">{fmtUsd(i.amountUsd)}</div>
                    <div className="text-[11px] text-ink-mute">Due {new Date(i.dueDate).toDateString()}</div>
                  </div>
                  {i.paidAt ? (
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      Paid {new Date(i.paidAt).toLocaleDateString()}
                    </span>
                  ) : (
                    <Button variant="secondary" size="md" className="!h-9" onClick={() => markPaid(i.id)}>
                      <DollarSign className="w-4 h-4" /> Mark paid
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </Card>

          <div className="flex items-center justify-end">
            <Button onClick={onAdvance} disabled={stats.paidCount === 0}>
              Report a claim <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </StageFrame>
  );
}

function PlanPicker({ setPlan, annualAmount }: { setPlan: (m: BillingPlan["mode"], c: BillingPlan["cadence"], mm: BillingPlan["method"]) => void; annualAmount: number }) {
  const [mode, setMode]       = useState<BillingPlan["mode"]>("direct");
  const [cadence, setCadence] = useState<BillingPlan["cadence"]>("quarterly");
  const [method, setMethod]   = useState<BillingPlan["method"]>("ACH");

  const n = cadence === "monthly" ? 12 : cadence === "quarterly" ? 4 : cadence === "semiAnnual" ? 2 : 1;
  const each = Math.round((annualAmount / n) * 100) / 100;

  return (
    <Card className="p-5 space-y-4">
      <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Pick plan</div>

      <div className="grid grid-cols-2 gap-2">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={cn(
              "rounded-card border p-3 text-left transition",
              mode === m.id ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-200" : "border-ink-line hover:border-brand-300",
            )}
          >
            <div className="text-sm font-semibold text-ink">{m.label}</div>
            <div className="text-[11px] text-ink-mute mt-0.5">{m.blurb}</div>
          </button>
        ))}
      </div>

      <div>
        <div className="text-[11px] text-ink-mute mb-2">Cadence</div>
        <div className="flex flex-wrap gap-2">
          {CADENCES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCadence(c.id)}
              className={cn(
                "h-8 px-3 rounded-full text-[11px] font-semibold border transition",
                cadence === c.id ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="text-[11px] text-ink-mute mb-2">Method</div>
        <div className="flex flex-wrap gap-2">
          {METHODS.map((m) => (
            <button
              key={m.id}
              onClick={() => setMethod(m.id)}
              className={cn(
                "h-8 px-3 rounded-full text-[11px] font-semibold border transition",
                method === m.id ? "bg-brand-600 text-white border-brand-600" : "bg-white text-ink-soft border-ink-line hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-brand-50/60 border border-brand-100 p-3 text-[11px] text-brand-800">
        Each installment ≈ <b>{fmtUsd(each)}</b> · {n} total
      </div>

      <Button className="w-full" onClick={() => setPlan(mode, cadence, method)}>
        Generate schedule <ArrowRight className="w-4 h-4" />
      </Button>
    </Card>
  );
}

function cadenceLabel(c: BillingPlan["cadence"]) {
  return c === "semiAnnual" ? "Semi-annual" : c[0].toUpperCase() + c.slice(1);
}

function Line({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-ink-mute text-[11px]">{k}</div>
      <div className="text-ink font-semibold">{v}</div>
    </div>
  );
}

function Stat({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={cn("mt-1 text-xl font-bold tabular-nums", accent ? "text-brand-700" : "text-ink")}>{v}</div>
    </Card>
  );
}
