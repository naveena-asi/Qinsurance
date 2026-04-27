/**
 * Cross-cutting data: org documents, service tickets, audit log,
 * reports, API keys, billing.
 */

/* ---------------- Org-wide documents ---------------- */

export type OrgDocCategory = "Policy" | "Filing" | "Treaty" | "Bordereaux" | "Audit Report" | "Contract" | "Internal Memo";
export type OrgDocOwner = "Underwriting" | "Claims" | "Compliance" | "Reinsurance" | "Distribution" | "Finance" | "Legal";

export type OrgDoc = {
  id: string;
  title: string;
  category: OrgDocCategory;
  owner: OrgDocOwner;
  size: string;
  uploadedAt: string;
  uploadedBy: string;
  shared: boolean;
};

export const ORG_DOCS: OrgDoc[] = [
  { id: "od-001", title: "Pinnacle 2026 Treaty Wording — CP Flow.pdf",     category: "Treaty",       owner: "Reinsurance", size: "3.2 MB", uploadedAt: "2026-01-04", uploadedBy: "M. Lin",       shared: true  },
  { id: "od-002", title: "Q1 2026 Bordereaux — All programs.xlsx",        category: "Bordereaux",   owner: "Reinsurance", size: "1.4 MB", uploadedAt: "2026-04-05", uploadedBy: "Operations",   shared: false },
  { id: "od-003", title: "TX Rate Filing PCAS-2026-12100 packet.pdf",      category: "Filing",       owner: "Compliance",  size: "812 KB", uploadedAt: "2026-02-12", uploadedBy: "Compliance",   shared: true  },
  { id: "od-004", title: "Sedgwick TPA Audit Report — Q1.pdf",            category: "Audit Report", owner: "Claims",      size: "2.1 MB", uploadedAt: "2026-04-18", uploadedBy: "L. Morales",   shared: false },
  { id: "od-005", title: "Munich Re Master Reinsurance Agreement.pdf",     category: "Contract",     owner: "Legal",       size: "4.8 MB", uploadedAt: "2025-12-22", uploadedBy: "Legal",        shared: false },
  { id: "od-006", title: "Cyber program UW Guidelines v3.2.pdf",           category: "Policy",       owner: "Underwriting",size: "640 KB", uploadedAt: "2026-03-08", uploadedBy: "P. Raman",     shared: true  },
  { id: "od-007", title: "Crawford TPA Corrective Action Plan.pdf",        category: "Internal Memo",owner: "Claims",      size: "412 KB", uploadedAt: "2026-04-22", uploadedBy: "L. Morales",   shared: false },
  { id: "od-008", title: "Producer agreement — Axis Commercial.pdf",       category: "Contract",     owner: "Distribution",size: "920 KB", uploadedAt: "2022-01-01", uploadedBy: "Legal",        shared: false },
  { id: "od-009", title: "BlueLine MGA program agreement.pdf",             category: "Contract",     owner: "Distribution",size: "1.8 MB", uploadedAt: "2023-03-01", uploadedBy: "Legal",        shared: false },
  { id: "od-010", title: "Q1 2026 Schedule P — Auto Liability.xlsx",       category: "Filing",       owner: "Finance",     size: "240 KB", uploadedAt: "2026-04-15", uploadedBy: "Actuarial",    shared: true  },
  { id: "od-011", title: "AZ Wildfire HO Rate Filing PCAS-2026-13088.pdf", category: "Filing",       owner: "Compliance",  size: "1.2 MB", uploadedAt: "2026-04-01", uploadedBy: "Compliance",   shared: true  },
  { id: "od-012", title: "Cession Simulator Output — Mar 2026.pdf",        category: "Internal Memo",owner: "Reinsurance", size: "320 KB", uploadedAt: "2026-03-31", uploadedBy: "Strategy",     shared: true  },
];

/* ---------------- Service tickets ---------------- */

export type TicketStatus = "Open" | "In Progress" | "Waiting on Customer" | "Resolved" | "Closed";
export type TicketPriority = "P1" | "P2" | "P3" | "P4";

export type Ticket = {
  id: string;
  subject: string;
  requester: string;
  requesterEmail: string;
  policyNumber?: string;
  category: "Billing" | "Coverage" | "Claim" | "Login / Access" | "Policy Change" | "Other";
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo: string;
  ageHours: number;
  slaHours: number;
  lastUpdate: string;
  preview: string;
};

