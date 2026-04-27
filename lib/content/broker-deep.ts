/**
 * Deeper broker-side data: commissions, appointed markets, COIs, endorsements.
 */

/* ---------------- Commissions ---------------- */

export type CommissionRow = {
  id: string;
  policyNumber: string;
  insured: string;
  carrier: string;
  lob: string;
  premium: number;
  rate: number;          // base commission %
  contingentBps: number; // contingent (bps over base)
  earned: number;        // base commission $ earned YTD
  contingent: number;    // contingent commission $
  paidYTD: number;       // already paid by carrier
  status: "Accrued" | "Invoiced" | "Paid" | "Pending Reconciliation";
  effective: string;
};

export const COMMISSIONS: CommissionRow[] = [
  { id: "cm-001", policyNumber: "PC-2025-1488", insured: "Southwest Steel Fab",  carrier: "Pinnacle P&C",       lob: "Workers' Comp",       premium: 124000, rate: 14, contingentBps: 200, earned: 17360, contingent: 2480, paidYTD: 17360, status: "Paid",                effective: "2025-01-01" },
  { id: "cm-002", policyNumber: "PC-2025-2099", insured: "Tundra Logistics",     carrier: "Pinnacle P&C",       lob: "Commercial Auto",     premium: 92500,  rate: 14, contingentBps: 150, earned: 12950, contingent: 1388, paidYTD: 12950, status: "Paid",                effective: "2025-05-15" },
  { id: "cm-003", policyNumber: "PC-2026-0482", insured: "Marlow & Finch Bookshop", carrier: "Pinnacle P&C",   lob: "Commercial Property", premium: 4620,   rate: 14, contingentBps: 200, earned:   647, contingent:    92, paidYTD:     0, status: "Invoiced",            effective: "2026-03-15" },
  { id: "cm-004", policyNumber: "AT-2026-1140", insured: "Riverside Dental",     carrier: "BlueLine Cyber MGA", lob: "Cyber",               premium: 9800,   rate: 18, contingentBps: 250, earned:  1764, contingent:   245, paidYTD:     0, status: "Accrued",             effective: "2026-02-01" },
  { id: "cm-005", policyNumber: "PC-2025-3622", insured: "Veridian Robotics",    carrier: "Pinnacle P&C",       lob: "Cyber",               premium: 28500,  rate: 14, contingentBps: 200, earned:  3990, contingent:   570, paidYTD:  3990, status: "Paid",                effective: "2025-12-01" },
  { id: "cm-006", policyNumber: "AC-2026-0044", insured: "Aspen Mountain Lodge", carrier: "Cascade Insurance",  lob: "Property",            premium: 95000,  rate: 12, contingentBps: 100, earned: 11400, contingent:   950, paidYTD:     0, status: "Pending Reconciliation", effective: "2026-04-15" },
  { id: "cm-007", policyNumber: "MM-2025-7711", insured: "Skyline Coffee Co.",   carrier: "Meridian Mutual",    lob: "BOP",                 premium: 78000,  rate: 12, contingentBps: 100, earned:  9360, contingent:   780, paidYTD:  9360, status: "Paid",                effective: "2025-06-01" },
  { id: "cm-008", policyNumber: "ST-2026-0211", insured: "Highline Tech Studios",carrier: "Summit Specialty",   lob: "D&O",                 premium: 56000,  rate: 12, contingentBps: 0,   earned:  6720, contingent:     0, paidYTD:  6720, status: "Paid",                effective: "2026-01-15" },
];

export type ContingentTier = {
  carrier: string;
  threshold: string;     // e.g. "Loss ratio < 60%"
  bps: number;           // basis points over base
  earnedYTD: number;     // accrued contingent
};

export const CONTINGENT_TIERS: ContingentTier[] = [
  { carrier: "Pinnacle P&C",      threshold: "Loss ratio < 65% AND volume > $5M", bps: 200, earnedYTD: 14400 },
  { carrier: "Meridian Mutual",   threshold: "Loss ratio < 60%",                   bps: 150, earnedYTD:  6800 },
  { carrier: "Cascade Insurance", threshold: "Volume > $2M",                        bps: 100, earnedYTD:  2400 },
  { carrier: "Summit Specialty",  threshold: "—",                                   bps: 0,   earnedYTD:     0 },
];

/* ---------------- Appointed markets ---------------- */

export type AppointedMarket = {
  id: string;
  carrier: string;
  appointedSince: string;
  states: string;
  lobs: string[];
  baseCommission: number;
  contingentEligible: boolean;
  ytdWritten: number;
  hitRatio: number;       // %
  avgQuoteDays: number;
  rating: "Strong" | "Solid" | "Watch" | "Restricted";
  contactEmail: string;
};

