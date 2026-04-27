/**
 * Deeper carrier-side data: producer appointments, SERFF filings, Schedule P.
 */

/* ---------------- Appointments ---------------- */

export type ProducerType = "Independent agent" | "Captive agent" | "Wholesale broker" | "Retail broker" | "MGA";
export type AppointmentStatus = "Active" | "Pending" | "Suspended" | "Terminated";

export type Appointment = {
  id: string;
  partnerName: string;          // matches directory.name when possible
  partnerType: ProducerType;
  states: string[];             // licensed states for this appointment
  lobs: string[];
  commissionPct: number;        // base commission
  contingentEligible: boolean;  // contingent commission program
  ytdWrittenPremium: number;
  ytdLossRatio: number;
  contractStarted: string;      // ISO
  contractRenewal: string;      // ISO
  status: AppointmentStatus;
  contactEmail: string;
};

export const APPOINTMENTS: Appointment[] = [
  { id: "ap-001", partnerName: "Axis Commercial Brokerage",   partnerType: "Retail broker",     states: ["TX", "OK", "AR", "LA", "NM", "AZ"],  lobs: ["Commercial Property", "GL", "Cyber"],          commissionPct: 14, contingentEligible: true,  ytdWrittenPremium:  9_400_000, ytdLossRatio: 0.61, contractStarted: "2022-01-01", contractRenewal: "2027-01-01", status: "Active",     contactEmail: "newbiz@axiscommercial.demo"  },
  { id: "ap-002", partnerName: "Harbor Broker Network",       partnerType: "Independent agent", states: ["FL", "GA", "TX", "AZ"],              lobs: ["BOP", "Personal Auto", "Homeowners"],          commissionPct: 12, contingentEligible: true,  ytdWrittenPremium:  6_200_000, ytdLossRatio: 0.66, contractStarted: "2019-07-15", contractRenewal: "2026-07-15", status: "Active",     contactEmail: "carriers@harborbroker.demo"  },
  { id: "ap-003", partnerName: "Stonecourt Risk Advisory",    partnerType: "Retail broker",     states: ["All 50"],                            lobs: ["D&O", "Cyber", "Excess Liability"],            commissionPct: 12, contingentEligible: false, ytdWrittenPremium:  4_800_000, ytdLossRatio: 0.54, contractStarted: "2023-04-01", contractRenewal: "2026-04-01", status: "Active",     contactEmail: "advisory@stonecourt.demo"    },
  { id: "ap-004", partnerName: "AmWest Wholesale",            partnerType: "Wholesale broker",  states: ["All 50"],                            lobs: ["Excess Liability", "Specialty"],               commissionPct: 10, contingentEligible: false, ytdWrittenPremium:  3_100_000, ytdLossRatio: 0.72, contractStarted: "2021-10-01", contractRenewal: "2026-10-01", status: "Active",     contactEmail: "submit@amwestwholesale.demo" },
  { id: "ap-005", partnerName: "Specialty Tower Group",       partnerType: "Wholesale broker",  states: ["TX", "GA", "FL", "CA"],              lobs: ["Excess Liability", "Umbrella"],                commissionPct: 10, contingentEligible: false, ytdWrittenPremium:  2_400_000, ytdLossRatio: 0.58, contractStarted: "2022-08-15", contractRenewal: "2026-08-15", status: "Active",     contactEmail: "newbiz@specialtytower.demo"  },
  { id: "ap-006", partnerName: "BlueLine Cyber MGA",          partnerType: "MGA",               states: ["All 50"],                            lobs: ["Cyber"],                                       commissionPct: 18, contingentEligible: true,  ytdWrittenPremium: 41_600_000, ytdLossRatio: 0.46, contractStarted: "2023-03-01", contractRenewal: "2028-03-01", status: "Active",     contactEmail: "submissions@bluelinecyber.demo" },
  { id: "ap-007", partnerName: "TrailMark Program",           partnerType: "MGA",               states: ["TN", "AR", "MS", "AL", "GA", "TX"],  lobs: ["Commercial Auto"],                             commissionPct: 17, contingentEligible: true,  ytdWrittenPremium: 28_900_000, ytdLossRatio: 0.78, contractStarted: "2022-07-15", contractRenewal: "2027-07-15", status: "Active",     contactEmail: "submissions@trailmarkprogram.demo" },
  { id: "ap-008", partnerName: "Ramos & Co.",                 partnerType: "Independent agent", states: ["TX"],                                lobs: ["Commercial Property", "BOP"],                  commissionPct: 12, contingentEligible: false, ytdWrittenPremium:    980_000, ytdLossRatio: 0.59, contractStarted: "2020-05-01", contractRenewal: "2026-05-01", status: "Active",     contactEmail: "ramos.co@demo" },
  { id: "ap-009", partnerName: "GreenLeaf Insurance Group",   partnerType: "Independent agent", states: ["OR", "WA"],                          lobs: ["Personal Auto", "Homeowners"],                 commissionPct: 12, contingentEligible: false, ytdWrittenPremium:    140_000, ytdLossRatio: 0.91, contractStarted: "2024-01-15", contractRenewal: "2026-01-15", status: "Suspended",  contactEmail: "ops@greenleaf.demo" },
  { id: "ap-010", partnerName: "First Choice Coverage",       partnerType: "Independent agent", states: ["AZ"],                                lobs: ["Personal Auto", "Homeowners"],                 commissionPct: 12, contingentEligible: false, ytdWrittenPremium:          0, ytdLossRatio: 0,    contractStarted: "2026-04-01", contractRenewal: "2027-04-01", status: "Pending",    contactEmail: "info@firstchoice.demo" },
];

