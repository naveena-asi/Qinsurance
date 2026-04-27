"use client";

import { useEffect } from "react";
import { Layers, ArrowRight, FileCheck2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StageFrame, fmtUsd } from "./StageFrame";
import { usePolicyRun } from "@/lib/policy-run";

type Props = { onAdvance?: () => void };

export function ReinsuranceStage({ onAdvance }: Props) {
  const policy = usePolicyRun((s) => s.policies.find((p) => p.id === s.currentPolicyId));
  const compute = usePolicyRun((s) => s.computeCession);

  const u = policy?.underwrite;
  const payment = policy?.payment;
  const cession = policy?.cession;

  // Auto-compute on mount if we haven't yet
  useEffect(() => {
    if (u && !cession) compute();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [u?.finalPremiumUsd, u?.cededPct, payment?.amountUsd, payment?.laeUsd]);

  if (!u) {
    return (
      <StageFrame order={8} title="Reinsurance — cession" icon={Layers}>
        <Card className="p-6 text-center">
          <div className="text-ink font-semibold">Policy not bound</div>
          <div className="text-sm text-ink-soft mt-1">Bind a policy first.</div>
        </Card>
      </StageFrame>
    );
  }

  const prem = u.finalPremiumUsd;
  const paid = (payment?.amountUsd ?? 0) + (payment?.laeUsd ?? 0);
  const cede = u.cededPct / 100;
  const cedePrem = Math.round(prem * cede);
  const cedeLoss = Math.round(paid * cede);
  const netPrem = prem - cedePrem;
  const netLoss = Math.max(0, paid - cedeLoss);

  return (
    <StageFrame order={8} title="Reinsurance — cession" icon={Layers} subtitle="This policy's share of the flow treaty. Premium out, loss out, net retained.">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-4">
          <Card className="p-5">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Treaty</div>
            <div className="mt-1 text-lg font-bold text-ink">{cession?.treatyId ?? "Treaty-2026-CP-FLOW"}</div>
            <div className="text-[11px] text-ink-mute">Quota-share · pro-rata</div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <KV k="Gross premium" v={fmtUsd(prem)} />
              <KV k="Gross loss (paid)" v={fmtUsd(paid)} />
              <KV k="Ceded share" v={`${u.cededPct}%`} />
              <KV k="Effective" v={"In force"} />
            </div>
          </Card>

          <Link href={`/reinsurance?tab=simulator`}>
            <Card interactive className="p-4 flex items-center gap-3">
              <span
                className="w-10 h-10 rounded-tile text-white flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
              >
                <FileCheck2 className="w-4 h-4" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-ink">Open portfolio-level simulator</div>
                <div className="text-[11px] text-ink-soft">Play with ceded % across the whole book, not just this policy.</div>
              </div>
              <ArrowRight className="w-4 h-4 text-ink-mute" />
            </Card>
          </Link>
        </div>

        <div className="space-y-3">
          <Bar title="Premium flow"  gross={prem} ceded={cedePrem} net={netPrem} tone="premium" />
          <Bar title="Loss flow"     gross={paid} ceded={cedeLoss} net={netLoss} tone="loss" />

          <Card className="p-4">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Cession posted</div>
            <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
              <KV k="Ceded premium" v={fmtUsd(cedePrem)} brand />
              <KV k="Ceded loss" v={fmtUsd(cedeLoss)} brand />
              <KV k="Net retained premium" v={fmtUsd(netPrem)} />
              <KV k="Net retained loss" v={fmtUsd(netLoss)} />
            </div>
          </Card>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-brand-50/60 border border-brand-100 p-4 text-sm text-brand-900">
        <b>Full circle.</b> The submission from stage 1 entered at the top of the chain. You priced it in UW,
        issued it, billed it, paid a claim on it, re-priced it for renewal, and now you've shed {u.cededPct}%
        of the premium and paid loss to your flow treaty — <b>net retained loss {fmtUsd(netLoss)}</b>.
      </div>

      <div className="mt-5 flex items-center justify-end gap-2">
        <Link href="/flow/run"><Button variant="secondary">Start another policy</Button></Link>
      </div>
    </StageFrame>
  );
}

function KV({ k, v, brand }: { k: string; v: string; brand?: boolean }) {
  return (
    <div>
      <div className="text-ink-mute text-[11px]">{k}</div>
      <div className={brand ? "text-brand-700 font-bold" : "text-ink font-semibold"}>{v}</div>
    </div>
  );
}

function Bar({ title, gross, ceded, net, tone }: { title: string; gross: number; ceded: number; net: number; tone: "premium" | "loss" }) {
  const total = Math.max(1e-9, gross);
  const pctCeded = Math.min(100, (ceded / total) * 100);
  const grad = tone === "premium"
    ? "linear-gradient(90deg,#6a1b9a,#9c4dcc)"
    : "linear-gradient(90deg,#9c4dcc,#F472B6)";
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-ink">{title}</div>
        <div className="text-xs text-ink-mute">Gross: <b className="text-ink">{fmtUsd(gross)}</b></div>
      </div>
      <div className="mt-2 h-8 rounded-full overflow-hidden bg-ink-line/40 flex">
        <div style={{ width: `${pctCeded}%`, background: grad }} className="h-full flex items-center justify-center text-white text-[11px] font-semibold">
          {pctCeded > 15 ? `Ceded ${Math.round(pctCeded)}%` : ""}
        </div>
        <div style={{ width: `${100 - pctCeded}%` }} className="h-full flex items-center justify-center text-ink text-[11px] font-semibold bg-white">
          {100 - pctCeded > 15 ? `Net ${Math.round(100 - pctCeded)}%` : ""}
        </div>
      </div>
      <div className="mt-2 grid grid-cols-2 text-xs">
        <div className="text-ink-mute">Ceded: <b className="text-ink">{fmtUsd(ceded)}</b></div>
        <div className="text-ink-mute text-right">Net: <b className="text-ink">{fmtUsd(net)}</b></div>
      </div>
    </Card>
  );
}
