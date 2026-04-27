/**
 * Captive insurer / risk-mgmt + Agency management seed data.
 */

/* ---------------- Captive insurer ---------------- */

export type CaptiveProgram = {
  id: string;
  parentCompany: string;
  domicile: string;          // VT / Bermuda / Cayman / etc.
  founded: number;
  type: "Single-parent" | "Group" | "Cell" | "Risk Retention Group";
  linesCovered: string[];
  surplusM: number;
  premiumWrittenM: number;
  ceded: number;             // % to commercial reinsurance
  retentionPerLossM: number;
  aggregateLimitM: number;
  rbcRatio: number;          // %
  status: "Active" | "Run-off";
};

export const CAPTIVE_PROGRAM: CaptiveProgram = {
  id: "cap-001",
  parentCompany: "Pinnacle Industries (parent of Pinnacle P&C)",
  domicile: "Vermont, USA",
  founded: 2014,
  type: "Single-parent",
  linesCovered: ["General Liability (excess)", "Commercial Auto (excess)", "Property (deductible reimbursement)", "Workers' Comp (large deductible)", "Cyber"],
  surplusM: 48,
  premiumWrittenM: 22,
  ceded: 35,
  retentionPerLossM: 1.5,
  aggregateLimitM: 12,
  rbcRatio: 480,
  status: "Active",
};

export type CaptiveLayer = {
  layer: string;
  attachM: number;
  limitM: number;
  retainedByCaptive: number;  // %
  insuredCarrier?: string;     // re-insurance partner
  premiumPaidM: number;
};

export const CAPTIVE_TOWER: CaptiveLayer[] = [
  { layer: "Working — primary",   attachM: 0,  limitM: 1.5, retainedByCaptive: 100,                                premiumPaidM: 14.4 },
  { layer: "Buffer",              attachM: 1.5, limitM: 8.5, retainedByCaptive: 65, insuredCarrier: "Ironwood Re",  premiumPaidM:  4.1 },
  { layer: "Excess — Layer 1",    attachM: 10,  limitM: 15, retainedByCaptive: 0,  insuredCarrier: "Munich Re",     premiumPaidM:  1.8 },
  { layer: "Excess — Layer 2",    attachM: 25,  limitM: 25, retainedByCaptive: 0,  insuredCarrier: "Lloyd's syndicate", premiumPaidM: 1.2 },
  { layer: "CAT XoL",             attachM: 50,  limitM: 50, retainedByCaptive: 0,  insuredCarrier: "Swiss Re",      premiumPaidM:  0.5 },
];

export type CaptiveLoss = {
  id: string;
  date: string;
  type: string;
  source: string;
  grossLossM: number;
  retainedM: number;
  cededM: number;
  status: "Open" | "Closed";
};

export const CAPTIVE_LOSSES: CaptiveLoss[] = [
  { id: "PL-2024-1102", date: "2024-08-14", type: "Auto liability",   source: "Houston yard truck collision",      grossLossM: 4.2, retainedM: 1.5, cededM: 2.7, status: "Closed" },
  { id: "PL-2024-2287", date: "2024-11-02", type: "Cyber",             source: "Phishing → wire fraud at parent",  grossLossM: 0.9, retainedM: 0.9, cededM: 0,    status: "Closed" },
  { id: "PL-2025-0411", date: "2025-04-22", type: "GL",                source: "Slip & fall at retail location",   grossLossM: 0.3, retainedM: 0.3, cededM: 0,    status: "Closed" },
  { id: "PL-2025-1829", date: "2025-12-08", type: "Property",          source: "Hail damage to fleet yard",        grossLossM: 2.1, retainedM: 1.5, cededM: 0.6, status: "Closed" },
  { id: "PL-2026-0314", date: "2026-03-19", type: "Auto liability",   source: "Multi-vehicle on I-10",             grossLossM: 6.8, retainedM: 1.5, cededM: 5.3, status: "Open"   },
  { id: "PL-2026-0418", date: "2026-04-08", type: "WC",                source: "Heat stroke — yard worker",         grossLossM: 0.5, retainedM: 0.5, cededM: 0,    status: "Open"   },
];

export const CAPTIVE_DIVIDENDS = [
  { year: 2020, dividend: 1.2, surplus: 26 },
  { year: 2021, dividend: 1.8, surplus: 31 },
  { year: 2022, dividend: 2.4, surplus: 35 },
  { year: 2023, dividend: 0,   surplus: 32 },
  { year: 2024, dividend: 1.0, surplus: 38 },
  { year: 2025, dividend: 2.0, surplus: 44 },
];

/* ---------------- Agency management ---------------- */