export const APPOINTED_MARKETS: AppointedMarket[] = [
  { id: "mk-001", carrier: "Pinnacle P&C",       appointedSince: "2022-01-01", states: "TX·OK·AR·LA·NM·AZ", lobs: ["Commercial Property", "GL", "Cyber"],          baseCommission: 14, contingentEligible: true,  ytdWritten:  3_400_000, hitRatio: 32, avgQuoteDays: 4, rating: "Strong",     contactEmail: "submissions@pinnaclepc.demo" },
  { id: "mk-002", carrier: "Meridian Mutual",    appointedSince: "2018-04-15", states: "OH·IN·MI·PA",       lobs: ["BOP", "Personal Lines"],                       baseCommission: 12, contingentEligible: true,  ytdWritten:  2_100_000, hitRatio: 28, avgQuoteDays: 3, rating: "Strong",     contactEmail: "agents@meridianmutual.demo" },
  { id: "mk-003", carrier: "Cascade Insurance",  appointedSince: "2020-09-01", states: "OR·WA·CA·ID·NV",    lobs: ["Property", "WC"],                              baseCommission: 12, contingentEligible: true,  ytdWritten:  1_650_000, hitRatio: 24, avgQuoteDays: 5, rating: "Solid",      contactEmail: "submissions@cascadegroup.demo" },
  { id: "mk-004", carrier: "Summit Specialty",   appointedSince: "2023-03-10", states: "All 50",            lobs: ["D&O", "E&O", "Cyber", "Excess"],               baseCommission: 12, contingentEligible: false, ytdWritten:    980_000, hitRatio: 22, avgQuoteDays: 4, rating: "Solid",      contactEmail: "newbiz@summitspecialty.demo" },
  { id: "mk-005", carrier: "BlueLine Cyber MGA", appointedSince: "2024-06-01", states: "All 50",            lobs: ["Cyber", "Tech E&O"],                           baseCommission: 18, contingentEligible: true,  ytdWritten:    640_000, hitRatio: 41, avgQuoteDays: 2, rating: "Strong",     contactEmail: "submissions@bluelinecyber.demo" },
  { id: "mk-006", carrier: "Harbor Indemnity",   appointedSince: "2019-11-12", states: "All 50",            lobs: ["Marine", "Inland Marine"],                     baseCommission: 12, contingentEligible: false, ytdWritten:    280_000, hitRatio: 18, avgQuoteDays: 6, rating: "Solid",      contactEmail: "underwriting@harborindemnity.demo" },
  { id: "mk-007", carrier: "Lakeshore Mutual",   appointedSince: "2021-07-20", states: "WI·MN·IA",          lobs: ["Farm Owners", "BOP"],                          baseCommission: 12, contingentEligible: false, ytdWritten:    140_000, hitRatio: 19, avgQuoteDays: 5, rating: "Watch",      contactEmail: "agents@lakeshoremutual.demo" },
  { id: "mk-008", carrier: "TrailMark Program",  appointedSince: "2023-02-01", states: "TN·AR·MS·AL·GA·TX", lobs: ["Trucking"],                                    baseCommission: 17, contingentEligible: true,  ytdWritten:    420_000, hitRatio: 14, avgQuoteDays: 5, rating: "Watch",      contactEmail: "submissions@trailmarkprogram.demo" },
];

/* ---------------- COIs ---------------- */

export type COIRequest = {
  id: string;
  policyNumber: string;
  insured: string;
  certHolder: string;
  certHolderAddress: string;
  reason: "Lease/landlord" | "Vendor contract" | "Subcontractor" | "Project bond" | "Other";
  additionalInsured: boolean;
  waiverOfSubrogation: boolean;
  status: "Requested" | "In Progress" | "Issued" | "Cancelled";
  requestedAt: string;
  issuedAt?: string;
};

