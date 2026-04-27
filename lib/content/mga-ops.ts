/**
 * MGA-side operational data — programs, fronting carrier relationships,
 * bordereaux. Programs are the unit of work for an MGA: each one is a
 * defined book of business with carrier paper, reinsurance, and UW rules.
 */

export type ProgramStatus = "DRAFT" | "PENDING_CARRIER" | "ACTIVE" | "PAUSED" | "WIND_DOWN";

export type Program = {
  id: string;
  name: string;
  lob: string;
  targetMarket: string;
  status: ProgramStatus;
  fronting: {
    carrierId: string;     // matches a directory company
    carrierName: string;
    cededPct: number;       // pct ceded to flow treaty (typical 75-90 for MGA)
    fee: number;            // fronting fee % of premium
    capacity: number;       // committed capacity in $M GWP
  };
  reinsurance: { name: string; share: number }[]; // panel
  uwGuidelines: string[];   // bullets
  declines: string[];
  states: string;           // "All 50" | "AZ, NM, TX..."
  livePremiumM: number;     // YTD premium
  policiesInForce: number;
  combinedRatio: number;
  launchedAt?: string;
  pausedReason?: string;
};

export const PROGRAMS: Program[] = [
  {
    id: "prg-blueline-cyber-smb",
    name: "Cyber for SMB Tech",
    lob: "Cyber",
    targetMarket: "$1M–$50M revenue tech / SaaS / professional services",
    status: "ACTIVE",
    fronting: {
      carrierId: "pinnacle-pc",
      carrierName: "Pinnacle P&C",
      cededPct: 90,
      fee: 6,
      capacity: 250,
    },
    reinsurance: [
      { name: "Ironwood Re",   share: 60 },
      { name: "Munich Re",     share: 25 },
      { name: "Swiss Re",      share: 15 },
    ],
    uwGuidelines: [
      "MFA enforced on email + admin accounts",
      "EDR deployed across endpoints",
      "Daily backups, 1 copy offline",
      "Incident response plan documented",
      "Limits up to $5M primary",
    ],
    declines: [
      "No MFA on email",
      "Healthcare without HIPAA program",
      "Adult / cannabis / crypto-only revenue",
    ],
    states: "All 50",
    livePremiumM: 41.6,
    policiesInForce: 1820,
    combinedRatio: 88,
    launchedAt: "2023-03-01",
  },
  {
    id: "prg-trailmark-trucking",
    name: "Trucking — Long-haul Telematics",
    lob: "Commercial Auto",
    targetMarket: "5–250 power-unit fleets running long-haul interstate",
    status: "ACTIVE",
    fronting: {
      carrierId: "pinnacle-pc",
      carrierName: "Pinnacle P&C",
      cededPct: 85,
      fee: 7,
      capacity: 180,
    },
    reinsurance: [
      { name: "Ironwood Re",   share: 50 },
      { name: "GenRe",         share: 30 },
      { name: "Hannover Re",   share: 20 },
    ],
    uwGuidelines: [
      "Telematics + dashcam mandatory (Samsara, Netradyne, KeepTruckin)",
      "Driver MVR pulled at quote + monthly",
      "FMCSA scores within tolerance (Behavior + Crash)",
      "Min 2 years in business for new ventures",
    ],
    declines: [
      "Hot-shot or new ventures <2 yrs",
      "Refrigerated without GPS tracking",
      "Hazmat without endorsement",
    ],
    states: "TN · AR · MS · AL · GA · TX · OK · MO · KY · IL · IN",
    livePremiumM: 28.9,
    policiesInForce: 412,
    combinedRatio: 102,
    launchedAt: "2022-07-15",
  },
  {
    id: "prg-fairhaven-pet-direct",
    name: "Pet Insurance — Direct",
    lob: "Pet Insurance",
    targetMarket: "Pet owners (D2C) — dogs + cats, all ages",
    status: "ACTIVE",
    fronting: {
      carrierId: "meridian-mutual",
      carrierName: "Meridian Mutual",
      cededPct: 80,
      fee: 5,
      capacity: 60,
    },
    reinsurance: [
      { name: "Munich Re",     share: 70 },
      { name: "Swiss Re",      share: 30 },
    ],
    uwGuidelines: [
      "All breeds + ages accepted",
      "30-day waiting period (illness)",
      "12-month wait on orthopedic",
      "Pre-existing conditions excluded",
    ],
    declines: [
      "Working / racing animals (commercial use)",
    ],
    states: "All 50",
    livePremiumM: 18.4,
    policiesInForce: 22100,
    combinedRatio: 91,
    launchedAt: "2023-09-01",
  },
  {
    id: "prg-blueline-cyber-mid",
    name: "Cyber Mid-market Pilot",
    lob: "Cyber",
    targetMarket: "$50M–$500M revenue mid-market companies",
    status: "PENDING_CARRIER",
    fronting: {
      carrierId: "summit-specialty",
      carrierName: "Summit Specialty",
      cededPct: 92,
      fee: 5,
      capacity: 120,
    },
    reinsurance: [
      { name: "Ironwood Re",   share: 50 },
      { name: "Swiss Re",      share: 30 },
      { name: "Hannover Re",   share: 20 },
    ],
    uwGuidelines: [
      "Limits up to $10M primary",
      "Higher hygiene bar (24/7 SOC, Zero Trust, tested IR)",
      "Industry restrictions: no critical infrastructure",
    ],
    declines: ["Manufacturing with OT / SCADA exposure", "Healthcare > 100k records"],
    states: "All 50",
    livePremiumM: 0,
    policiesInForce: 0,
    combinedRatio: 0,
  },
  {
    id: "prg-atrium-equine",
    name: "Equine Mortality — Performance",
    lob: "Equine",
    targetMarket: "Performance horses $25k–$5M value",
    status: "ACTIVE",
    fronting: {
      carrierId: "harbor-indemnity",
      carrierName: "Harbor Indemnity",
      cededPct: 75,
      fee: 8,
      capacity: 35,
    },
    reinsurance: [
      { name: "Lloyd's Syndicate 1234", share: 60 },
      { name: "Munich Re",              share: 40 },
    ],
    uwGuidelines: [
      "Vet exam < 6 months old required",
      "Mortality + Major Medical optional",
      "Loss of Use endorsement available with x-rays",
    ],
    declines: ["Wild / unbroken horses", "Horses > 18 yrs without dental + bloodwork"],
    states: "All 50",
    livePremiumM: 12.8,
    policiesInForce: 1840,
    combinedRatio: 89,
    launchedAt: "2021-04-01",
  },
  {
    id: "prg-trailmark-shorthaul",
    name: "Trucking — Short-haul Pilot",
    lob: "Commercial Auto",
    targetMarket: "Last-mile + intra-state delivery, 2–25 power units",
    status: "PAUSED",
    fronting: {
      carrierId: "pinnacle-pc",
      carrierName: "Pinnacle P&C",
      cededPct: 85,
      fee: 8,
      capacity: 40,
    },
    reinsurance: [
      { name: "Ironwood Re",   share: 100 },
    ],
    uwGuidelines: [
      "Routes <300 miles single shift",
      "Telematics + dashcam mandatory",
      "Drivers > 23 yrs old, 3 yrs licensed",
    ],
    declines: ["Cargo over $250k"],
    states: "TN · AR · GA · TX",
    livePremiumM: 3.4,
    policiesInForce: 58,
    combinedRatio: 118,
    launchedAt: "2024-02-01",
    pausedReason: "Loss ratio review — paused new business since Mar 2026.",
  },
];