/* ---------------- SERFF filings ---------------- */

export type FilingKind = "Rate" | "Rule" | "Form" | "Combined";
export type FilingStatus = "Draft" | "Submitted" | "Under Review" | "Public Comment" | "Approved" | "Disapproved" | "Withdrawn" | "Effective";

export type Filing = {
  id: string;             // SERFF tracking
  state: string;
  lob: string;
  kind: FilingKind;
  title: string;
  description: string;
  status: FilingStatus;
  daysInStatus: number;
  effectiveAt?: string;
  submittedAt: string;
  reviewer?: string;       // state DOI reviewer
  notes: string[];
};

export const FILINGS: Filing[] = [
  { id: "PCAS-2026-12100", state: "TX", lob: "Commercial Property", kind: "Rate",     title: "+4.2% statewide rate revision",                description: "Reflect updated CAT loads and inflation; sprinkler discount expanded.", status: "Approved",      daysInStatus: 3,  effectiveAt: "2026-06-01", submittedAt: "2026-02-12", reviewer: "TDI · J. Aguilar",   notes: ["Approved with revised effective date.", "DOI requested clarification on sprinkler discount eligibility — answered."] },
  { id: "PCAS-2026-12203", state: "OK", lob: "Workers' Comp",       kind: "Rate",     title: "Loss-cost multiplier 1.04",                    description: "Aligned to NCCI loss costs.",                                          status: "Effective",     daysInStatus: 25, effectiveAt: "2026-04-01", submittedAt: "2026-01-04", reviewer: "OK DOI",             notes: ["In force statewide."] },
  { id: "PCAS-2026-13088", state: "AZ", lob: "Homeowners",          kind: "Rate",     title: "+8.5% for wildfire zones",                     description: "Re-rate by wildfire zone (CoreLogic). Tier 4 expanded.",               status: "Public Comment",daysInStatus: 11, submittedAt: "2026-04-01", reviewer: "AZ DOI · L. Brooks", notes: ["Open for public comment until May 2."] },
  { id: "PCAS-2026-13412", state: "LA", lob: "Commercial Property", kind: "Combined", title: "Hurricane deductible + base rate",             description: "5% named-storm deductible + +6% base rate.",                            status: "Under Review",  daysInStatus: 32, submittedAt: "2026-03-08", reviewer: "LDI · M. Castille",  notes: ["DOI flagged: provide actuarial support for hurricane deductible thresholds.", "Response in progress."] },
  { id: "PCAS-2026-13880", state: "TX", lob: "Commercial Property", kind: "Form",     title: "CP-17-28 mold exclusion update",               description: "Adopted ISO 2026 form revision.",                                      status: "Submitted",     daysInStatus: 7,  submittedAt: "2026-04-18",                                   notes: [] },
  { id: "PCAS-2026-14001", state: "NM", lob: "Workers' Comp",       kind: "Rule",     title: "Schedule rating ±25% expansion",               description: "Allow underwriters wider discretionary modification.",                  status: "Disapproved",   daysInStatus: 12, submittedAt: "2026-02-20", reviewer: "NM PRC",             notes: ["Rejected — requires demonstration of statistical justification."] },
  { id: "PCAS-2026-14219", state: "AR", lob: "Commercial Auto",     kind: "Rate",     title: "Trucking class rerating +9.1%",                description: "Trucking-only with telematics discount.",                              status: "Draft",         daysInStatus: 4,  submittedAt: "2026-04-21",                                   notes: ["Internal actuarial review pending."] },
  { id: "PCAS-2025-10822", state: "TX", lob: "BOP",                 kind: "Rate",     title: "BOP base rate +5.5%",                          description: "BOP class 1-4 retreat from soft market.",                              status: "Withdrawn",     daysInStatus: 60, submittedAt: "2025-10-12", reviewer: "TDI",                notes: ["Withdrawn — pricing strategy revisited."] },
];

