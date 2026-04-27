/**
 * Wholesaler submission detail (per-market quotes) + customer billing /
 * endorsements / documents.
 */

import { WHOLESALE_SUBMISSIONS } from "./wholesaler-ops";

/* ---------------- Wholesaler submission detail (per-market quotes) ---------------- */

export type MarketQuote = {
  market: string;
  status: "Submitted" | "Quoted" | "Declined" | "Bound" | "No Response";
  premium?: number;
  limit?: number;
  retention?: number;        // SIR / deductible
  termsNotes?: string;
  daysOpen: number;
};

export type SubmissionDetail = {
  submissionId: string;       // matches WHOLESALE_SUBMISSIONS.id
  insuredOverview: string;
  riskNotes: string[];
  attachments: { name: string; size: string }[];
  quotes: MarketQuote[];
  retailerNotes: string[];
  diligentSearchAffidavit?: { signedAt: string; signer: string };
};

export const SUBMISSION_DETAILS: Record<string, SubmissionDetail> = {
  "WS-2041": {
    submissionId: "WS-2041",
    insuredOverview: "Iron Bay Manufacturing — 280-employee metal fabricator in Houston. $48M revenue, 12-acre yard, OSHA recordable rate 2.1.",
    riskNotes: [
      "Excess of $5M umbrella over primary GL/Auto/WC tower",
      "Robust safety program (full-time HSE manager)",
      "No claims > $250K in last 5 years",
      "ISO 9001 certified, weekly safety meetings",
    ],
    attachments: [
      { name: "ACORD 125 application.pdf", size: "284 KB" },
      { name: "5-year loss runs.xlsx",       size: "62 KB" },
      { name: "Safety program summary.pdf",  size: "1.4 MB" },
    ],
    quotes: [
      { market: "Lloyd's syndicate 1234", status: "Quoted",   premium: 240000, limit: 25_000_000, retention: 5_000_000, termsNotes: "Sublimit on hot work $5M", daysOpen: 4 },
      { market: "Summit Specialty",        status: "Quoted",   premium: 268000, limit: 25_000_000, retention: 5_000_000, termsNotes: "Cleaner terms, no hot-work sublimit", daysOpen: 5 },
      { market: "Berkshire Hathaway Re",   status: "Declined",                                                       termsNotes: "Outside class appetite", daysOpen: 3 },
      { market: "AIG Excess",              status: "Submitted",                                                                                            daysOpen: 1 },
    ],
    retailerNotes: ["Retailer wants Summit primary, Lloyd's excess. Awaiting AIG response by Fri.", "Insured wants binders by 5/1."],
    diligentSearchAffidavit: { signedAt: "2026-04-22", signer: "Jordan Rios, Surplus-lines Broker" },
  },
  "WS-2042": {
    submissionId: "WS-2042",
    insuredOverview: "Cascade Cannabis Co. — licensed CO cannabis manufacturer, $14M revenue, 60 employees.",
    riskNotes: [
      "State-licensed since 2018",
      "Cyber primary with $5M limit, $50K retention",
      "MFA + EDR on all endpoints; quarterly pen-tests",
      "Banking with cannabis-friendly credit union",
    ],
    attachments: [
      { name: "Cyber security questionnaire.pdf", size: "412 KB" },
      { name: "Pen-test report Q1 2026.pdf",      size: "2.1 MB" },
    ],
    quotes: [
      { market: "Summit Specialty",     status: "Quoted",     premium: 95000, limit: 5_000_000, retention: 50000, termsNotes: "Excludes wire-fraud > $250K",     daysOpen: 3 },
      { market: "BlueLine Cyber MGA",   status: "Quoted",     premium: 87500, limit: 5_000_000, retention: 25000, termsNotes: "Includes ransomware payment cov", daysOpen: 2 },
      { market: "At-Bay",               status: "Declined",                                                                                                       daysOpen: 4 },
    ],
    retailerNotes: ["BlueLine pricing is sharper. Retailer leaning that way."],
    diligentSearchAffidavit: { signedAt: "2026-04-23", signer: "Jordan Rios, Surplus-lines Broker" },
  },
  "WS-2043": {
    submissionId: "WS-2043",
    insuredOverview: "Pelican Ferry Co-op — 4-vessel inland passenger ferry on Mississippi.",
    riskNotes: ["Hull values $400K – $800K each", "USCG Subchapter T inspected", "P&I to $5M primary"],
    attachments: [{ name: "Vessel inspection records.pdf", size: "890 KB" }],
    quotes: [
      { market: "Harbor Indemnity", status: "Submitted", daysOpen: 1 },
    ],
    retailerNotes: ["Need diligent-search affidavit before quoting — sent template to retailer."],
  },
};

export function detailFor(id: string): SubmissionDetail | undefined {
  return SUBMISSION_DETAILS[id];
}

export function submissionMeta(id: string) {
  return WHOLESALE_SUBMISSIONS.find((s) => s.id === id);
}

/* ---------------- Customer billing ---------------- */

export type Invoice = {
  id: string;
  policyNumber: string;
  amount: number;
  dueDate: string;
  status: "Paid" | "Open" | "Overdue" | "Scheduled";
  paidAt?: string;
  method?: "ACH" | "Card" | "Check";
};