/* ---------------- Bordereaux (cession reports) ---------------- */

export type BordereauxRow = {
  id: string;
  programId: string;
  month: string;        // "2026-03"
  policiesBound: number;
  premiumWritten: number;
  cededPremium: number;
  cedingCommission: number;
  claimsReported: number;
  cededLoss: number;
  status: "Draft" | "Submitted" | "Reconciled";
};

export const BORDEREAUX: BordereauxRow[] = [
  { id: "brd-001", programId: "prg-blueline-cyber-smb",   month: "2026-03", policiesBound: 142, premiumWritten: 3680000, cededPremium: 3312000, cedingCommission: 1059840, claimsReported: 4, cededLoss: 245000, status: "Reconciled" },
  { id: "brd-002", programId: "prg-blueline-cyber-smb",   month: "2026-04", policiesBound: 138, premiumWritten: 3520000, cededPremium: 3168000, cedingCommission: 1013760, claimsReported: 3, cededLoss: 91000,  status: "Submitted" },
  { id: "brd-003", programId: "prg-trailmark-trucking",   month: "2026-03", policiesBound: 32,  premiumWritten: 2410000, cededPremium: 2048500, cedingCommission: 553000,  claimsReported: 6, cededLoss: 1124000, status: "Reconciled" },
  { id: "brd-004", programId: "prg-trailmark-trucking",   month: "2026-04", policiesBound: 28,  premiumWritten: 2180000, cededPremium: 1853000, cedingCommission: 500000,  claimsReported: 5, cededLoss: 642000,  status: "Submitted" },
  { id: "brd-005", programId: "prg-fairhaven-pet-direct", month: "2026-03", policiesBound: 1804,premiumWritten: 1530000, cededPremium: 1224000, cedingCommission: 367200,  claimsReported: 412, cededLoss: 805000, status: "Reconciled" },
  { id: "brd-006", programId: "prg-fairhaven-pet-direct", month: "2026-04", policiesBound: 1722,premiumWritten: 1465000, cededPremium: 1172000, cedingCommission: 351600,  claimsReported: 388, cededLoss: 758000, status: "Draft" },
  { id: "brd-007", programId: "prg-atrium-equine",        month: "2026-03", policiesBound: 152, premiumWritten: 1102000, cededPremium: 826500,  cedingCommission: 248000,  claimsReported: 2, cededLoss: 184000,  status: "Reconciled" },
];