export const TICKETS: Ticket[] = [
  { id: "T-44021", subject: "Can't log in to customer portal",                 requester: "Marlow & Finch Bookshop", requesterEmail: "ops@marlowfinch.demo",   policyNumber: "PC-2026-0482", category: "Login / Access", priority: "P2", status: "In Progress",        assignedTo: "J. Pak",       ageHours: 4,   slaHours: 24,  lastUpdate: "2026-04-25 09:14", preview: "Two attempts, password reset email never arrived. Rep checking deliverability." },
  { id: "T-44035", subject: "Claim CL-2026-44910 status",                      requester: "Veridian Robotics",       requesterEmail: "risk@veridian.demo",     policyNumber: "PC-2025-3622", category: "Claim",          priority: "P1", status: "Open",               assignedTo: "L. Morales",   ageHours: 1,   slaHours: 4,   lastUpdate: "2026-04-25 12:01", preview: "Wants ETA on coverage decision; attorney just retained." },
  { id: "T-44102", subject: "Wrong premium on Q2 invoice",                     requester: "Acme Coffee Roasters",    requesterEmail: "ap@acmeroasters.demo",   policyNumber: "PC-2025-1102", category: "Billing",        priority: "P3", status: "Waiting on Customer", assignedTo: "Billing Team", ageHours: 36,  slaHours: 48,  lastUpdate: "2026-04-23 17:40", preview: "Asked customer to confirm endorsement effective date; awaiting response." },
  { id: "T-44150", subject: "Add additional insured — vendor contract",        requester: "Tundra Logistics",        requesterEmail: "owner@tundralog.demo",   policyNumber: "PC-2025-2099", category: "Policy Change",  priority: "P3", status: "Open",               assignedTo: "Underwriting", ageHours: 8,   slaHours: 24,  lastUpdate: "2026-04-25 04:32", preview: "Routing to UW for endorsement quote." },
  { id: "T-44188", subject: "Coverage question — water damage",                requester: "Aspen Mountain Lodge",    requesterEmail: "r.kim@aspenlodge.demo",  policyNumber: "AC-2026-0044", category: "Coverage",       priority: "P2", status: "In Progress",        assignedTo: "P. Raman",     ageHours: 2,   slaHours: 24,  lastUpdate: "2026-04-25 11:05", preview: "Frozen-pipe burst overnight; wants to confirm coverage before formal claim." },
  { id: "T-44201", subject: "Refund overpayment Q1 2026",                      requester: "Highline Tech Studios",   requesterEmail: "j.singh@highlinetech.demo", policyNumber: "ST-2026-0211", category: "Billing",     priority: "P3", status: "Resolved",           assignedTo: "Billing Team", ageHours: 72,  slaHours: 48,  lastUpdate: "2026-04-22 14:22", preview: "Refund processed, ACH issued $1,840." },
  { id: "T-43891", subject: "Renewal offer review request",                    requester: "Skyline Coffee Co.",      requesterEmail: "d.wong@skylinecoffee.demo", policyNumber: "MM-2025-7711", category: "Other",       priority: "P4", status: "Closed",             assignedTo: "T. Martinez",  ageHours: 240, slaHours: 240, lastUpdate: "2026-04-15 10:00", preview: "Reviewed; broker re-marketing." },
];

/* ---------------- Audit log ---------------- */

export type AuditEvent = {
  id: string;
  at: string;            // ISO datetime
  actor: string;
  actorRole: "Admin" | "Underwriter" | "Adjuster" | "Broker" | "MGA" | "Reinsurer" | "Customer" | "System";
  action: "Login" | "Logout" | "Create" | "Update" | "Delete" | "Approve" | "Decline" | "Export" | "Share" | "API call";
  resource: string;       // type
  resourceId: string;
  detail: string;
  ip: string;
};

