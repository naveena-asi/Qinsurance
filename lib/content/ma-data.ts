/**
 * M&A flow data — deal pipeline, target list, diligence checklist, comps.
 */

export type DealStage = "Sourced" | "IOI" | "LOI" | "Diligence" | "Negotiation" | "Closing" | "Integration" | "Closed Lost";

export type Deal = {
  id: string;
  target: string;
  targetType: "Carrier" | "MGA" | "Broker" | "Wholesaler" | "Insurtech";
  hq: string;
  evMillions: number;        // enterprise value
  stage: DealStage;
  thesis: string;
  buyer: "Strategic" | "PE / Sponsor" | "Public market";
  process: "Proprietary" | "Banker-led" | "Auction";
  multiplePB?: number;       // P/B for carriers
  multipleEvGwp?: number;    // EV / GWP for MGAs
  multipleEvEbitda?: number; // EV / EBITDA
  daysInStage: number;
  nextMilestone: string;
  team: string[];            // owner names
};

export const DEALS: Deal[] = [
  { id: "deal-001", target: "Pinedale Specialty Cyber MGA",     targetType: "MGA",       hq: "San Francisco, CA", evMillions: 380, stage: "Diligence",    thesis: "Acquire scaled cyber underwriting + book", buyer: "Strategic",    process: "Banker-led",     multipleEvGwp: 4.2,                       daysInStage: 14, nextMilestone: "DD packet to credit committee", team: ["S. Wei", "M. Patel"] },
  { id: "deal-002", target: "Cascade Bay P&C",                   targetType: "Carrier",   hq: "Portland, OR",      evMillions: 1240,stage: "LOI",          thesis: "Acquire admitted carrier paper + Pacific NW book", buyer: "Strategic", process: "Auction",       multiplePB: 1.8, multipleEvEbitda: 9.2,    daysInStage: 8,  nextMilestone: "LOI counter due Mon", team: ["S. Wei", "T. Adler"] },
  { id: "deal-003", target: "Frontline Trucking Program",         targetType: "MGA",       hq: "Memphis, TN",       evMillions: 110, stage: "Sourced",      thesis: "Trucking MGA with 150 power-unit fleets",   buyer: "Strategic",    process: "Proprietary",    multipleEvGwp: 2.1,                       daysInStage: 4,  nextMilestone: "Schedule mgmt meeting", team: ["M. Patel"] },
  { id: "deal-004", target: "Ramos & Co. Agency",                targetType: "Broker",    hq: "San Antonio, TX",   evMillions: 18,  stage: "Closing",      thesis: "Tuck-in agency, $1M revenue, owner retiring",buyer: "Strategic", process: "Proprietary",   multipleEvEbitda: 6.5,                  daysInStage: 11, nextMilestone: "Wire instructions sent", team: ["T. Adler"] },
  { id: "deal-005", target: "Equine Specialty Holdings",         targetType: "MGA",       hq: "Lexington, KY",     evMillions: 95,  stage: "IOI",          thesis: "Niche MGA; complementary to portfolio",      buyer: "PE / Sponsor", process: "Banker-led",    multipleEvGwp: 5.0,                       daysInStage: 18, nextMilestone: "Round 2 IOI", team: ["S. Wei"] },
  { id: "deal-006", target: "Northwood Cyber Insurtech",         targetType: "Insurtech", hq: "Denver, CO",        evMillions: 240, stage: "Negotiation",  thesis: "AI underwriting tech tuck-in + cyber book",  buyer: "Strategic",    process: "Banker-led",    multipleEvGwp: 6.8,                       daysInStage: 6,  nextMilestone: "Term sheet redline", team: ["S. Wei", "M. Patel", "T. Adler"] },
  { id: "deal-007", target: "Sun Belt Wholesale",                targetType: "Wholesaler",hq: "Atlanta, GA",       evMillions: 165, stage: "Integration",  thesis: "Acquired Q3 2025; integration in flight",    buyer: "Strategic",    process: "Banker-led",    multipleEvEbitda: 8.4,                  daysInStage: 92, nextMilestone: "Producer migration milestone 3", team: ["T. Adler"] },
  { id: "deal-008", target: "AltoStrato (workers' comp)",         targetType: "Carrier",   hq: "Phoenix, AZ",       evMillions: 420, stage: "Closed Lost",  thesis: "Lost to PE bidder at higher multiple",       buyer: "Strategic",    process: "Auction",        multiplePB: 1.4,                          daysInStage: 30, nextMilestone: "—", team: ["S. Wei"] },
];