export const MY_INVOICES: Invoice[] = [
  { id: "inv-001", policyNumber: "PC-2026-0482", amount: 1155, dueDate: "2026-03-15", status: "Paid",      paidAt: "2026-03-15", method: "ACH" },
  { id: "inv-002", policyNumber: "PC-2026-0482", amount: 1155, dueDate: "2026-06-15", status: "Scheduled" },
  { id: "inv-003", policyNumber: "PC-2026-0482", amount: 1155, dueDate: "2026-09-15", status: "Scheduled" },
  { id: "inv-004", policyNumber: "PC-2026-0482", amount: 1155, dueDate: "2026-12-15", status: "Scheduled" },
  { id: "inv-005", policyNumber: "PC-2025-3622", amount: 7125, dueDate: "2026-06-01", status: "Open" },
  { id: "inv-006", policyNumber: "AT-2026-1140", amount: 2450, dueDate: "2026-05-01", status: "Open" },
  { id: "inv-007", policyNumber: "PC-2025-3622", amount: 7125, dueDate: "2026-03-01", status: "Paid",      paidAt: "2026-02-28", method: "ACH" },
];

export type AutoPaySetup = {
  policyNumber: string;
  enabled: boolean;
  method: "ACH" | "Card";
  last4: string;
};

export const AUTOPAY: AutoPaySetup[] = [
  { policyNumber: "PC-2026-0482", enabled: true,  method: "ACH",  last4: "4421" },
  { policyNumber: "PC-2025-3622", enabled: false, method: "Card", last4: "8852" },
  { policyNumber: "AT-2026-1140", enabled: false, method: "ACH",  last4: "—"    },
];

/* ---------------- Customer endorsements ---------------- */

export type CustomerEndorsementRequest = {
  id: string;
  policyNumber: string;
  type: "Add equipment" | "Add location" | "Increase limit" | "Add insured" | "Coverage change" | "Other";
  description: string;
  status: "Submitted" | "Reviewing" | "Approved" | "Bound" | "Declined";
  premiumImpact?: number;
  submittedAt: string;
  decidedAt?: string;
};

export const MY_ENDORSEMENTS: CustomerEndorsementRequest[] = [
  { id: "myend-001", policyNumber: "PC-2026-0482", type: "Add equipment",   description: "Add new espresso bar setup ($45k value)",       status: "Bound",    premiumImpact:    420, submittedAt: "2026-04-08", decidedAt: "2026-04-09" },
  { id: "myend-002", policyNumber: "PC-2026-0482", type: "Add location",    description: "Pop-up store at Pearl Brewery for summer",      status: "Reviewing", premiumImpact:   1800, submittedAt: "2026-04-22" },
  { id: "myend-003", policyNumber: "PC-2025-3622", type: "Increase limit",  description: "Raise cyber limit to $10M after Series C",      status: "Submitted", premiumImpact:  14200, submittedAt: "2026-04-24" },
  { id: "myend-004", policyNumber: "AT-2026-1140", type: "Add insured",     description: "Add subsidiary Riverside Dental Holdings",      status: "Approved",  premiumImpact:    320, submittedAt: "2026-04-15", decidedAt: "2026-04-18" },
];

/* ---------------- Customer documents ---------------- */

export type DocumentEntry = {
  id: string;
  policyNumber?: string;
  category: "Declarations Page" | "Policy Wording" | "Endorsement" | "COI" | "Invoice" | "Claim Letter" | "Renewal Offer";
  title: string;
  size: string;
  uploadedAt: string;
};

export const MY_DOCUMENTS: DocumentEntry[] = [
  { id: "doc-001", policyNumber: "PC-2026-0482", category: "Declarations Page", title: "PC-2026-0482-declarations.pdf",       size: "412 KB", uploadedAt: "2026-03-15" },
  { id: "doc-002", policyNumber: "PC-2026-0482", category: "Policy Wording",    title: "Commercial-Property-policy.pdf",       size: "2.4 MB", uploadedAt: "2026-03-15" },
  { id: "doc-003", policyNumber: "PC-2026-0482", category: "Endorsement",       title: "CP-17-28-mold-exclusion.pdf",          size: "62 KB",  uploadedAt: "2026-03-15" },
  { id: "doc-004", policyNumber: "PC-2026-0482", category: "Endorsement",       title: "End-2026-1101-add-equipment.pdf",      size: "98 KB",  uploadedAt: "2026-04-09" },
  { id: "doc-005", policyNumber: "PC-2026-0482", category: "Invoice",           title: "Q1-2026-installment.pdf",              size: "44 KB",  uploadedAt: "2026-03-15" },
  { id: "doc-006", policyNumber: "PC-2026-0482", category: "COI",               title: "COI-Alamo-Properties.pdf",             size: "112 KB", uploadedAt: "2026-03-13" },
  { id: "doc-007", policyNumber: "PC-2025-3622", category: "Declarations Page", title: "PC-2025-3622-declarations.pdf",        size: "388 KB", uploadedAt: "2025-12-01" },
  { id: "doc-008", policyNumber: "PC-2025-3622", category: "Claim Letter",      title: "CL-2026-44910-investigation-letter.pdf", size: "78 KB", uploadedAt: "2026-04-22" },
  { id: "doc-009", policyNumber: "PC-2025-3622", category: "Renewal Offer",     title: "PC-2025-3622-renewal-offer.pdf",       size: "201 KB", uploadedAt: "2026-09-30" },
  { id: "doc-010", policyNumber: "AT-2026-1140", category: "Declarations Page", title: "AT-2026-1140-declarations.pdf",        size: "346 KB", uploadedAt: "2026-02-01" },
];