export const AUDIT_EVENTS: AuditEvent[] = [
  { id: "ev-1001", at: "2026-04-25T13:22:11Z", actor: "P. Raman",     actorRole: "Underwriter", action: "Approve",  resource: "Submission",     resourceId: "S-1042", detail: "Quoted Veridian Robotics Cyber at $28,500", ip: "10.0.4.21" },
  { id: "ev-1002", at: "2026-04-25T12:58:02Z", actor: "M. Lin",       actorRole: "Underwriter", action: "Update",   resource: "Endorsement",    resourceId: "End-2026-1108", detail: "Added second yard at Las Cruces NM", ip: "10.0.4.18" },
  { id: "ev-1003", at: "2026-04-25T12:14:48Z", actor: "L. Morales",   actorRole: "Adjuster",    action: "Approve",  resource: "Claim",          resourceId: "CL-2026-44910", detail: "Approved $78,000 for phishing claim", ip: "10.0.4.32" },
  { id: "ev-1004", at: "2026-04-25T11:42:00Z", actor: "T. Martinez",  actorRole: "Broker",      action: "Create",   resource: "Lead",           resourceId: "ld_seed_002", detail: "Captured Veridian Robotics", ip: "73.140.22.4" },
  { id: "ev-1005", at: "2026-04-25T10:11:31Z", actor: "S. Okafor",    actorRole: "Broker",      action: "Share",    resource: "COI",            resourceId: "coi-2026-0488", detail: "Issued ACORD 25 to Albuquerque Public Schools", ip: "73.140.22.5" },
  { id: "ev-1006", at: "2026-04-25T08:00:01Z", actor: "System",       actorRole: "System",      action: "Create",   resource: "Notification",   resourceId: "n-1", detail: "Claim CL-2026-44817 paid notification dispatched", ip: "—" },
  { id: "ev-1007", at: "2026-04-24T22:09:42Z", actor: "Compliance",   actorRole: "Admin",       action: "Export",   resource: "Filing",         resourceId: "PCAS-2026-13088", detail: "Exported AZ wildfire filing packet for DOI", ip: "10.0.7.4" },
  { id: "ev-1008", at: "2026-04-24T18:55:18Z", actor: "Strategy",     actorRole: "Admin",       action: "Update",   resource: "Program",        resourceId: "prg-trailmark-shorthaul", detail: "Set status to PAUSED", ip: "10.0.4.2" },
  { id: "ev-1009", at: "2026-04-24T15:33:09Z", actor: "demo@qinsurance.co", actorRole: "Admin", action: "Login",    resource: "Session",        resourceId: "—", detail: "Successful login from 73.140.22.4 (Chrome / macOS)", ip: "73.140.22.4" },
  { id: "ev-1010", at: "2026-04-24T14:08:55Z", actor: "Marlow & Finch Bookshop", actorRole: "Customer", action: "Create", resource: "Claim",   resourceId: "CL-2026-44817", detail: "Filed FNOL for hail loss", ip: "70.110.4.21" },
  { id: "ev-1011", at: "2026-04-24T11:00:00Z", actor: "API",          actorRole: "System",      action: "API call", resource: "Quote",          resourceId: "SUB-2026-09811", detail: "POST /quote — 200 OK in 412ms", ip: "10.0.0.1" },
  { id: "ev-1012", at: "2026-04-24T09:11:22Z", actor: "Akinova",      actorRole: "Reinsurer",   action: "Update",   resource: "Treaty",         resourceId: "TR-2026-CYB-QS", detail: "Updated cession schedule for Q2", ip: "—" },
  { id: "ev-1013", at: "2026-04-23T17:55:30Z", actor: "Operations",   actorRole: "Admin",       action: "Create",   resource: "Bordereaux",     resourceId: "brd-006", detail: "Drafted Apr 2026 bordereaux for Pet program", ip: "10.0.7.6" },
];

/* ---------------- Reports ---------------- */

export type ReportTemplate = {
  id: string;
  title: string;
  category: "Underwriting" | "Claims" | "Finance" | "Distribution" | "Reinsurance" | "Compliance";
  description: string;
  cadence: "On-demand" | "Daily" | "Weekly" | "Monthly" | "Quarterly";
  saved: boolean;            // saved by current user
  lastRun?: string;
};

export const REPORT_TEMPLATES: ReportTemplate[] = [
  { id: "rpt-001", title: "Loss ratio by LoB & state",          category: "Underwriting",  description: "Loss ratio decomposition with weighted averages.",                                                cadence: "Monthly",  saved: true,  lastRun: "2026-04-01" },
  { id: "rpt-002", title: "UW hit ratio by broker",             category: "Underwriting",  description: "Quoted-to-bound by appointed producer; identifies stale relationships.",                          cadence: "Weekly",   saved: true,  lastRun: "2026-04-22" },
  { id: "rpt-003", title: "Claim cycle time by adjuster",       category: "Claims",        description: "FNOL → close days, with severity bucketing.",                                                     cadence: "Weekly",   saved: false },
  { id: "rpt-004", title: "Reserve adequacy — Schedule P",      category: "Finance",       description: "Loss-development triangle with chain-ladder ultimate per LoB.",                                   cadence: "Quarterly",saved: true,  lastRun: "2026-04-15" },
  { id: "rpt-005", title: "Producer commission ledger",         category: "Distribution",  description: "YTD earned + paid + contingent for every appointed producer.",                                    cadence: "Monthly",  saved: true,  lastRun: "2026-04-01" },
  { id: "rpt-006", title: "Bordereaux reconciliation",          category: "Reinsurance",   description: "Per-program ceded premium / loss vs. carrier remittance.",                                         cadence: "Monthly",  saved: false },
  { id: "rpt-007", title: "SERFF filing status",                category: "Compliance",    description: "Open filings by state and DOI reviewer with days-in-status.",                                     cadence: "Weekly",   saved: false },
  { id: "rpt-008", title: "TPA performance scorecard",          category: "Claims",        description: "Sedgwick / Crawford / Snapsheet metrics: cycle time, reopen, litigation.",                       cadence: "Quarterly",saved: false },
  { id: "rpt-009", title: "Combined ratio runway",              category: "Finance",       description: "Net retained CR projection with reinsurance shift modelled.",                                     cadence: "Monthly",  saved: false },
  { id: "rpt-010", title: "Lead source ROI",                    category: "Distribution",  description: "Acquisition cost per source vs. bound premium and 12-month retention.",                          cadence: "Monthly",  saved: false },
];