/* ---------------- Schedule P (loss development triangle) ---------------- */

/**
 * Cumulative paid loss + ALAE at the end of each development year,
 * by accident year. All figures in USD millions.
 */
export type TriangleRow = {
  accidentYear: number;
  /** index = development year (1..10) → cumulative paid M */
  paid: (number | null)[];
};

export const SCHEDULE_P_AUTO_LIABILITY: TriangleRow[] = [
  { accidentYear: 2017, paid: [21.4, 41.8, 56.2, 64.1, 68.6, 71.0, 72.5, 73.2, 73.6, 73.8] },
  { accidentYear: 2018, paid: [22.6, 44.1, 59.4, 67.7, 72.6, 75.2, 76.8, 77.6, 78.0,  null] },
  { accidentYear: 2019, paid: [25.1, 49.0, 65.7, 75.0, 80.6, 83.6, 85.4, 86.2,  null,  null] },
  { accidentYear: 2020, paid: [22.8, 44.5, 59.6, 68.0, 73.1, 76.0, 77.6,  null,  null,  null] },
  { accidentYear: 2021, paid: [27.0, 52.7, 70.6, 80.5, 86.4, 89.6,  null,  null,  null,  null] },
  { accidentYear: 2022, paid: [30.2, 58.9, 78.9, 89.9, 96.3,  null,  null,  null,  null,  null] },
  { accidentYear: 2023, paid: [32.6, 63.6, 85.2, 96.7,  null,  null,  null,  null,  null,  null] },
  { accidentYear: 2024, paid: [34.8, 67.9, 90.9,  null,  null,  null,  null,  null,  null,  null] },
  { accidentYear: 2025, paid: [37.4, 72.9,  null,  null,  null,  null,  null,  null,  null,  null] },
  { accidentYear: 2026, paid: [40.1,  null,  null,  null,  null,  null,  null,  null,  null,  null] },
];

/** age-to-age (link ratios) computed from the triangle. */
export function linkRatios(rows: TriangleRow[]): number[] {
  const ratios: number[] = [];
  for (let dev = 0; dev < 9; dev++) {
    let num = 0, den = 0;
    for (const r of rows) {
      const a = r.paid[dev];
      const b = r.paid[dev + 1];
      if (a !== null && b !== null && a > 0) { num += b; den += a; }
    }
    ratios.push(den > 0 ? num / den : NaN);
  }
  return ratios;
}