export function programById(id: string) {
  return PROGRAMS.find((p) => p.id === id);
}

export function bordereauxForProgram(id: string) {
  return BORDEREAUX.filter((b) => b.programId === id).sort((a, b) => b.month.localeCompare(a.month));
}

/* ---------------- Fronting carrier due-diligence checklist ---------------- */

export type DueDiligenceItem = {
  id: string;
  category: "Financial" | "Regulatory" | "Operational" | "Reinsurance" | "Legal";
  item: string;
  detail: string;
  status: "OPEN" | "IN_PROGRESS" | "COMPLETE";
  dueAt?: string;
  owner: string;
};

export const DUE_DILIGENCE: DueDiligenceItem[] = [
  { id: "dd-1",  category: "Financial",   item: "AM Best rating ≥ A−",                detail: "Confirm A− or better with stable / positive outlook",                  status: "COMPLETE",   owner: "Strategy" },
  { id: "dd-2",  category: "Financial",   item: "RBC ratio > 300%",                   detail: "Pull most recent statutory; confirm RBC well above ACL",               status: "COMPLETE",   owner: "Strategy" },
  { id: "dd-3",  category: "Financial",   item: "Schedule P loss development",        detail: "Last 5 years stable, no material adverse development",                  status: "COMPLETE",   owner: "Actuarial" },
  { id: "dd-4",  category: "Regulatory",  item: "Admitted in target states",          detail: "Confirm active licences for AZ, NM, TX, OK, AR, LA, TN, MS, AL, GA",   status: "COMPLETE",   owner: "Compliance", dueAt: "2026-04-30" },
  { id: "dd-5",  category: "Regulatory",  item: "Form filings on file",               detail: "ISO base + program-specific endorsements approved by state DOIs",       status: "IN_PROGRESS",owner: "Compliance", dueAt: "2026-05-15" },
  { id: "dd-6",  category: "Regulatory",  item: "Producer licensing reciprocity",     detail: "Confirm carrier accepts MGA producer licences across program states",  status: "IN_PROGRESS",owner: "Compliance" },
  { id: "dd-7",  category: "Operational", item: "Quote API integration",              detail: "POST /quote, POST /bind, GET /policy — production endpoint + sandbox",  status: "COMPLETE",   owner: "Engineering" },
  { id: "dd-8",  category: "Operational", item: "Bordereaux delivery cadence",        detail: "Monthly bordereaux on 5th business day; format = Lloyd's market std",  status: "COMPLETE",   owner: "Operations" },
  { id: "dd-9",  category: "Operational", item: "Claims handling delegation",         detail: "TPA agreement + carrier audit rights every 6 months",                   status: "IN_PROGRESS",owner: "Claims",     dueAt: "2026-05-22" },
  { id: "dd-10", category: "Reinsurance", item: "Treaty wording reviewed",            detail: "Quota share + XoL towers signed by all panel members",                  status: "OPEN",       owner: "Reinsurance",dueAt: "2026-06-01" },
  { id: "dd-11", category: "Reinsurance", item: "Capacity match — fronting + reins",  detail: "Treaty capacity ≥ committed program capacity",                          status: "COMPLETE",   owner: "Reinsurance" },
  { id: "dd-12", category: "Legal",       item: "Program agreement signed",           detail: "MGA agreement, DPA, audit rights, termination clauses",                 status: "OPEN",       owner: "Legal",      dueAt: "2026-06-15" },
  { id: "dd-13", category: "Legal",       item: "OFAC + sanctions screening",         detail: "Carrier + reinsurer entities + beneficial owners cleared",              status: "COMPLETE",   owner: "Compliance" },
];
