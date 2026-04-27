/**
 * Daily-desk operating data — Underwriter desk + Adjuster desk + Reinsurer ops.
 */

/* ---------------- Underwriter desk ---------------- */

export type UWQueueItem = {
  id: string;
  insured: string;
  broker: string;
  lob: string;
  state: string;
  premium: number;
  riskScore: number;
  age: string;        // "2h ago"
  reason: "Auto-refer" | "Bind authority" | "CAT zone exception" | "Class code review" | "Above retention" | "Treaty review";
  priority: "high" | "med" | "low";
};

export const UW_QUEUE: UWQueueItem[] = [
  { id: "Q-9101", insured: "Veridian Robotics",       broker: "Stonecourt Risk Advisory",  lob: "Cyber",               state: "CA", premium: 28500,  riskScore: 78, age: "12m ago", reason: "Bind authority",        priority: "high" },
  { id: "Q-9102", insured: "Crescent Logistics",      broker: "Axis Commercial Brokerage", lob: "Commercial Auto",     state: "TN", premium: 412000, riskScore: 64, age: "47m ago", reason: "Above retention",       priority: "high" },
  { id: "Q-9103", insured: "Apex Crane Rentals",      broker: "AmWest Wholesale",          lob: "Excess Liability",    state: "GA", premium: 185000, riskScore: 71, age: "1h ago",  reason: "Class code review",     priority: "med"  },
  { id: "Q-9104", insured: "Cypress Bayou Casino",    broker: "Stonecourt Risk Advisory",  lob: "Property",            state: "LA", premium: 1240000,riskScore: 58, age: "2h ago",  reason: "CAT zone exception",    priority: "high" },
  { id: "Q-9105", insured: "Magnolia Pharma Dist.",   broker: "Axis Commercial Brokerage", lob: "Cyber",               state: "GA", premium: 96000,  riskScore: 81, age: "3h ago",  reason: "Auto-refer",            priority: "med"  },
  { id: "Q-9106", insured: "Frontier Mining Services",broker: "AmWest Wholesale",          lob: "Energy",              state: "WY", premium: 420000, riskScore: 56, age: "4h ago",  reason: "Treaty review",         priority: "high" },
  { id: "Q-9107", insured: "Aspen Mountain Lodge",    broker: "Harbor Broker Network",     lob: "Property",            state: "CO", premium: 95000,  riskScore: 84, age: "5h ago",  reason: "Bind authority",        priority: "low"  },
  { id: "Q-9108", insured: "Skyline Coffee Co.",      broker: "Axis Commercial Brokerage", lob: "BOP",                 state: "IL", premium: 84000,  riskScore: 86, age: "5h ago",  reason: "Auto-refer",            priority: "low"  },
];

/* ---------------- Adjuster desk ---------------- */

export type ClaimQueueItem = {
  id: string;
  policyNumber: string;
  insured: string;
  lob: string;
  lossType: string;
  state: string;
  reserve: number;
  age: number;            // days open
  severity: "Light" | "Moderate" | "Heavy";
  fraudScore: number;
  status: "FNOL Triage" | "Coverage Review" | "Investigation" | "Negotiation" | "Awaiting Auth" | "Subrogation";
  priority: "high" | "med" | "low";
};