export const DEAL_STAGES: DealStage[] = ["Sourced", "IOI", "LOI", "Diligence", "Negotiation", "Closing", "Integration", "Closed Lost"];

/* ---------------- Diligence checklist (per deal — workstream view) ---------------- */

export type DDWorkstream = "Financial" | "Actuarial" | "Regulatory" | "Technology" | "Claims" | "Distribution" | "Legal" | "HR";

export type DDItem = {
  id: string;
  workstream: DDWorkstream;
  item: string;
  detail: string;
  status: "Open" | "In Progress" | "Complete" | "Blocked";
  owner: string;
  dueAt?: string;
};

export const DD_ITEMS: DDItem[] = [
  // Financial
  { id: "dd-fin-1", workstream: "Financial",  item: "5y statutory financials",       detail: "NAIC Yellow Book + Schedule P pulled", status: "Complete",    owner: "Finance",      dueAt: "2026-04-10" },
  { id: "dd-fin-2", workstream: "Financial",  item: "Reserve adequacy review",        detail: "Independent actuary signs off",        status: "In Progress", owner: "Actuarial",    dueAt: "2026-05-01" },
  { id: "dd-fin-3", workstream: "Financial",  item: "Quality of earnings",            detail: "PwC engagement letter + first read",   status: "In Progress", owner: "Finance",      dueAt: "2026-05-05" },
  { id: "dd-fin-4", workstream: "Financial",  item: "Working capital analysis",       detail: "Premium receivables aging",            status: "Open",        owner: "Finance",      dueAt: "2026-05-10" },
  // Actuarial
  { id: "dd-act-1", workstream: "Actuarial",  item: "Loss-development triangles",     detail: "Schedule P recasts by AY × LoB",       status: "Complete",    owner: "Actuarial",    dueAt: "2026-04-12" },
  { id: "dd-act-2", workstream: "Actuarial",  item: "Pricing model walkthrough",      detail: "Live walkthrough of cyber rating plan",status: "In Progress", owner: "Actuarial",    dueAt: "2026-04-30" },
  { id: "dd-act-3", workstream: "Actuarial",  item: "Tail factor + ultimate selection", detail: "Compare to industry benchmarks",     status: "Open",        owner: "Actuarial",    dueAt: "2026-05-08" },
  // Regulatory
  { id: "dd-reg-1", workstream: "Regulatory", item: "State licensing pull",           detail: "NIPR — all states, all entities",      status: "Complete",    owner: "Compliance",   dueAt: "2026-04-08" },
  { id: "dd-reg-2", workstream: "Regulatory", item: "Market conduct exam history",    detail: "5y findings + remediation",            status: "Complete",    owner: "Compliance",   dueAt: "2026-04-15" },
  { id: "dd-reg-3", workstream: "Regulatory", item: "SERFF filings open / approved",  detail: "Last 24 months",                       status: "In Progress", owner: "Compliance",   dueAt: "2026-04-30" },
  { id: "dd-reg-4", workstream: "Regulatory", item: "Form A change-of-control",       detail: "Drafted; await target's RSA",           status: "Blocked",     owner: "Legal",        dueAt: "2026-05-15" },
  // Technology
  { id: "dd-tech-1",workstream: "Technology", item: "Core platform review",           detail: "Guidewire / custom — version, roadmap",status: "Complete",    owner: "Engineering",  dueAt: "2026-04-18" },
  { id: "dd-tech-2",workstream: "Technology", item: "Cyber security posture",         detail: "MFA, EDR, IR plan, last pen-test",     status: "In Progress", owner: "Security",     dueAt: "2026-04-30" },
  { id: "dd-tech-3",workstream: "Technology", item: "Data architecture audit",        detail: "Warehouse, lineage, PII handling",     status: "Open",        owner: "Engineering",  dueAt: "2026-05-08" },
  // Claims
  { id: "dd-clm-1", workstream: "Claims",     item: "Open claims sample",             detail: "100 random + 50 large-loss files",     status: "In Progress", owner: "Claims",       dueAt: "2026-05-01" },
  { id: "dd-clm-2", workstream: "Claims",     item: "TPA contracts review",           detail: "Sedgwick / Crawford agreements",       status: "Complete",    owner: "Claims",       dueAt: "2026-04-22" },
  { id: "dd-clm-3", workstream: "Claims",     item: "Litigation docket",              detail: "Active suits + reserves",               status: "Open",        owner: "Legal",        dueAt: "2026-05-05" },
  // Distribution
  { id: "dd-dist-1",workstream: "Distribution",item: "Producer concentration",        detail: "Top 20 producers + share",             status: "Complete",    owner: "Strategy",     dueAt: "2026-04-20" },
  { id: "dd-dist-2",workstream: "Distribution",item: "Carrier appointments overlap",  detail: "Vs. our existing book",                 status: "In Progress", owner: "Strategy",     dueAt: "2026-04-30" },
  // Legal
  { id: "dd-leg-1", workstream: "Legal",      item: "Corporate organogram",           detail: "Holding co structure + subsidiaries",  status: "Complete",    owner: "Legal",        dueAt: "2026-04-15" },
  { id: "dd-leg-2", workstream: "Legal",      item: "Material contracts review",      detail: "Reinsurance + IT vendor + leases",     status: "In Progress", owner: "Legal",        dueAt: "2026-05-05" },
  // HR
  { id: "dd-hr-1",  workstream: "HR",         item: "Headcount + comp benchmark",     detail: "Producer comp, exec stack, retention", status: "Complete",    owner: "HR",           dueAt: "2026-04-25" },
  { id: "dd-hr-2",  workstream: "HR",         item: "Key-person retention plan",      detail: "Top 10 individuals + retention pkgs",  status: "Open",        owner: "HR",           dueAt: "2026-05-10" },
];