export type Producer = {
  id: string;
  name: string;
  role: "Principal" | "Senior Producer" | "Producer" | "Producer Trainee" | "CSR";
  joined: string;
  states: string[];
  licenses: string[];        // active license types
  ceCreditsThisCycle: number;
  ceRequired: number;
  splitToProducer: number;   // % of commission
  ytdBookM: number;          // book of business written YTD
  ytdRevenueK: number;       // commission earned YTD ($K)
  status: "Active" | "Onboarding" | "Suspended";
  upline?: string;           // producer id of upline (for hierarchy)
};

export const PRODUCERS: Producer[] = [
  { id: "pr-001", name: "Tomas Martinez", role: "Principal",         joined: "2018-04-01", states: ["TX", "OK", "AR", "LA", "NM", "AZ"], licenses: ["P&C", "L&H"], ceCreditsThisCycle: 24, ceRequired: 24, splitToProducer: 100, ytdBookM:  3.4, ytdRevenueK: 412, status: "Active" },
  { id: "pr-002", name: "Sade Okafor",    role: "Senior Producer",   joined: "2019-09-15", states: ["TX", "GA", "FL"],                   licenses: ["P&C"],         ceCreditsThisCycle: 22, ceRequired: 24, splitToProducer:  60, ytdBookM:  2.1, ytdRevenueK: 252, status: "Active" },
  { id: "pr-003", name: "Carlos Patel",   role: "Senior Producer",   joined: "2020-02-10", states: ["TX", "CA"],                          licenses: ["P&C"],         ceCreditsThisCycle: 18, ceRequired: 24, splitToProducer:  60, ytdBookM:  1.6, ytdRevenueK: 188, status: "Active", upline: "pr-001" },
  { id: "pr-004", name: "Riley Klein",    role: "Producer",          joined: "2022-06-01", states: ["TX"],                                licenses: ["P&C"],         ceCreditsThisCycle: 16, ceRequired: 24, splitToProducer:  50, ytdBookM:  0.9, ytdRevenueK: 108, status: "Active", upline: "pr-001" },
  { id: "pr-005", name: "Devon Nguyen",   role: "Producer",          joined: "2023-03-20", states: ["FL", "GA"],                          licenses: ["P&C"],         ceCreditsThisCycle: 12, ceRequired: 24, splitToProducer:  50, ytdBookM:  0.6, ytdRevenueK:  72, status: "Active", upline: "pr-002" },
  { id: "pr-006", name: "Ava Reyes",      role: "Producer Trainee",  joined: "2025-08-15", states: ["TX"],                                licenses: ["P&C (60-hr)"], ceCreditsThisCycle:  0, ceRequired:  0, splitToProducer:  35, ytdBookM:  0.1, ytdRevenueK:  12, status: "Onboarding" , upline: "pr-001" },
  { id: "pr-007", name: "Marcus King",    role: "Senior Producer",   joined: "2017-11-04", states: ["AZ", "NV"],                          licenses: ["P&C", "L&H"],  ceCreditsThisCycle:  6, ceRequired: 24, splitToProducer:  60, ytdBookM:  0.0, ytdRevenueK:   0, status: "Suspended", upline: "pr-001" },
  { id: "pr-008", name: "Imani Brooks",   role: "CSR",               joined: "2021-01-12", states: ["TX"],                                licenses: ["—"],           ceCreditsThisCycle:  0, ceRequired:  0, splitToProducer:   0, ytdBookM:  0.0, ytdRevenueK:   0, status: "Active",     upline: "pr-001" },
];

export type AgencyContract = {
  id: string;
  carrier: string;
  effective: string;
  expires: string;
  status: "Active" | "Expiring" | "Terminated" | "Renewing";
  agencyCommissionPct: number;
  contingentEligible: boolean;
};

export const AGENCY_CONTRACTS: AgencyContract[] = [
  { id: "ag-c-001", carrier: "Pinnacle P&C",       effective: "2022-01-01", expires: "2027-01-01", status: "Active",    agencyCommissionPct: 14, contingentEligible: true  },
  { id: "ag-c-002", carrier: "Meridian Mutual",    effective: "2018-04-15", expires: "2026-07-15", status: "Expiring",  agencyCommissionPct: 12, contingentEligible: true  },
  { id: "ag-c-003", carrier: "Cascade Insurance",  effective: "2020-09-01", expires: "2026-09-01", status: "Renewing",  agencyCommissionPct: 12, contingentEligible: true  },
  { id: "ag-c-004", carrier: "Summit Specialty",   effective: "2023-03-10", expires: "2026-03-10", status: "Renewing",  agencyCommissionPct: 12, contingentEligible: false },
  { id: "ag-c-005", carrier: "BlueLine Cyber MGA", effective: "2024-06-01", expires: "2027-06-01", status: "Active",    agencyCommissionPct: 18, contingentEligible: true  },
  { id: "ag-c-006", carrier: "Lakeshore Mutual",   effective: "2021-07-20", expires: "2025-07-20", status: "Terminated",agencyCommissionPct: 12, contingentEligible: false },
];