export const CLAIM_QUEUE: ClaimQueueItem[] = [
  { id: "CL-2026-44817", policyNumber: "PC-2026-0482", insured: "Marlow & Finch Bookshop", lob: "Commercial Property", lossType: "Hail",      state: "TX", reserve: 26500, age: 14, severity: "Moderate", fraudScore: 0.04, status: "Negotiation",      priority: "high" },
  { id: "CL-2026-44892", policyNumber: "PC-2025-1102", insured: "Acme Coffee Roasters",    lob: "BOP",                 lossType: "Water",     state: "WA", reserve: 12500, age: 6,  severity: "Light",    fraudScore: 0.03, status: "Investigation",    priority: "med"  },
  { id: "CL-2026-44910", policyNumber: "PC-2025-3622", insured: "Veridian Robotics",       lob: "Cyber",               lossType: "Cyber",     state: "CA", reserve: 78000, age: 11, severity: "Heavy",    fraudScore: 0.18, status: "Coverage Review",  priority: "high" },
  { id: "CL-2026-45001", policyNumber: "PC-2025-2099", insured: "Tundra Logistics",        lob: "Commercial Auto",     lossType: "Collision", state: "ND", reserve: 18400, age: 2,  severity: "Moderate", fraudScore: 0.08, status: "FNOL Triage",      priority: "med"  },
  { id: "CL-2026-45047", policyNumber: "PC-2025-1488", insured: "Southwest Steel Fab",     lob: "Workers' Comp",       lossType: "Liability", state: "NM", reserve: 152000,age: 28, severity: "Heavy",    fraudScore: 0.12, status: "Negotiation",      priority: "high" },
  { id: "CL-2026-45102", policyNumber: "PC-2025-2755", insured: "Ironwood Builders",       lob: "Builders' Risk",      lossType: "Theft",     state: "AZ", reserve: 22000, age: 4,  severity: "Moderate", fraudScore: 0.42, status: "Investigation",    priority: "high" },
  { id: "CL-2026-45178", policyNumber: "PC-2025-3340", insured: "Saguaro Solar Co.",       lob: "General Liability",   lossType: "Liability", state: "AZ", reserve: 8800,  age: 1,  severity: "Light",    fraudScore: 0.05, status: "FNOL Triage",      priority: "low"  },
  { id: "CL-2026-45203", policyNumber: "PC-2025-3014", insured: "Mesa Greenhouse",         lob: "Farm Owners",         lossType: "Hail",      state: "NM", reserve: 14200, age: 3,  severity: "Moderate", fraudScore: 0.06, status: "Awaiting Auth",    priority: "med"  },
  { id: "CL-2026-45211", policyNumber: "PC-2025-3219", insured: "Frontier Storage",        lob: "Commercial Property", lossType: "Fire",      state: "TX", reserve: 184000,age: 18, severity: "Heavy",    fraudScore: 0.22, status: "Subrogation",      priority: "high" },
];

export const ADJUSTERS = [
  { id: "P. Raman",       caseload: 14, capacity: 18, specialty: "Property" },
  { id: "M. Lin",         caseload: 11, capacity: 16, specialty: "Casualty" },
  { id: "J. Okafor",      caseload: 9,  capacity: 14, specialty: "Auto" },
  { id: "L. Morales",     caseload: 6,  capacity: 12, specialty: "Cyber" },
  { id: "Snapsheet",      caseload: 28, capacity: 60, specialty: "Virtual / Auto PD" },
];

/* ---------------- Reinsurer ops ---------------- */

export type Treaty = {
  id: string;
  cedent: string;
  type: "Quota Share" | "XoL" | "Surplus" | "Stop Loss";
  lob: string;
  inception: string;
  termMonths: 12;
  cededShare?: number;
  attachment?: number;
  limit?: number;
  cedingComm?: number;
  premiumExpected: number;     // for the year
  premiumYTD: number;
  lossYTD: number;
  status: "Active" | "Renewal" | "Run-off";
};

