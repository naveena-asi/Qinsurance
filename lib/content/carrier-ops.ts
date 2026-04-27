/**
 * Carrier-side operational data — pipeline, book of business, portfolio
 * analytics. All illustrative, all tied to the demo carrier (Pinnacle P&C).
 */

export type PipelineStage = "NEW" | "CLEARED" | "QUOTED" | "BOUND" | "LOST";

export type Submission = {
  id: string;
  insured: string;
  lob: string;
  state: string;
  premium: number;
  agent: string;
  agentType: "Independent" | "Broker" | "MGA" | "Direct";
  receivedAt: string;
  stage: PipelineStage;
  underwriter: string;
  daysOpen: number;
  reason?: string;       // for LOST
  hitProb?: number;      // for QUOTED
};

export const PIPELINE_STAGES: { id: PipelineStage; label: string; tone: { bg: string; fg: string } }[] = [
  { id: "NEW",     label: "New",     tone: { bg: "#EDE9FE", fg: "#581585" } },
  { id: "CLEARED", label: "Cleared", tone: { bg: "#FEF3C7", fg: "#B45309" } },
  { id: "QUOTED",  label: "Quoted",  tone: { bg: "#DBEAFE", fg: "#1D4ED8" } },
  { id: "BOUND",   label: "Bound",   tone: { bg: "#DCFCE7", fg: "#15803D" } },
  { id: "LOST",    label: "Lost",    tone: { bg: "#FEE2E2", fg: "#B91C1C" } },
];

export const SUBMISSIONS: Submission[] = [
  { id: "S-1041", insured: "Marlow & Finch Bookshop",  lob: "Commercial Property", state: "TX", premium: 4620,   agent: "Ramos & Co.",        agentType: "Independent", receivedAt: "2026-04-04", stage: "BOUND",   underwriter: "P. Raman",   daysOpen: 1, hitProb: 41 },
  { id: "S-1042", insured: "Veridian Robotics",        lob: "Cyber",               state: "CA", premium: 28500,  agent: "Stonecourt Risk",    agentType: "Broker",      receivedAt: "2026-04-22", stage: "QUOTED",  underwriter: "M. Lin",     daysOpen: 3, hitProb: 32 },
  { id: "S-1043", insured: "Pinedale Trucking LLC",    lob: "Commercial Auto",     state: "TN", premium: 86200,  agent: "AmWest Wholesale",   agentType: "Broker",      receivedAt: "2026-04-25", stage: "NEW",     underwriter: "Unassigned", daysOpen: 0 },
  { id: "S-1044", insured: "Acme Coffee Roasters",     lob: "BOP",                 state: "WA", premium: 7800,   agent: "Harbor Broker Net",  agentType: "Independent", receivedAt: "2026-04-21", stage: "QUOTED",  underwriter: "P. Raman",   daysOpen: 4, hitProb: 55 },
  { id: "S-1045", insured: "Southwest Steel Fab",      lob: "Workers' Comp",       state: "NM", premium: 124000, agent: "Axis Commercial",    agentType: "Broker",      receivedAt: "2026-04-19", stage: "CLEARED", underwriter: "M. Lin",     daysOpen: 6 },
  { id: "S-1046", insured: "Lakeshore Yacht Club",     lob: "Marine",              state: "WI", premium: 18400,  agent: "Direct",             agentType: "Direct",      receivedAt: "2026-04-18", stage: "LOST",    underwriter: "P. Raman",   daysOpen: 7, reason: "Outside appetite — wood-frame restaurants" },
  { id: "S-1047", insured: "Tundra Logistics",         lob: "Commercial Auto",     state: "ND", premium: 92500,  agent: "TrailMark Program",  agentType: "MGA",         receivedAt: "2026-04-23", stage: "QUOTED",  underwriter: "M. Lin",     daysOpen: 2, hitProb: 68 },
  { id: "S-1048", insured: "Crescent Bakery",          lob: "Commercial Property", state: "LA", premium: 6200,   agent: "Ramos & Co.",        agentType: "Independent", receivedAt: "2026-04-24", stage: "NEW",     underwriter: "Unassigned", daysOpen: 1 },
  { id: "S-1049", insured: "Ironwood Builders",        lob: "Builders' Risk",      state: "AZ", premium: 32100,  agent: "Specialty Tower",    agentType: "Broker",      receivedAt: "2026-04-15", stage: "CLEARED", underwriter: "P. Raman",   daysOpen: 10 },
  { id: "S-1050", insured: "Riverside Dental Group",   lob: "Cyber",               state: "OK", premium: 9800,   agent: "BlueLine Cyber",     agentType: "MGA",         receivedAt: "2026-04-22", stage: "QUOTED",  underwriter: "M. Lin",     daysOpen: 3, hitProb: 71 },
  { id: "S-1051", insured: "Bayou Auto Body",          lob: "Commercial Auto",     state: "LA", premium: 18900,  agent: "Harbor Broker Net",  agentType: "Independent", receivedAt: "2026-04-13", stage: "LOST",    underwriter: "P. Raman",   daysOpen: 12, reason: "Below minimum premium" },
  { id: "S-1052", insured: "Mesa Greenhouse",          lob: "Farm Owners",         state: "NM", premium: 5200,   agent: "Lakeshore Mutual",   agentType: "Independent", receivedAt: "2026-04-17", stage: "BOUND",   underwriter: "P. Raman",   daysOpen: 8 },
];

/* ---------------- Book of Business ---------------- */