/* ---------------- Comparable transactions ---------------- */

export type Comp = {
  id: string;
  target: string;
  buyer: string;
  closedAt: string;
  type: Deal["targetType"];
  evMillions: number;
  multiplePB?: number;
  multipleEvGwp?: number;
  multipleEvEbitda?: number;
  rationale: string;
};

export const COMPS: Comp[] = [
  { id: "c-001", target: "AmTrust SureSelect (carrier)",   buyer: "Berkshire Hathaway",     closedAt: "2025-09-12", type: "Carrier",    evMillions: 1850, multiplePB: 1.6,                          rationale: "Strategic — admitted paper expansion" },
  { id: "c-002", target: "QBE NA — small commercial book", buyer: "AIG",                     closedAt: "2025-06-04", type: "Carrier",    evMillions: 980,  multiplePB: 1.4, multipleEvEbitda: 8.5,    rationale: "Carve-out of underperforming book" },
  { id: "c-003", target: "Boost Insurance (cyber MGA)",     buyer: "TPG (PE)",                closedAt: "2025-11-18", type: "MGA",        evMillions: 540,  multipleEvGwp: 5.4,                       rationale: "Specialty growth platform play" },
  { id: "c-004", target: "Trean Insurance (specialty)",     buyer: "Altamont Capital",        closedAt: "2024-12-20", type: "Carrier",    evMillions: 720,  multiplePB: 1.7, multipleEvEbitda: 9.1,    rationale: "Take-private; turnaround thesis" },
  { id: "c-005", target: "Bold Penguin (commercial dist.)", buyer: "Strategic insurer",       closedAt: "2025-04-22", type: "Insurtech",  evMillions: 380,  multipleEvGwp: 6.0,                       rationale: "Distribution + tech tuck-in" },
  { id: "c-006", target: "Acrisure agency tuck-in",          buyer: "Acrisure",                closedAt: "2026-01-10", type: "Broker",     evMillions: 65,   multipleEvEbitda: 9.5,                    rationale: "Roll-up agency strategy" },
  { id: "c-007", target: "ICW Group (specialty WC)",        buyer: "Munich Re",               closedAt: "2024-08-30", type: "Carrier",    evMillions: 1200, multiplePB: 1.5,                          rationale: "Workers' comp scaling" },
  { id: "c-008", target: "Coverdash (embedded SMB)",         buyer: "Strategic insurtech",     closedAt: "2025-07-12", type: "Insurtech",  evMillions: 95,   multipleEvGwp: 7.2,                       rationale: "Embedded + SMB distribution" },
];

export function dealById(id: string) { return DEALS.find((d) => d.id === id); }
export function ddItemsByWorkstream(ws: DDWorkstream) { return DD_ITEMS.filter((i) => i.workstream === ws); }