export const TREATIES: Treaty[] = [
  { id: "TR-2026-CP-FLOW",      cedent: "Pinnacle P&C",      type: "Quota Share", lob: "Commercial Property",   inception: "2026-01-01", termMonths: 12, cededShare: 45,                                       cedingComm: 28, premiumExpected: 70_000_000, premiumYTD: 21_400_000, lossYTD: 12_800_000, status: "Active" },
  { id: "TR-2026-CYB-QS",       cedent: "Pinnacle P&C",      type: "Quota Share", lob: "Cyber (BlueLine MGA)",  inception: "2026-01-01", termMonths: 12, cededShare: 60,                                       cedingComm: 32, premiumExpected: 25_000_000, premiumYTD:  8_900_000, lossYTD:  3_200_000, status: "Active" },
  { id: "TR-2026-AUTO-XOL",     cedent: "Pinnacle P&C",      type: "XoL",         lob: "Commercial Auto",       inception: "2026-01-01", termMonths: 12, attachment: 1_000_000, limit: 9_000_000,             premiumExpected:  4_200_000, premiumYTD:  1_280_000, lossYTD:    480_000, status: "Active" },
  { id: "TR-2026-CAT-XOL-L1",   cedent: "Cascade Insurance", type: "XoL",         lob: "CAT Property",          inception: "2026-04-01", termMonths: 12, attachment: 20_000_000, limit: 30_000_000,           premiumExpected:  6_400_000, premiumYTD:    420_000, lossYTD:          0, status: "Active" },
  { id: "TR-2026-CAT-XOL-L2",   cedent: "Cascade Insurance", type: "XoL",         lob: "CAT Property",          inception: "2026-04-01", termMonths: 12, attachment: 50_000_000, limit: 50_000_000,           premiumExpected:  3_800_000, premiumYTD:    250_000, lossYTD:          0, status: "Active" },
  { id: "TR-2025-WC-SS",        cedent: "Meridian Mutual",   type: "Surplus",     lob: "Workers' Comp",         inception: "2025-07-01", termMonths: 12, cededShare: 30,                                       cedingComm: 25, premiumExpected: 18_000_000, premiumYTD: 14_200_000, lossYTD:  8_400_000, status: "Renewal" },
  { id: "TR-2024-PET-QS",       cedent: "Meridian Mutual",   type: "Quota Share", lob: "Pet Insurance (Fairhaven)", inception: "2024-09-01", termMonths: 12, cededShare: 70,                                  cedingComm: 30, premiumExpected: 12_000_000, premiumYTD: 11_200_000, lossYTD: 10_100_000, status: "Run-off" },
];

export type Recovery = {
  id: string;
  treatyId: string;
  cedent: string;
  claimNumber: string;
  cedentLossPaid: number;
  recoveryDue: number;
  invoicedAt: string;
  status: "Pending" | "Paid" | "Disputed";
};

export const RECOVERIES: Recovery[] = [
  { id: "RC-2026-1041", treatyId: "TR-2026-CP-FLOW",     cedent: "Pinnacle P&C",      claimNumber: "CL-2026-44817", cedentLossPaid: 22840,   recoveryDue: 10278, invoicedAt: "2026-07-25", status: "Paid" },
  { id: "RC-2026-1102", treatyId: "TR-2026-CYB-QS",      cedent: "Pinnacle P&C",      claimNumber: "CL-2026-44910", cedentLossPaid: 78000,   recoveryDue: 46800, invoicedAt: "2026-04-10", status: "Pending" },
  { id: "RC-2026-1140", treatyId: "TR-2026-AUTO-XOL",    cedent: "Pinnacle P&C",      claimNumber: "CL-2025-89441", cedentLossPaid: 1_640_000, recoveryDue: 640000, invoicedAt: "2026-03-12", status: "Paid" },
  { id: "RC-2026-1188", treatyId: "TR-2025-WC-SS",       cedent: "Meridian Mutual",   claimNumber: "CL-2025-77104", cedentLossPaid: 220000,  recoveryDue: 66000, invoicedAt: "2026-04-02", status: "Disputed" },
  { id: "RC-2026-1208", treatyId: "TR-2026-CYB-QS",      cedent: "Pinnacle P&C",      claimNumber: "CL-2026-45055", cedentLossPaid: 35000,   recoveryDue: 21000, invoicedAt: "2026-04-22", status: "Pending" },
];

export type Retro = {
  id: string;
  fromTreaty: string;
  retroPartner: string;
  layer: string;
  cededShare: number;
  expectedPremium: number;
};

export const RETROS: Retro[] = [
  { id: "RTR-2026-A", fromTreaty: "TR-2026-CP-FLOW",   retroPartner: "Hannover Re",    layer: "30% of Ironwood share",       cededShare: 30, expectedPremium:  9_500_000 },
  { id: "RTR-2026-B", fromTreaty: "TR-2026-CYB-QS",    retroPartner: "Swiss Re",       layer: "Top layer cyber CAT",         cededShare: 25, expectedPremium:  3_200_000 },
  { id: "RTR-2026-C", fromTreaty: "TR-2026-CAT-XOL-L2",retroPartner: "Lloyd's syndicate", layer: "Pro-rata of layer 2",      cededShare: 35, expectedPremium:  1_330_000 },
];