/* ---------------- API keys & webhooks ---------------- */

export type ApiKey = {
  id: string;
  name: string;
  prefix: string;
  scope: ("read:policies" | "read:claims" | "write:claims" | "write:quotes" | "read:bordereaux")[];
  createdAt: string;
  lastUsedAt: string;
  active: boolean;
};

export const API_KEYS: ApiKey[] = [
  { id: "ak_001", name: "BlueLine quote-API integration",   prefix: "qi_live_BL_8a4f", scope: ["read:policies", "write:quotes"],          createdAt: "2024-01-15", lastUsedAt: "2026-04-25T11:00:00Z", active: true  },
  { id: "ak_002", name: "Snapsheet claims feed",             prefix: "qi_live_SN_44c1", scope: ["read:claims", "write:claims"],            createdAt: "2024-08-22", lastUsedAt: "2026-04-25T08:42:11Z", active: true  },
  { id: "ak_003", name: "Internal data warehouse ETL",       prefix: "qi_live_DW_91ee", scope: ["read:policies", "read:claims", "read:bordereaux"], createdAt: "2023-11-05", lastUsedAt: "2026-04-25T03:00:00Z", active: true  },
  { id: "ak_004", name: "Old broker portal (deprecated)",    prefix: "qi_live_OB_22ab", scope: ["read:policies"],                          createdAt: "2022-03-04", lastUsedAt: "2026-02-10T10:14:22Z", active: false },
];

export type Webhook = {
  id: string;
  url: string;
  events: ("policy.bound" | "claim.opened" | "claim.paid" | "endorsement.bound" | "renewal.offer.sent")[];
  active: boolean;
  failureRate: number;        // last 30 days
  lastDelivery: string;
};

export const WEBHOOKS: Webhook[] = [
  { id: "wh_001", url: "https://hooks.bluelinecyber.demo/qi/policy",      events: ["policy.bound", "endorsement.bound"], active: true,  failureRate: 0.4, lastDelivery: "2026-04-25T11:00:14Z" },
  { id: "wh_002", url: "https://snapsheet.demo/api/qi/claim-events",     events: ["claim.opened", "claim.paid"],         active: true,  failureRate: 1.8, lastDelivery: "2026-04-25T08:42:30Z" },
  { id: "wh_003", url: "https://hooks.partners.demo/legacy",             events: ["renewal.offer.sent"],                  active: false, failureRate: 22.4, lastDelivery: "2026-03-28T19:11:08Z" },
];

/* ---------------- Subscription billing ---------------- */

export type SubInvoice = {
  id: string;
  date: string;
  amount: number;
  status: "Paid" | "Open" | "Past Due";
  description: string;
};

export const SUB_INVOICES: SubInvoice[] = [
  { id: "INV-2026-04-001", date: "2026-04-01", amount: 1900, status: "Paid",     description: "Team plan · 50 seats · Apr 2026" },
  { id: "INV-2026-03-001", date: "2026-03-01", amount: 1900, status: "Paid",     description: "Team plan · 50 seats · Mar 2026" },
  { id: "INV-2026-02-001", date: "2026-02-01", amount: 1862, status: "Paid",     description: "Team plan · 49 seats · Feb 2026" },
  { id: "INV-2026-01-001", date: "2026-01-01", amount: 1862, status: "Paid",     description: "Team plan · 49 seats · Jan 2026" },
  { id: "INV-2025-12-001", date: "2025-12-01", amount: 1748, status: "Paid",     description: "Team plan · 46 seats · Dec 2025" },
];

export const USAGE_METRICS = {
  seatsUsed: 50,
  seatLimit: 60,
  exportsThisMonth: 412,
  exportsLimit: 1000,
  apiCallsToday: 14820,
  apiCallsLimit: 50000,
};
