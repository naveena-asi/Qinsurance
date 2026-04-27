/**
 * Broker-side operational data — accounts pipeline, renewal calendar,
 * commission tracker, appointed markets.
 */

export type AccountStage = "PROSPECT" | "MARKETING" | "QUOTED" | "BOUND" | "LOST";

export type Account = {
  id: string;
  insured: string;
  industry: string;
  state: string;
  premiumEstimate: number;
  contact: string;
  contactEmail: string;
  marketsApproached: number;
  quotesIn: number;
  stage: AccountStage;
  primaryContact: string;        // broker who owns the account
  lastTouch: string;
  nextAction?: string;
};

export const PIPELINE_STAGES: { id: AccountStage; label: string; tone: { bg: string; fg: string } }[] = [
  { id: "PROSPECT",  label: "Prospect",  tone: { bg: "#EDE9FE", fg: "#581585" } },
  { id: "MARKETING", label: "Marketing", tone: { bg: "#FEF3C7", fg: "#B45309" } },
  { id: "QUOTED",    label: "Quoted",    tone: { bg: "#DBEAFE", fg: "#1D4ED8" } },
  { id: "BOUND",     label: "Bound",     tone: { bg: "#DCFCE7", fg: "#15803D" } },
  { id: "LOST",      label: "Lost",      tone: { bg: "#FEE2E2", fg: "#B91C1C" } },
];

export const ACCOUNTS: Account[] = [
  { id: "acc-001", insured: "Northwood Manufacturing",   industry: "Manufacturing — metal fab", state: "OH", premiumEstimate: 215000, contact: "C. Patel",  contactEmail: "c.patel@northwood.demo",   marketsApproached: 4, quotesIn: 3, stage: "QUOTED",    primaryContact: "T. Martinez", lastTouch: "2026-04-23", nextAction: "Compare quotes Friday" },
  { id: "acc-002", insured: "Skyline Coffee Co.",        industry: "Restaurant chain (12 sites)", state: "IL", premiumEstimate: 84000,  contact: "D. Wong",   contactEmail: "d.wong@skylinecoffee.demo", marketsApproached: 2, quotesIn: 1, stage: "MARKETING", primaryContact: "T. Martinez", lastTouch: "2026-04-22", nextAction: "Follow up with Pinnacle UW" },
  { id: "acc-003", insured: "Crescent Logistics",        industry: "Trucking — long haul",        state: "TN", premiumEstimate: 412000, contact: "M. Gonzales", contactEmail: "m.gonzales@crescentlog.demo", marketsApproached: 5, quotesIn: 2, stage: "QUOTED",    primaryContact: "S. Okafor",   lastTouch: "2026-04-24", nextAction: "Negotiate cyber endorsement" },
  { id: "acc-004", insured: "RiverArt Galleries",        industry: "Specialty retail / fine art", state: "NY", premiumEstimate: 32000,  contact: "L. Klein",  contactEmail: "l.klein@riverart.demo",     marketsApproached: 1, quotesIn: 0, stage: "PROSPECT",  primaryContact: "T. Martinez", lastTouch: "2026-04-19", nextAction: "Send appetite letter" },
  { id: "acc-005", insured: "Aspen Mountain Lodge",      industry: "Hospitality",                 state: "CO", premiumEstimate: 95000,  contact: "R. Kim",    contactEmail: "r.kim@aspenlodge.demo",     marketsApproached: 3, quotesIn: 2, stage: "BOUND",     primaryContact: "S. Okafor",   lastTouch: "2026-04-15" },
  { id: "acc-006", insured: "Highline Tech Studios",     industry: "Software / SaaS",             state: "CA", premiumEstimate: 58000,  contact: "J. Singh",  contactEmail: "j.singh@highlinetech.demo", marketsApproached: 4, quotesIn: 2, stage: "QUOTED",    primaryContact: "T. Martinez", lastTouch: "2026-04-23", nextAction: "Bind by EOM" },
  { id: "acc-007", insured: "Magnolia Pharma Distribution", industry: "Pharma distribution",      state: "GA", premiumEstimate: 380000, contact: "P. Adebayo",contactEmail: "p.adebayo@magnoliapharma.demo", marketsApproached: 6, quotesIn: 1, stage: "MARKETING", primaryContact: "S. Okafor",   lastTouch: "2026-04-22", nextAction: "Push 2 more carriers" },
  { id: "acc-008", insured: "Fjord Media Group",         industry: "Media / publishing",          state: "WA", premiumEstimate: 41000,  contact: "B. Chen",   contactEmail: "b.chen@fjordmedia.demo",    marketsApproached: 2, quotesIn: 0, stage: "LOST",      primaryContact: "T. Martinez", lastTouch: "2026-04-12", nextAction: "Carrier declined — re-route" },
  { id: "acc-009", insured: "Cypress Bayou Casino Hotel", industry: "Gaming / hospitality",       state: "LA", premiumEstimate: 1240000,contact: "V. Reyes",  contactEmail: "v.reyes@cypressbayou.demo", marketsApproached: 8, quotesIn: 3, stage: "QUOTED",    primaryContact: "S. Okafor",   lastTouch: "2026-04-23", nextAction: "Schedule binder review" },
  { id: "acc-010", insured: "BlueRidge Outdoors",        industry: "Outdoor specialty retail",    state: "NC", premiumEstimate: 28000,  contact: "K. Tate",   contactEmail: "k.tate@blueridgeoutdoors.demo", marketsApproached: 1, quotesIn: 1, stage: "BOUND",     primaryContact: "T. Martinez", lastTouch: "2026-04-08" },
];

