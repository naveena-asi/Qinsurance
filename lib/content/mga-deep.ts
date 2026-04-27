/**
 * Deeper MGA-side data: treaty renewal calendar, capacity utilization,
 * TPA performance, per-program P&L.
 */

import { PROGRAMS, BORDEREAUX } from "./mga-ops";

/* ---------------- Treaty renewal calendar ---------------- */

export type TreatyRenewal = {
  id: string;
  programId: string;
  reinsurer: string;       // primary reinsurer on the panel
  renewalDate: string;     // ISO
  cededShare: number;
  expectedPremium: number;
  status: "Approaching" | "In Negotiation" | "Quoted" | "Bound" | "Lapsed";
  brokerName?: string;
  notes?: string;
};

export const TREATY_RENEWALS: TreatyRenewal[] = [
  { id: "tr-001", programId: "prg-blueline-cyber-smb",   reinsurer: "Ironwood Re",   renewalDate: "2026-12-31", cededShare: 60, expectedPremium: 25_000_000, status: "Approaching",    brokerName: "Guy Carpenter", notes: "Primary 60% — likely renewal at flat terms; loss ratio 88." },
  { id: "tr-002", programId: "prg-blueline-cyber-smb",   reinsurer: "Munich Re",     renewalDate: "2026-12-31", cededShare: 25, expectedPremium: 25_000_000, status: "In Negotiation", brokerName: "Guy Carpenter", notes: "Wants quota share on growth; pushing for ceding-comm reduction." },
  { id: "tr-003", programId: "prg-trailmark-trucking",   reinsurer: "Ironwood Re",   renewalDate: "2026-09-30", cededShare: 50, expectedPremium: 18_000_000, status: "In Negotiation", brokerName: "Aon Re",        notes: "Loss ratio elevated (102%) — non-renewal possible." },
  { id: "tr-004", programId: "prg-fairhaven-pet-direct", reinsurer: "Munich Re",     renewalDate: "2026-08-31", cededShare: 70, expectedPremium: 12_000_000, status: "Quoted",         brokerName: "Aon Re",        notes: "Quoted +3% rate-on-line; awaiting acceptance." },
  { id: "tr-005", programId: "prg-blueline-cyber-mid",   reinsurer: "Ironwood Re",   renewalDate: "2027-03-31", cededShare: 50, expectedPremium: 12_000_000, status: "Bound",          brokerName: "Guy Carpenter", notes: "New mid-market program treaty bound effective 4/1/26." },
  { id: "tr-006", programId: "prg-atrium-equine",        reinsurer: "Lloyd's syndicate 1234", renewalDate: "2026-06-30", cededShare: 60, expectedPremium:  6_500_000, status: "Approaching", brokerName: "Howden",        notes: "Lloyd's typical renewal cycle." },
  { id: "tr-007", programId: "prg-trailmark-shorthaul",  reinsurer: "Ironwood Re",   renewalDate: "2026-02-28", cededShare: 100, expectedPremium:  3_500_000, status: "Lapsed",         notes: "Treaty lapsed — program paused for re-design." },
];

/* ---------------- Capacity utilization ---------------- */

export type CapacityRow = {
  programId: string;
  capacityM: number;        // committed by carrier
  ytdGwpM: number;
  forecastFullYearM: number;
  pace: number;             // 0..1+ vs annualized run-rate
  monthsElapsed: number;
};

export const CAPACITY: CapacityRow[] = PROGRAMS.map((p) => {
  const months = p.status === "ACTIVE" ? 4 : 0;  // assume mid-April
  const annualized = months > 0 ? (p.livePremiumM / months) * 12 : 0;
  const pace = p.fronting.capacity > 0 ? annualized / p.fronting.capacity : 0;
  return {
    programId: p.id,
    capacityM: p.fronting.capacity,
    ytdGwpM: p.livePremiumM,
    forecastFullYearM: annualized,
    pace,
    monthsElapsed: months,
  };
});

/* ---------------- TPA performance ---------------- */