export const COI_REQUESTS: COIRequest[] = [
  { id: "coi-2026-0411", policyNumber: "PC-2026-0482", insured: "Marlow & Finch Bookshop",  certHolder: "Alamo Properties LLC",        certHolderAddress: "100 Riverwalk, San Antonio, TX 78205",     reason: "Lease/landlord",     additionalInsured: true,  waiverOfSubrogation: true,  status: "Issued",      requestedAt: "2026-03-12", issuedAt: "2026-03-13" },
  { id: "coi-2026-0488", policyNumber: "PC-2025-1488", insured: "Southwest Steel Fab",      certHolder: "Albuquerque Public Schools",  certHolderAddress: "6400 Uptown Blvd NE, Albuquerque, NM 87110", reason: "Project bond",       additionalInsured: true,  waiverOfSubrogation: true,  status: "Issued",      requestedAt: "2026-04-04", issuedAt: "2026-04-05" },
  { id: "coi-2026-0494", policyNumber: "PC-2025-2755", insured: "Ironwood Builders",        certHolder: "City of Phoenix Construction", certHolderAddress: "200 W Washington St, Phoenix, AZ 85003",    reason: "Project bond",       additionalInsured: true,  waiverOfSubrogation: true,  status: "In Progress", requestedAt: "2026-04-22" },
  { id: "coi-2026-0501", policyNumber: "AC-2026-0044", insured: "Aspen Mountain Lodge",     certHolder: "Pitkin County Recreation",     certHolderAddress: "0540 Castle Creek Rd, Aspen, CO 81611",     reason: "Vendor contract",    additionalInsured: false, waiverOfSubrogation: false, status: "Requested",   requestedAt: "2026-04-24" },
  { id: "coi-2026-0508", policyNumber: "PC-2025-2099", insured: "Tundra Logistics",         certHolder: "Bakken Distribution Center",   certHolderAddress: "1100 Industrial Dr, Williston, ND 58801",   reason: "Subcontractor",      additionalInsured: true,  waiverOfSubrogation: true,  status: "Requested",   requestedAt: "2026-04-25" },
  { id: "coi-2026-0512", policyNumber: "ST-2026-0211", insured: "Highline Tech Studios",    certHolder: "VC Holding Co.",              certHolderAddress: "1 Embarcadero, San Francisco, CA 94105",    reason: "Other",              additionalInsured: false, waiverOfSubrogation: false, status: "Issued",      requestedAt: "2026-02-10", issuedAt: "2026-02-10" },
];

/* ---------------- Endorsement requests ---------------- */

export type EndorsementRequest = {
  id: string;
  policyNumber: string;
  insured: string;
  carrier: string;
  type: "Add location" | "Remove location" | "Increase limit" | "Add insured" | "Add equipment" | "Coverage change" | "Other";
  description: string;
  requestedBy: string;
  premiumImpact: number;     // estimated; positive = additional premium
  status: "Requested" | "With UW" | "Approved" | "Bound" | "Declined";
  requestedAt: string;
  decidedAt?: string;
};

export const ENDORSEMENT_REQUESTS: EndorsementRequest[] = [
  { id: "end-2026-1101", policyNumber: "PC-2026-0482", insured: "Marlow & Finch Bookshop", carrier: "Pinnacle P&C",       type: "Add equipment",     description: "Add new espresso bar setup ($45k value).",                                   requestedBy: "T. Martinez", premiumImpact:    420, status: "Bound",      requestedAt: "2026-04-08", decidedAt: "2026-04-09" },
  { id: "end-2026-1108", policyNumber: "PC-2025-1488", insured: "Southwest Steel Fab",     carrier: "Pinnacle P&C",       type: "Add location",      description: "Second yard at 800 Industrial Dr, Las Cruces NM.",                          requestedBy: "T. Martinez", premiumImpact:  18400, status: "With UW",    requestedAt: "2026-04-15" },
  { id: "end-2026-1112", policyNumber: "AC-2026-0044", insured: "Aspen Mountain Lodge",    carrier: "Cascade Insurance",  type: "Increase limit",    description: "Raise BI limit from $1M to $2M for ski-season.",                            requestedBy: "S. Okafor",   premiumImpact:   3200, status: "Approved",   requestedAt: "2026-04-21", decidedAt: "2026-04-23" },
  { id: "end-2026-1115", policyNumber: "PC-2025-2755", insured: "Ironwood Builders",       carrier: "Pinnacle P&C",       type: "Coverage change",   description: "Schedule new builder's-risk project in Tucson.",                            requestedBy: "S. Okafor",   premiumImpact:   8400, status: "With UW",    requestedAt: "2026-04-22" },
  { id: "end-2026-1117", policyNumber: "PC-2025-3622", insured: "Veridian Robotics",       carrier: "Pinnacle P&C",       type: "Increase limit",    description: "Raise cyber limit from $5M to $10M after Series C.",                        requestedBy: "T. Martinez", premiumImpact:  14200, status: "Requested",  requestedAt: "2026-04-24" },
  { id: "end-2026-1119", policyNumber: "PC-2025-1102", insured: "Acme Coffee Roasters",    carrier: "Pinnacle P&C",       type: "Add insured",       description: "Add new co-roaster as named insured.",                                       requestedBy: "T. Martinez", premiumImpact:    640, status: "Declined",   requestedAt: "2026-04-12", decidedAt: "2026-04-14" },
  { id: "end-2026-1122", policyNumber: "PC-2025-2099", insured: "Tundra Logistics",        carrier: "Pinnacle P&C",       type: "Add equipment",     description: "Add 4 reefer trailers ($820k total value).",                                requestedBy: "S. Okafor",   premiumImpact:  11200, status: "Approved",   requestedAt: "2026-04-22", decidedAt: "2026-04-24" },
];
