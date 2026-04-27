import type { LucideIcon } from "lucide-react";
import {
  Sparkles, ShieldCheck, FileText, Receipt, AlertTriangle,
  CreditCard, RefreshCcw, Layers,
} from "lucide-react";
import type { KPI, Tool, InsurtechExample } from "./components";

export type DataTable = {
  /** Column definitions in display order. `key` matches the row record key. */
  columns: { key: string; label: string }[];
  /** Each row is one record (e.g. one quote, one policy, one claim). */
  rows: Record<string, string>[];
};

export type LifecycleStage = {
  id: string;
  order: number;
  name: string;
  icon: LucideIcon;
  blurb: string;              // one-liner
  description: string;        // 2-3 sentences
  narration: string;          // caption shown during auto-play
  inputs: string[];
  outputs: string[];
  systems: Tool[];
  kpis: KPI[];
  dataTable: DataTable;
  fromComponentIds: string[];
  insurtech: InsurtechExample[];
};

export const STAGES: LifecycleStage[] = [
  {
    id: "acquire",
    order: 1,
    name: "Acquire",
    icon: Sparkles,
    blurb: "Leads, quotes, submitted apps.",
    description:
      "Turn marketing-qualified leads into bindable submissions. Channels include captive agents, independent agents, brokers, MGAs, wholesalers, direct (D2C), and embedded partners. Prefill + KYC runs in the background so quotes land in minutes.",
    narration: "Leads land from agents, brokers, direct, and embedded partners; prefilled and quoted in minutes.",
    inputs: [
      "Lead source + channel",
      "Prospect contact + demographics",
      "Risk address / ZIP / state",
      "Line of business + class code (commercial)",
      "Third-party prefill (MVR, CLUE, LexisNexis)",
    ],
    outputs: [
      "Submission ID",
      "Indicative / bindable quote",
      "Hit probability (model)",
      "Quote documentation for the agent",
    ],
    systems: [
      { name: "Salesforce FSC",        category: "CRM",              url: "https://salesforce.com" },
      { name: "HubSpot",               category: "CRM",              url: "https://hubspot.com" },
      { name: "Applied Epic",          category: "Distribution",     url: "https://appliedsystems.com" },
      { name: "AMS360",                category: "Distribution",     url: "https://www.vertafore.com" },
      { name: "LexisNexis RiskView",   category: "Data / 3rd-party", url: "https://risk.lexisnexis.com" },
      { name: "Guidewire Jutro",       category: "Core platform",    url: "https://guidewire.com" },
    ],
    kpis: [
      { name: "CAC",                definition: "Customer acquisition cost.", benchmark: "Personal: $70–$300 · Commercial: $400–$2k", source: "Insurtech Assoc." },
      { name: "Time-to-Quote",      definition: "Submission → quoted.",        benchmark: "Personal: <3 min · SMB: <24h",              source: "McKinsey digital UW" },
      { name: "Straight-Through %", definition: "Bound with no UW touch.",    benchmark: "Personal: >70% · SMB: >40%",                 source: "Celent" },
      { name: "Channel Mix %",      definition: "Share of premium by channel.",benchmark: "Personal: 60% direct · Commercial: 85% agent/broker", source: "Deloitte" },
    ],
    dataTable: {
      columns: [
        { key: "leadId",   label: "Lead ID" },
        { key: "source",   label: "Source" },
        { key: "channel",  label: "Channel" },
        { key: "zipState", label: "ZIP / State" },
        { key: "lobClass", label: "LoB / Class" },
        { key: "prospect", label: "Prospect type" },
      ],
      rows: [
        { leadId: "LD-2026-04-88421", source: "Applied Epic → Pinnacle portal", channel: "Independent agent", zipState: "78205 / TX", lobClass: "Commercial Property / 12842", prospect: "New (no prior policy)" },
        { leadId: "LD-2026-04-88422", source: "Direct (web)",                    channel: "D2C",               zipState: "30303 / GA", lobClass: "Personal Auto / PPA",          prospect: "Returning (lapsed 14 mo)" },
        { leadId: "LD-2026-04-88423", source: "Bold Penguin → wholesaler",       channel: "MGA · wholesale",   zipState: "90015 / CA", lobClass: "E&S Property / 14211",         prospect: "New" },
        { leadId: "LD-2026-04-88424", source: "Carvana embedded checkout",        channel: "Embedded",          zipState: "60601 / IL", lobClass: "Personal Auto / PPA",          prospect: "New (purchase trigger)" },
      ],
    },
    fromComponentIds: ["marketing-distribution", "customer-acquisition"],
    insurtech: [
      { name: "Bold Penguin", role: "Commercial lead routing", url: "https://boldpenguin.com" },
      { name: "EverQuote",    role: "Personal quote aggregator", url: "https://everquote.com" },
      { name: "Sure",         role: "Embedded distribution",   url: "https://sureapp.com" },
    ],
  },
  {
    id: "underwrite",
    order: 2,
    name: "Underwrite",
    icon: ShieldCheck,
    blurb: "Select, price, and bind risk.",
    description:
      "Apply rating plans, ML risk models, and underwriter judgment to accept, refer, price, or decline risk. Decide primary pricing, treaty cession, and facultative placements in one pass.",
    narration: "AI + rules + underwriter judgment combine to select, price, and refer risk.",
    inputs: [
      "Application + supporting docs",
      "CAT scores (wind, hail, flood, wildfire)",
      "Prior losses (CLUE, internal)",
      "Credit / payment history",
      "Rating factors + territorial relativities",
    ],
    outputs: [
      "Risk score (0–100)",
      "Accept / refer / decline",
      "Final premium + deductible options",
      "Endorsements (e.g. mold exclusion)",
      "Treaty / facultative flag",
    ],
    systems: [
      { name: "Guidewire PolicyCenter", category: "Core platform",    url: "https://guidewire.com" },
      { name: "Duck Creek Policy",      category: "Core platform",    url: "https://duckcreek.com" },
      { name: "Majesco P&C Policy",     category: "Core platform",    url: "https://majesco.com" },
      { name: "Verisk LightSpeed",      category: "Data / 3rd-party", url: "https://verisk.com" },
      { name: "Akur8",                  category: "Analytics",        url: "https://akur8.com" },
    ],
    kpis: [
      { name: "Hit Ratio",           definition: "Quotes bound / quoted.",     benchmark: "Commercial: 15–30%",   source: "AM Best" },
      { name: "UW Expense Ratio",    definition: "UW expense / NWP.",          benchmark: "8–12%",                source: "NAIC IEE" },
      { name: "Decline Rate",        definition: "Declines / submitted.",      benchmark: "20–35% commercial",    source: "Swiss Re" },
      { name: "Target Loss Ratio",   definition: "Incurred loss / EP target.", benchmark: "55–65%",               source: "AM Best" },
    ],
    dataTable: {
      columns: [
        { key: "submissionId", label: "Submission" },
        { key: "score",        label: "Risk score" },
        { key: "factors",      label: "Rating factors" },
        { key: "decision",     label: "Decision" },
        { key: "price",        label: "Price band" },
        { key: "ceded",        label: "Ceded share" },
      ],
      rows: [
        { submissionId: "SUB-CP-91024", score: "82 / 100", factors: "COPE · CAT zone 4 · sprinklered",      decision: "Accept",            price: "$4,620 / yr",  ceded: "45% to flow treaty" },
        { submissionId: "SUB-CY-44021", score: "64 / 100", factors: "Cyber · 250 EE · MFA partial",          decision: "Refer (sr. UW)",   price: "$18,200 / yr", ceded: "30% to fac" },
        { submissionId: "SUB-PA-19887", score: "41 / 100", factors: "Auto · 3 prior at-fault · DUI 2024",    decision: "Decline",           price: "—",            ceded: "—" },
        { submissionId: "SUB-WC-77310", score: "88 / 100", factors: "WC · NAICS 5413 · low-haz",             decision: "Accept",            price: "$7,940 / yr",  ceded: "15% to surplus" },
      ],
    },
    fromComponentIds: ["underwriting", "product-development"],
    insurtech: [
      { name: "Cytora",  role: "AI commercial risk digitisation", url: "https://cytora.com" },
      { name: "At-Bay",  role: "AI cyber UW",                     url: "https://www.at-bay.com" },
      { name: "Planck",  role: "SMB risk data on demand",         url: "https://planckdata.com" },
    ],
  },
  {
    id: "issue",
    order: 3,
    name: "Issue & Administer",
    icon: FileText,
    blurb: "Bind, issue, and service.",
    description:
      "Issue the policy, deliver declarations and forms, manage mid-term endorsements and cancellations, and keep the system of record clean across renewals.",
    narration: "Bind, issue, service mid-term endorsements; keep the system-of-record clean.",
    inputs: [
      "Bound application",
      "Forms (ISO / state-specific)",
      "Bind authority rules (carrier vs. MGA)",
      "State filings + compliance data",
    ],
    outputs: [
      "Policy number",
      "Declarations page (PDF)",
      "Form schedule + endorsements",
      "Certificates of insurance (commercial)",
    ],
    systems: [
      { name: "Guidewire PolicyCenter", category: "Core platform", url: "https://guidewire.com" },
      { name: "Duck Creek Policy",      category: "Core platform", url: "https://duckcreek.com" },
      { name: "Majesco P&C Policy",     category: "Core platform", url: "https://majesco.com" },
      { name: "ISO DocCenter",          category: "Core platform", url: "https://verisk.com" },
      { name: "Socotra",                category: "Core platform", url: "https://socotra.com" },
    ],
    kpis: [
      { name: "Endorsement Turnaround", definition: "Submit → effective.",              benchmark: "<2 business days", source: "Internal SLA" },
      { name: "Policy Accuracy %",      definition: "Policies without defects.",        benchmark: ">98%",             source: "Celent" },
      { name: "Policies In Force",      definition: "Active count of policies.",        benchmark: "LoB-dependent",     source: "Internal" },
    ],
    dataTable: {
      columns: [
        { key: "policy",       label: "Policy #" },
        { key: "lob",          label: "LoB" },
        { key: "effective",    label: "Effective" },
        { key: "limits",       label: "Coverage limits" },
        { key: "endorsements", label: "Endorsements" },
      ],
      rows: [
        { policy: "PC-2026-0482",  lob: "Commercial Property", effective: "Mar 15, 2026 → Mar 15, 2027", limits: "Building $640k · BI $120k",       endorsements: "CP-00-10, CP-00-90, CP-17-28" },
        { policy: "PA-2026-19774", lob: "Personal Auto",       effective: "Apr 02, 2026 → Apr 02, 2027", limits: "BI/PD 100/300/100 · Comp $500 ded", endorsements: "PP-03-06, PP-13-13" },
        { policy: "WC-2026-00831", lob: "Workers Comp",        effective: "Mar 22, 2026 → Mar 22, 2027", limits: "$1M / $1M / $1M EL · NAICS 5413",   endorsements: "WC-00-04-22, WC-04-03-01" },
        { policy: "CY-2026-04417", lob: "Cyber",               effective: "Mar 30, 2026 → Mar 30, 2027", limits: "Cyber $5M agg · BIPD $1M",         endorsements: "CY-00-01, CY-04-12" },
      ],
    },
    fromComponentIds: ["policy-administration"],
    insurtech: [
      { name: "Socotra", role: "Modern core platform", url: "https://socotra.com" },
      { name: "EIS Group", role: "Cloud core",        url: "https://eisgroup.com" },
    ],
  },
  {
    id: "bill",
    order: 4,
    name: "Bill & Collect",
    icon: Receipt,
    blurb: "Invoice, collect, reconcile.",
    description:
      "Generate invoices on the right schedule (direct bill, agency bill, premium finance), collect on time, reconcile to the general ledger, and disburse commissions with minimal leakage.",
    narration: "Invoice on the right schedule. Collect on time. Reconcile to the GL.",
    inputs: [
      "Billing plan (direct / agency / finance)",
      "Payment method (ACH / card / check)",
      "Installment schedule",
    ],
    outputs: [
      "Invoice documents",
      "Payment postings",
      "NSF / non-pay events",
      "Commission disbursements",
    ],
    systems: [
      { name: "Guidewire BillingCenter", category: "Billing", url: "https://guidewire.com" },
      { name: "Duck Creek Billing",       category: "Billing", url: "https://duckcreek.com" },
      { name: "OneShield Billing",        category: "Billing", url: "https://oneshield.com" },
      { name: "One Inc",                  category: "Billing", url: "https://oneinc.com" },
      { name: "Stripe",                   category: "Billing", url: "https://stripe.com" },
    ],
    kpis: [
      { name: "DSO",               definition: "Days Sales Outstanding.",       benchmark: "25–40 days", source: "Celent" },
      { name: "On-time Payment %", definition: "Invoices paid by due date.",    benchmark: ">90%",       source: "AM Best" },
      { name: "NSF Rate",          definition: "Failed payment attempts.",      benchmark: "<2% personal", source: "ACH benchmarks" },
      { name: "Billing Leakage",   definition: "Uncollected vs. billed.",       benchmark: "<1%",         source: "Internal finance" },
    ],
    dataTable: {
      columns: [
        { key: "policy",       label: "Policy #" },
        { key: "premiumTerm",  label: "Premium / term" },
        { key: "installments", label: "Installments" },
        { key: "method",       label: "Method" },
        { key: "nextInvoice",  label: "Next invoice" },
        { key: "status",       label: "Status" },
      ],
      rows: [
        { policy: "PC-2026-0482",  premiumTerm: "$4,620 / year",  installments: "4 × $1,155 quarterly",  method: "ACH (connected bank)",     nextInvoice: "Jun 15, 2026", status: "Current" },
        { policy: "PA-2026-19774", premiumTerm: "$1,820 / 6-mo",  installments: "6 × $303.34 monthly",   method: "Card (Visa •8842)",        nextInvoice: "May 02, 2026", status: "Current" },
        { policy: "CY-2026-04417", premiumTerm: "$18,200 / year", installments: "Premium finance — IPFS", method: "Finance ACH",               nextInvoice: "Apr 30, 2026", status: "Financed" },
        { policy: "WC-2026-00831", premiumTerm: "$7,940 / year",  installments: "Annual",                method: "ACH",                       nextInvoice: "Mar 22, 2027", status: "Paid in full" },
      ],
    },
    fromComponentIds: ["billing-collections"],
    insurtech: [
      { name: "Ascend", role: "Payments + premium finance", url: "https://useascend.com" },
    ],
  },
  {
    id: "claims",
    order: 5,
    name: "Claims",
    icon: AlertTriangle,
    blurb: "FNOL → adjudicate → reserve → pay.",
    description:
      "First Notice of Loss through triage, coverage verification, reserving, adjudication, and settlement. The single largest cost line and the moment of truth with the customer.",
    narration: "FNOL → triage → coverage → reserve → adjudicate → pay or deny. The moment of truth.",
    inputs: [
      "FNOL (digital, phone, agent)",
      "Supporting docs + photos + telematics",
      "SIU / fraud flags",
      "Coverage + limits from policy admin",
    ],
    outputs: [
      "Claim number",
      "Initial + subsequent reserves",
      "Coverage / denial decision",
      "Payment authorisation",
    ],
    systems: [
      { name: "Guidewire ClaimCenter", category: "Claims",           url: "https://guidewire.com" },
      { name: "Duck Creek Claims",     category: "Claims",           url: "https://duckcreek.com" },
      { name: "Snapsheet",             category: "Claims",           url: "https://snapsheetclaims.com" },
      { name: "Tractable",             category: "Claims",           url: "https://tractable.ai" },
      { name: "Shift Technology",      category: "Data / 3rd-party", url: "https://shift-technology.com" },
    ],
    kpis: [
      { name: "Cycle Time (auto PD)",    definition: "FNOL → close (personal auto phys dmg).", benchmark: "10–20 days",       source: "J.D. Power" },
      { name: "LAE Ratio",               definition: "Loss adj expense / EP.",                 benchmark: "10–14%",           source: "NAIC IEE" },
      { name: "First-Contact Resolution",definition: "Closed on first touch.",                 benchmark: ">35% personal auto", source: "Celent" },
      { name: "Severity",                definition: "Avg paid per claim.",                     benchmark: "Auto: $5k–$8k phys dmg", source: "AM Best" },
      { name: "Claim Leakage %",         definition: "Overpayment vs. optimal.",               benchmark: "<3%",              source: "McKinsey" },
    ],
    dataTable: {
      columns: [
        { key: "claim",    label: "Claim #" },
        { key: "policy",   label: "Policy #" },
        { key: "loss",     label: "Loss type" },
        { key: "reserve",  label: "Initial reserve" },
        { key: "fraud",    label: "Fraud score (Shift)" },
        { key: "severity", label: "AI severity (Tractable)" },
        { key: "status",   label: "Status" },
      ],
      rows: [
        { claim: "CL-2026-44817", policy: "PC-2026-0482",  loss: "Hail — roof damage",          reserve: "$26,500",  fraud: "0.04",                severity: "Moderate",        status: "Open · adjuster assigned" },
        { claim: "CL-2026-44912", policy: "PA-2026-19774", loss: "Auto — rear-end collision",   reserve: "$8,400",   fraud: "0.02",                severity: "Minor",           status: "Open · estimate received" },
        { claim: "CL-2026-45003", policy: "WC-2026-00831", loss: "WC — lifting injury L4-L5",   reserve: "$42,000",  fraud: "0.18 · review",       severity: "N/A (medical)",   status: "Open · medical-only" },
        { claim: "CL-2026-45117", policy: "CY-2026-04417", loss: "Cyber — BEC wire fraud",      reserve: "$215,000", fraud: "0.31 · SIU referred", severity: "N/A",             status: "Open · SIU + forensic" },
      ],
    },
    fromComponentIds: ["claims-management"],
    insurtech: [
      { name: "Tractable",  role: "AI damage appraisal",   url: "https://tractable.ai" },
      { name: "Snapsheet",  role: "Virtual claims mgmt",   url: "https://snapsheetclaims.com" },
      { name: "Shift Technology", role: "Fraud detection", url: "https://shift-technology.com" },
      { name: "Hi Marley",   role: "SMS-based claims UX",  url: "https://himarley.com" },
    ],
  },
  {
    id: "payments",
    order: 6,
    name: "Payments",
    icon: CreditCard,
    blurb: "Indemnity, subrogation, salvage.",
    description:
      "Disburse indemnity and LAE, pursue subrogation against at-fault parties, and sell salvage to offset loss. Digital payment rails and vendor-direct payments are the norm.",
    narration: "Pay indemnity and LAE; pursue subrogation and salvage to offset loss.",
    inputs: [
      "Approved claim payment",
      "Subrogation target + coverage",
      "Salvage asset + marketplace",
    ],
    outputs: [
      "Indemnity payment (ACH / check / digital wallet)",
      "Vendor / network payment",
      "Subrogation recovery",
      "Salvage proceeds",
      "1099 tax reporting",
    ],
    systems: [
      { name: "One Inc",  category: "Billing",          url: "https://oneinc.com" },
      { name: "VPay",     category: "Billing",          url: "https://vpayusa.com" },
      { name: "Copart",   category: "Data / 3rd-party", url: "https://copart.com" },
      { name: "IAA",      category: "Data / 3rd-party", url: "https://iaai.com" },
    ],
    kpis: [
      { name: "Indemnity SLA",         definition: "Approved → paid.",            benchmark: "<48 hours",    source: "Internal SLA" },
      { name: "Subrogation Recovery %",definition: "Recovered / subrogatable.",    benchmark: "15–25%",       source: "Arbitration Forums" },
      { name: "Salvage Yield %",       definition: "Recovery vs. book value.",    benchmark: "20–35% auto",  source: "Copart / IAA" },
      { name: "Digital Payment %",     definition: "% paid electronically.",      benchmark: ">70%",         source: "VPay benchmarks" },
    ],
    dataTable: {
      columns: [
        { key: "claim",  label: "Claim #" },
        { key: "payee",  label: "Payee" },
        { key: "amount", label: "Amount" },
        { key: "method", label: "Method" },
        { key: "subro",  label: "Subrogation" },
        { key: "salvage",label: "Salvage" },
      ],
      rows: [
        { claim: "CL-2026-44817", payee: "Insured + roofer (vendor direct)", amount: "$22,840 (net $1k ded)",  method: "ACH + vendor-direct", subro: "None (weather event)",          salvage: "N/A" },
        { claim: "CL-2026-44912", payee: "Insured (auto)",                    amount: "$7,400 (net $1k ded)",   method: "Digital wallet — Zelle", subro: "$4,950 from at-fault carrier", salvage: "$1,820 (Copart)" },
        { claim: "CL-2026-45003", payee: "Treating provider (WC)",            amount: "$38,200",                method: "Vendor ACH",          subro: "None",                          salvage: "N/A" },
        { claim: "CL-2026-45117", payee: "Insured (cyber)",                   amount: "$214,000 (net $1k ded)", method: "Wire",                subro: "Pending — FBI IC3 referral",   salvage: "N/A" },
      ],
    },
    fromComponentIds: ["payments"],
    insurtech: [
      { name: "Hi Marley", role: "SMS-based settlement UX", url: "https://himarley.com" },
      { name: "Slide",     role: "Modern claims payments",  url: "https://slide.com" },
    ],
  },
  {
    id: "renew",
    order: 7,
    name: "Renew / Retain",
    icon: RefreshCcw,
    blurb: "Reprice, retain, cross-sell.",
    description:
      "Reprice with loss experience and portfolio signals, set retention targets, fight non-renewal, and cross-sell adjacent products — without burning the book through over-pricing.",
    narration: "Reprice with loss experience + portfolio signals; send the right renewal at the right time.",
    inputs: [
      "Expiring policy terms",
      "Claims history + loss development",
      "Competitor quote intelligence",
      "Retention model (stay probability)",
    ],
    outputs: [
      "Renewal offer + price change",
      "Non-renewal notices",
      "Cross-sell / uplift opportunities",
      "Agent-portal renewal package",
    ],
    systems: [
      { name: "Guidewire PolicyCenter", category: "Core platform", url: "https://guidewire.com" },
      { name: "Snowflake",              category: "Analytics",     url: "https://snowflake.com" },
      { name: "Akur8",                  category: "Analytics",     url: "https://akur8.com" },
    ],
    kpis: [
      { name: "Retention Rate",        definition: "Renewed / up for renewal.", benchmark: "Personal auto: 85% · SMB: 80%", source: "J.D. Power" },
      { name: "Renewal Price Δ",       definition: "Avg renewal premium change.", benchmark: "+3% to +8% hard market",       source: "AM Best" },
      { name: "Cross-sell Attach",     definition: "Additional product on renewal.", benchmark: "10–25% personal",             source: "Celent" },
      { name: "Non-renewal Count",     definition: "Policies non-renewed by carrier.", benchmark: "Portfolio-dependent",     source: "Internal" },
    ],
    dataTable: {
      columns: [
        { key: "policy",      label: "Policy #" },
        { key: "prior",       label: "Prior premium" },
        { key: "renewal",     label: "Renewal premium" },
        { key: "retention",   label: "Retention prob" },
        { key: "decision",    label: "Carrier decision" },
        { key: "reasons",     label: "Drivers" },
      ],
      rows: [
        { policy: "PC-2026-0482",  prior: "$4,620",  renewal: "$4,815 (+4.2%)",  retention: "92%", decision: "Renew",                reasons: "Hail zone 4 reweight · 1 claim" },
        { policy: "PA-2026-19774", prior: "$1,820",  renewal: "$1,902 (+4.5%)",  retention: "88%", decision: "Renew",                reasons: "Clean · competitor undercut risk" },
        { policy: "CY-2026-04417", prior: "$18,200", renewal: "$24,750 (+36%)",  retention: "41%", decision: "Renew with conditions", reasons: "MFA control loss · 1 cyber claim" },
        { policy: "WC-2026-00831", prior: "$7,940",  renewal: "$8,016 (+1.0%)",  retention: "96%", decision: "Renew",                reasons: "Multi-year · stable WC class" },
      ],
    },
    fromComponentIds: ["customer-service", "performance-management"],
    insurtech: [
      { name: "Quantee",    role: "Pricing monitoring",     url: "https://quantee.com" },
      { name: "Carpe Data", role: "Alt-data enrichment",   url: "https://carpe.io" },
    ],
  },
  {
    id: "reinsurance",
    order: 8,
    name: "Reinsurance",
    icon: Layers,
    blurb: "Cede, retro, recover.",
    description:
      "Cede risk via treaty (quota share, surplus, excess of loss), facultative for one-off risks, and flow for programs. Track recoveries against losses. Free up capital and manage CAT exposure.",
    narration: "Cede risk through treaty, facultative, and flow. Recover against losses. Free up capital.",
    inputs: [
      "Portfolio by LoB + state + CAT zone",
      "Treaty terms (share, retention, limits)",
      "Facultative risk lists",
      "Triggering claims",
    ],
    outputs: [
      "Ceded premium",
      "Ceded loss",
      "Recoveries",
      "Cession agreements + retro layers",
    ],
    systems: [
      { name: "SAP FS-RI",                  category: "Core platform",    url: "https://sap.com" },
      { name: "Sapiens ReinsuranceMaster",  category: "Core platform",    url: "https://sapiens.com" },
      { name: "Guy Carpenter GC Analytics", category: "Analytics",        url: "https://guycarp.com" },
    ],
    kpis: [
      { name: "Cession %",              definition: "Ceded / gross premium.",        benchmark: "Personal: 5–15% · CAT-heavy: 30–60%", source: "AM Best" },
      { name: "Net Retained Loss Ratio",definition: "Net loss / net EP.",             benchmark: "Carrier-dependent",                     source: "AM Best" },
      { name: "Treaty Penetration",     definition: "% of book in treaty vs. fac.",   benchmark: "Most flow + treaty; fac for outliers", source: "Swiss Re" },
      { name: "Recovery Lag",           definition: "Claim paid → re-recovery.",      benchmark: "30–90 days",                            source: "Internal" },
    ],
    dataTable: {
      columns: [
        { key: "treaty",     label: "Treaty / contract" },
        { key: "type",       label: "Type" },
        { key: "share",      label: "Share / attachment" },
        { key: "policy",     label: "Underlying policy" },
        { key: "cededPrem",  label: "Ceded premium" },
        { key: "cededLoss",  label: "Ceded loss" },
      ],
      rows: [
        { treaty: "Pinnacle-MR-2026-CP-FLOW",         type: "Quota share (flow)", share: "45% pro-rata",   policy: "PC-2026-0482",  cededPrem: "$2,079", cededLoss: "$10,278 on CL-2026-44817" },
        { treaty: "Pinnacle-Munich-2026-PA-QS",        type: "Quota share",        share: "25% pro-rata",   policy: "PA-2026-19774", cededPrem: "$455",   cededLoss: "$1,850 on CL-2026-44912" },
        { treaty: "Pinnacle-SwissRe-2026-CYBER-XOL",   type: "Excess of loss",     share: "$5M xs $5M",     policy: "CY-2026-04417", cededPrem: "$5,460", cededLoss: "$0 (below attach)" },
        { treaty: "Pinnacle-Hannover-2026-WC-FAC",     type: "Facultative",        share: "30% fac",        policy: "WC-2026-00831", cededPrem: "$2,382", cededLoss: "$11,460 on CL-2026-45003" },
      ],
    },
    fromComponentIds: ["performance-management", "product-development"],
    insurtech: [
      { name: "Akinova",   role: "Reinsurance marketplace",    url: "https://akinova.com" },
      { name: "Ledger Investing", role: "Securitised reinsurance", url: "https://ledgerinvesting.com" },
    ],
  },
];

export function stageById(id: string) {
  return STAGES.find((s) => s.id === id);
}