export type TPAMetric = {
  tpaName: string;
  programs: string[];           // program ids
  openClaims: number;
  closedYTD: number;
  avgCycleTimeDays: number;
  reopenedRate: number;         // %
  litigationRate: number;       // %
  claimSatisfaction: number;    // /5
  avgFraudHits: number;
  rating: "Outperforming" | "On track" | "Underperforming";
};

export const TPA_METRICS: TPAMetric[] = [
  {
    tpaName: "Sedgwick (Cyber)",
    programs: ["prg-blueline-cyber-smb"],
    openClaims: 38,
    closedYTD: 142,
    avgCycleTimeDays: 18,
    reopenedRate: 3.1,
    litigationRate: 6.4,
    claimSatisfaction: 4.4,
    avgFraudHits: 3,
    rating: "Outperforming",
  },
  {
    tpaName: "Crawford (Trucking)",
    programs: ["prg-trailmark-trucking", "prg-trailmark-shorthaul"],
    openClaims: 92,
    closedYTD: 411,
    avgCycleTimeDays: 28,
    reopenedRate: 6.4,
    litigationRate: 14.2,
    claimSatisfaction: 3.6,
    avgFraudHits: 11,
    rating: "Underperforming",
  },
  {
    tpaName: "Snapsheet (Pet)",
    programs: ["prg-fairhaven-pet-direct"],
    openClaims: 286,
    closedYTD: 1844,
    avgCycleTimeDays: 6,
    reopenedRate: 1.8,
    litigationRate: 0.4,
    claimSatisfaction: 4.7,
    avgFraudHits: 1,
    rating: "Outperforming",
  },
  {
    tpaName: "Charles Taylor (Equine)",
    programs: ["prg-atrium-equine"],
    openClaims: 12,
    closedYTD: 78,
    avgCycleTimeDays: 22,
    reopenedRate: 4.2,
    litigationRate: 8.1,
    claimSatisfaction: 4.0,
    avgFraudHits: 2,
    rating: "On track",
  },
];

/* ---------------- Per-program P&L ---------------- */

export type ProgramPnL = {
  programId: string;
  // Topline
  gpwM: number;            // gross written premium YTD
  cededPremiumM: number;   // ceded to flow treaty
  netPremiumM: number;     // GPW - ceded
  // MGA economics
  mgaCommissionPct: number; // commission MGA earns on GPW (vs. carrier)
  mgaCommissionM: number;
  ceedingCommissionM: number; // ceding comm received from reinsurers
  // Losses
  paidLossM: number;
  reservesM: number;
  lossRatio: number;
  // Expenses
  acquisitionCostM: number;
  uwExpenseM: number;
  techPlatformM: number;
  // Bottom line
  netIncomeM: number;
  margin: number;
};

export const PNL_BY_PROGRAM: ProgramPnL[] = PROGRAMS.map((p) => {
  const gpwM = p.livePremiumM;
  const cededM = gpwM * p.fronting.cededPct / 100;
  const netM = gpwM - cededM;
  const mgaCommPct = 18; // typical MGA rake
  const mgaCommM = gpwM * mgaCommPct / 100;
  const ceedingComm = cededM * 0.30;
  const lossRatio = (p.combinedRatio || 95) > 0
    ? Math.max(0.3, Math.min(1.0, ((p.combinedRatio || 95) / 100) * 0.7))
    : 0.6;
  const paidM = gpwM * lossRatio * 0.6;
  const reservesM = gpwM * lossRatio * 0.4;
  const acqM = gpwM * 0.02;
  const uwM = gpwM * 0.015;
  const techM = gpwM * 0.005;
  const netIncome = mgaCommM + ceedingComm - acqM - uwM - techM;
  const margin = gpwM > 0 ? netIncome / gpwM : 0;
  return {
    programId: p.id,
    gpwM, cededPremiumM: cededM, netPremiumM: netM,
    mgaCommissionPct: mgaCommPct, mgaCommissionM: mgaCommM, ceedingCommissionM: ceedingComm,
    paidLossM: paidM, reservesM, lossRatio,
    acquisitionCostM: acqM, uwExpenseM: uwM, techPlatformM: techM,
    netIncomeM: netIncome, margin,
  };
});

export function pnlForProgram(id: string) {
  return PNL_BY_PROGRAM.find((p) => p.programId === id);
}