export type Policy = {
  id: string;
  insured: string;
  lob: string;
  state: string;
  premium: number;
  effective: string;
  expires: string;
  agent: string;
  status: "InForce" | "Cancelled" | "PendingRenewal";
};

export const BOOK: Policy[] = [
  { id: "PC-2025-0817", insured: "Marlow & Finch Bookshop",  lob: "Commercial Property", state: "TX", premium: 4620,   effective: "2025-03-15", expires: "2026-03-15", agent: "Ramos & Co.",       status: "PendingRenewal" },
  { id: "PC-2025-1102", insured: "Acme Coffee Roasters",     lob: "BOP",                 state: "WA", premium: 7800,   effective: "2025-06-01", expires: "2026-06-01", agent: "Harbor Broker Net", status: "InForce" },
  { id: "PC-2025-1488", insured: "Southwest Steel Fab",      lob: "Workers' Comp",       state: "NM", premium: 124000, effective: "2025-01-01", expires: "2026-01-01", agent: "Axis Commercial",   status: "InForce" },
  { id: "PC-2025-2099", insured: "Tundra Logistics",         lob: "Commercial Auto",     state: "ND", premium: 92500,  effective: "2025-05-15", expires: "2026-05-15", agent: "TrailMark Program", status: "PendingRenewal" },
  { id: "PC-2025-2440", insured: "Crescent Bakery",          lob: "Commercial Property", state: "LA", premium: 6200,   effective: "2025-09-12", expires: "2026-09-12", agent: "Ramos & Co.",       status: "InForce" },
  { id: "PC-2025-2755", insured: "Ironwood Builders",        lob: "Builders' Risk",      state: "AZ", premium: 32100,  effective: "2025-04-01", expires: "2026-04-01", agent: "Specialty Tower",   status: "PendingRenewal" },
  { id: "PC-2024-9802", insured: "Riverside Dental Group",   lob: "Cyber",               state: "OK", premium: 9800,   effective: "2024-11-01", expires: "2025-11-01", agent: "BlueLine Cyber",    status: "Cancelled" },
  { id: "PC-2025-3014", insured: "Mesa Greenhouse",          lob: "Farm Owners",         state: "NM", premium: 5200,   effective: "2025-07-22", expires: "2026-07-22", agent: "Lakeshore Mutual",  status: "InForce" },
  { id: "PC-2025-3219", insured: "Frontier Storage Solutions", lob: "Commercial Property", state: "TX", premium: 14300, effective: "2025-08-08", expires: "2026-08-08", agent: "Ramos & Co.",     status: "InForce" },
  { id: "PC-2025-3340", insured: "Saguaro Solar Co.",        lob: "General Liability",   state: "AZ", premium: 11200,  effective: "2025-02-19", expires: "2026-02-19", agent: "Axis Commercial",   status: "PendingRenewal" },
  { id: "PC-2025-3501", insured: "Plains View Farms",        lob: "Farm Owners",         state: "OK", premium: 6900,   effective: "2025-10-12", expires: "2026-10-12", agent: "Lakeshore Mutual",  status: "InForce" },
  { id: "PC-2025-3622", insured: "Veridian Robotics",        lob: "Cyber",               state: "CA", premium: 28500,  effective: "2025-12-01", expires: "2026-12-01", agent: "Stonecourt Risk",   status: "InForce" },
];

/* ---------------- Portfolio analytics ---------------- */

export const PORTFOLIO_BY_LOB = [
  { lob: "Commercial Property", premiumM: 145, lossRatio: 0.61, share: 0.24 },
  { lob: "General Liability",   premiumM: 98,  lossRatio: 0.66, share: 0.16 },
  { lob: "Workers' Comp",       premiumM: 134, lossRatio: 0.58, share: 0.22 },
  { lob: "Commercial Auto",     premiumM: 95,  lossRatio: 0.78, share: 0.16 },
  { lob: "Cyber",               premiumM: 41,  lossRatio: 0.52, share: 0.07 },
  { lob: "BOP",                 premiumM: 67,  lossRatio: 0.55, share: 0.11 },
  { lob: "Farm Owners",         premiumM: 24,  lossRatio: 0.62, share: 0.04 },
];

export const PORTFOLIO_BY_STATE = [
  { state: "TX", premiumM: 188, lossRatio: 0.64 },
  { state: "OK", premiumM: 64,  lossRatio: 0.60 },
  { state: "NM", premiumM: 58,  lossRatio: 0.58 },
  { state: "AZ", premiumM: 49,  lossRatio: 0.66 },
  { state: "LA", premiumM: 42,  lossRatio: 0.71 },
  { state: "AR", premiumM: 31,  lossRatio: 0.59 },
];

export const PORTFOLIO_BY_CHANNEL = [
  { channel: "Independent agent", premiumM: 312, lossRatio: 0.62 },
  { channel: "Broker",            premiumM: 198, lossRatio: 0.65 },
  { channel: "MGA",               premiumM: 64,  lossRatio: 0.71 },
  { channel: "Direct",            premiumM: 30,  lossRatio: 0.58 },
];

export const LOSS_RATIO_TIMESERIES = [
  { quarter: "Q1 2024", lossRatio: 0.71 },
  { quarter: "Q2 2024", lossRatio: 0.69 },
  { quarter: "Q3 2024", lossRatio: 0.66 },
  { quarter: "Q4 2024", lossRatio: 0.64 },
  { quarter: "Q1 2025", lossRatio: 0.65 },
  { quarter: "Q2 2025", lossRatio: 0.63 },
  { quarter: "Q3 2025", lossRatio: 0.62 },
  { quarter: "Q4 2025", lossRatio: 0.62 },
];
