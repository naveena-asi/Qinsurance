/**
 * Wholesaler-side ops — submissions in from retailers, out to E&S markets,
 * surplus-lines compliance.
 */

export type WholesaleSubmission = {
  id: string;
  insured: string;
  retailerName: string;        // retail broker who sent it in
  lob: string;
  state: string;
  premiumEstimate: number;
  marketsApproached: string[]; // E&S markets
  quotesIn: number;
  surplusLinesTax: number;     // estimated
  diligentSearchOk: boolean;   // affidavit on file?
  status: "INBOX" | "PLACING" | "QUOTED" | "BOUND" | "DECLINED";
  receivedAt: string;
};

export const WHOLESALE_STAGES = [
  { id: "INBOX",    label: "Inbox",    tone: { bg: "#EDE9FE", fg: "#581585" } },
  { id: "PLACING",  label: "Placing",  tone: { bg: "#FEF3C7", fg: "#B45309" } },
  { id: "QUOTED",   label: "Quoted",   tone: { bg: "#DBEAFE", fg: "#1D4ED8" } },
  { id: "BOUND",    label: "Bound",    tone: { bg: "#DCFCE7", fg: "#15803D" } },
  { id: "DECLINED", label: "Declined", tone: { bg: "#FEE2E2", fg: "#B91C1C" } },
] as const;

export const WHOLESALE_SUBMISSIONS: WholesaleSubmission[] = [
  { id: "WS-2041", insured: "Iron Bay Manufacturing",      retailerName: "Axis Commercial Brokerage", lob: "Excess Liability",   state: "TX", premiumEstimate: 240000, marketsApproached: ["Lloyd's syndicate", "Summit Specialty"],         quotesIn: 1, surplusLinesTax: 11000, diligentSearchOk: true,  status: "QUOTED",   receivedAt: "2026-04-22" },
  { id: "WS-2042", insured: "Cascade Cannabis Co.",        retailerName: "Stonecourt Risk Advisory",  lob: "Cyber",              state: "CO", premiumEstimate: 95000,  marketsApproached: ["Summit Specialty", "BlueLine Cyber MGA"],       quotesIn: 1, surplusLinesTax: 4200,  diligentSearchOk: true,  status: "QUOTED",   receivedAt: "2026-04-23" },
  { id: "WS-2043", insured: "Pelican Ferry Co-op",         retailerName: "Harbor Broker Network",     lob: "Marine",             state: "LA", premiumEstimate: 78000,  marketsApproached: ["Harbor Indemnity"],                              quotesIn: 0, surplusLinesTax: 3500,  diligentSearchOk: false, status: "PLACING",  receivedAt: "2026-04-24" },
  { id: "WS-2044", insured: "Veridian Robotics",           retailerName: "Stonecourt Risk Advisory",  lob: "Cyber",              state: "CA", premiumEstimate: 32000,  marketsApproached: ["Summit Specialty"],                              quotesIn: 0, surplusLinesTax: 1400,  diligentSearchOk: true,  status: "INBOX",    receivedAt: "2026-04-25" },
  { id: "WS-2045", insured: "Apex Crane Rentals",          retailerName: "Axis Commercial Brokerage", lob: "Excess Liability",   state: "GA", premiumEstimate: 185000, marketsApproached: ["Lloyd's syndicate", "Summit Specialty"],         quotesIn: 2, surplusLinesTax: 8200,  diligentSearchOk: true,  status: "BOUND",    receivedAt: "2026-04-12" },
  { id: "WS-2046", insured: "Sunbelt Trucking Co-op",      retailerName: "Harbor Broker Network",     lob: "Commercial Auto",    state: "TX", premiumEstimate: 360000, marketsApproached: ["TrailMark Program"],                             quotesIn: 0, surplusLinesTax: 16500, diligentSearchOk: true,  status: "DECLINED", receivedAt: "2026-04-10" },
  { id: "WS-2047", insured: "Frontier Mining Services",    retailerName: "Axis Commercial Brokerage", lob: "Energy",             state: "WY", premiumEstimate: 420000, marketsApproached: ["Harbor Indemnity"],                              quotesIn: 1, surplusLinesTax: 18800, diligentSearchOk: true,  status: "QUOTED",   receivedAt: "2026-04-20" },
  { id: "WS-2048", insured: "Coastal Yacht Imports",       retailerName: "Harbor Broker Network",     lob: "Marine",             state: "FL", premiumEstimate: 55000,  marketsApproached: ["Harbor Indemnity"],                              quotesIn: 1, surplusLinesTax: 2400,  diligentSearchOk: true,  status: "BOUND",    receivedAt: "2026-04-08" },
];

/* ---------------- Markets ---------------- */

export type Market = {
  name: string;
  type: "E&S Carrier" | "Lloyd's syndicate" | "MGA";
  appetite: string[];
  contactEmail: string;
  averageQuoteDays: number;
};

export const MARKETS: Market[] = [
  { name: "Lloyd's syndicate 1234", type: "Lloyd's syndicate", appetite: ["Marine hull", "Energy", "Excess casualty $5M+"], contactEmail: "1234@lloyds.demo",          averageQuoteDays: 4 },
  { name: "Summit Specialty",      type: "E&S Carrier",       appetite: ["D&O", "E&O", "Cyber", "Excess Liability", "Umbrella"],   contactEmail: "newbiz@summitspecialty.demo", averageQuoteDays: 3 },
  { name: "Harbor Indemnity",      type: "E&S Carrier",       appetite: ["Marine", "Energy", "Inland marine"],            contactEmail: "underwriting@harborindemnity.demo", averageQuoteDays: 2 },
  { name: "BlueLine Cyber MGA",    type: "MGA",               appetite: ["Cyber SMB", "Cyber mid-market", "Tech E&O"],     contactEmail: "submissions@bluelinecyber.demo", averageQuoteDays: 2 },
  { name: "TrailMark Program",     type: "MGA",               appetite: ["Long-haul trucking", "Motor carrier", "Cargo"], contactEmail: "submissions@trailmarkprogram.demo", averageQuoteDays: 3 },
];

/* ---------------- Surplus-lines tax tracker ---------------- */

export type SLTaxRow = {
  state: string;
  rate: number;            // pct
  ytdTaxOwed: number;
  filingDue: string;       // ISO date
  status: "Current" | "Due Soon" | "Overdue";
};

export const SURPLUS_LINES_TAXES: SLTaxRow[] = [
  { state: "TX", rate: 4.85, ytdTaxOwed: 32400, filingDue: "2026-08-15", status: "Current"  },
  { state: "GA", rate: 4.0,  ytdTaxOwed: 11200, filingDue: "2026-05-15", status: "Due Soon" },
  { state: "FL", rate: 5.0,  ytdTaxOwed: 8900,  filingDue: "2026-05-30", status: "Due Soon" },
  { state: "CO", rate: 3.0,  ytdTaxOwed: 4100,  filingDue: "2026-06-15", status: "Current"  },
  { state: "CA", rate: 3.0,  ytdTaxOwed: 6800,  filingDue: "2026-04-30", status: "Overdue"  },
  { state: "WY", rate: 3.0,  ytdTaxOwed: 18800, filingDue: "2026-07-15", status: "Current"  },
  { state: "LA", rate: 4.85, ytdTaxOwed: 3500,  filingDue: "2026-06-30", status: "Current"  },
];