/* ---------------- Renewal calendar ---------------- */

export type RenewalRow = {
  id: string;
  insured: string;
  expires: string;            // ISO date
  premium: number;
  carrier: string;
  status: "Pending" | "Marketing" | "Renewed" | "Lost";
  primaryContact: string;
};

const today = new Date("2026-04-25");
function plusDays(d: number): string { const dt = new Date(today); dt.setDate(dt.getDate() + d); return dt.toISOString().slice(0, 10); }

export const RENEWALS: RenewalRow[] = [
  { id: "rnw-001", insured: "Northwood Manufacturing", expires: plusDays(8),  premium: 198000, carrier: "Pinnacle P&C",       status: "Marketing", primaryContact: "T. Martinez" },
  { id: "rnw-002", insured: "Skyline Coffee Co.",      expires: plusDays(14), premium: 78000,  carrier: "Meridian Mutual",    status: "Pending",   primaryContact: "T. Martinez" },
  { id: "rnw-003", insured: "Aspen Mountain Lodge",    expires: plusDays(19), premium: 92000,  carrier: "Cascade Insurance",  status: "Renewed",   primaryContact: "S. Okafor" },
  { id: "rnw-004", insured: "Highline Tech Studios",   expires: plusDays(28), premium: 56000,  carrier: "Summit Specialty",   status: "Marketing", primaryContact: "T. Martinez" },
  { id: "rnw-005", insured: "Crescent Logistics",      expires: plusDays(38), premium: 395000, carrier: "Pinnacle P&C",       status: "Pending",   primaryContact: "S. Okafor" },
  { id: "rnw-006", insured: "Magnolia Pharma Distribution", expires: plusDays(46), premium: 360000, carrier: "Summit Specialty", status: "Pending", primaryContact: "S. Okafor" },
  { id: "rnw-007", insured: "Frontier Storage Solutions", expires: plusDays(58), premium: 13800, carrier: "Pinnacle P&C",     status: "Pending",   primaryContact: "T. Martinez" },
  { id: "rnw-008", insured: "Cypress Bayou Casino Hotel", expires: plusDays(72), premium: 1180000, carrier: "Summit Specialty", status: "Marketing", primaryContact: "S. Okafor" },
  { id: "rnw-009", insured: "Saguaro Solar Co.",       expires: plusDays(95), premium: 10800,  carrier: "Pinnacle P&C",       status: "Pending",   primaryContact: "T. Martinez" },
  { id: "rnw-010", insured: "Mesa Greenhouse",         expires: plusDays(125),premium: 4900,   carrier: "Lakeshore Mutual",   status: "Pending",   primaryContact: "T. Martinez" },
  { id: "rnw-011", insured: "Plains View Farms",       expires: plusDays(170),premium: 6500,   carrier: "Lakeshore Mutual",   status: "Pending",   primaryContact: "T. Martinez" },
];

export function bucketRenewals(rows: RenewalRow[]): { label: string; rows: RenewalRow[] }[] {
  const buckets: { label: string; max: number }[] = [
    { label: "Next 30 days",  max: 30 },
    { label: "30 – 60 days",  max: 60 },
    { label: "60 – 90 days",  max: 90 },
    { label: "90 – 180 days", max: 180 },
  ];
  const out: { label: string; rows: RenewalRow[] }[] = buckets.map((b) => ({ label: b.label, rows: [] }));
  for (const r of rows) {
    const days = Math.round((new Date(r.expires).getTime() - today.getTime()) / 86400000);
    const idx = buckets.findIndex((b) => days <= b.max);
    if (idx >= 0) out[idx].rows.push(r);
  }
  return out.filter((b) => b.rows.length);
}
