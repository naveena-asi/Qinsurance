/**
 * Cession math for the interactive simulator. All quota-share based
 * (pro-rata) — the single most common structure and the only one
 * whose arithmetic is simple enough to reason about visually. The model
 * is illustrative, not regulatory — we flag it as such in the UI.
 *
 * All monetary values in millions of USD.
 */

export type CessionInputs = {
  gpwMillions: number;            // gross premium written
  lossRatioPct: number;           // gross loss ratio (0–150)
  expenseRatioPct: number;        // gross expense ratio (0–60)
  cedePct: number;                // 0–100
  cedingCommissionPct: number;    // 0–45
  startingSurplusMillions: number;
  startingRbcPct: number;         // e.g. 400
};

export type CessionResults = {
  // Gross
  gpw: number;
  grossLoss: number;
  grossExpense: number;
  grossCombinedRatio: number;

  // Ceded
  cededPremium: number;
  cedingCommission: number;
  cededLoss: number;

  // Net retained
  netPremium: number;       // GPW − ceded premium
  netLoss: number;          // gross loss − ceded loss
  netExpense: number;       // expenses − ceding commission (benefit to cedent)
  netCombinedRatio: number;

  // Balance sheet (illustrative)
  surplusReliefMillions: number;
  newSurplusMillions: number;
  newRbcPct: number;
  combinedRatioShiftPts: number; // gross − net, positive = improvement for cedent
};

export function computeCession(i: CessionInputs): CessionResults {
  const gpw = Math.max(0, i.gpwMillions);
  const cede = Math.max(0, Math.min(100, i.cedePct)) / 100;
  const cc = Math.max(0, Math.min(50, i.cedingCommissionPct)) / 100;
  const lr = Math.max(0, i.lossRatioPct) / 100;
  const er = Math.max(0, i.expenseRatioPct) / 100;

  // Gross
  const grossLoss = gpw * lr;
  const grossExpense = gpw * er;
  const grossCombinedRatio = (grossLoss + grossExpense) / Math.max(1e-9, gpw);

  // Ceded (pro-rata / quota share)
  const cededPremium = gpw * cede;
  const cedingCommission = cededPremium * cc;
  const cededLoss = grossLoss * cede;

  // Net
  const netPremium = gpw - cededPremium;
  const netLoss = grossLoss - cededLoss;
  const netExpense = Math.max(0, grossExpense - cedingCommission);
  const netCombinedRatio =
    netPremium <= 0 ? grossCombinedRatio : (netLoss + netExpense) / netPremium;

  // Balance sheet — illustrative
  // Surplus relief ≈ half-year unearned-premium reserve cession:
  //   ~50% of ceded premium, net of ~25% unearned ceding commission.
  const surplusReliefMillions = cededPremium * 0.5 * (1 - cc * 0.5);
  const newSurplusMillions = i.startingSurplusMillions + surplusReliefMillions;
  // Rough RBC proxy: new_rbc = old_rbc × (newSurplus / oldSurplus)^0.5
  // (scales with sqrt of capital change; not a real NAIC calc).
  const ratio =
    i.startingSurplusMillions <= 0
      ? 1
      : Math.sqrt(newSurplusMillions / i.startingSurplusMillions);
  const newRbcPct = i.startingRbcPct * ratio;

  return {
    gpw,
    grossLoss,
    grossExpense,
    grossCombinedRatio,
    cededPremium,
    cedingCommission,
    cededLoss,
    netPremium,
    netLoss,
    netExpense,
    netCombinedRatio,
    surplusReliefMillions,
    newSurplusMillions,
    newRbcPct,
    combinedRatioShiftPts: (grossCombinedRatio - netCombinedRatio) * 100,
  };
}

export function fmtMoneyM(v: number): string {
  if (!Number.isFinite(v)) return "—";
  const abs = Math.abs(v);
  if (abs >= 1000) return `$${(v / 1000).toFixed(2)}B`;
  if (abs >= 100)  return `$${v.toFixed(0)}M`;
  return `$${v.toFixed(1)}M`;
}

export function fmtPct(v: number, digits = 1): string {
  if (!Number.isFinite(v)) return "—";
  return `${v.toFixed(digits)}%`;
}
