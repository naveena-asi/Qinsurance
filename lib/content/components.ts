import type { BandKey } from "@/lib/tokens";
import type { LucideIcon } from "lucide-react";
import {
  LineChart, PackageSearch, Megaphone, UserPlus, ShieldCheck, FileText,
  Receipt, AlertTriangle, CreditCard, Headphones, TrendingUp,
} from "lucide-react";

export type KPI = {
  name: string;
  definition: string;
  benchmark: string;
  source: string;
};

export type Tool = {
  name: string;
  category: "Core platform" | "Data / 3rd-party" | "CRM" | "Analytics" | "Claims" | "Billing" | "Distribution";
  url: string;
};

export type InsurtechExample = {
  name: string;
  role: string;
  url: string;
};

export type ValueChainComponent = {
  id: string;
  order: number;
  name: string;
  band: BandKey;
  icon: LucideIcon;
  blurb: string;
  description: string;
  activities: string[];
  kpis: KPI[];
  tools: Tool[];
  insurtech: InsurtechExample[];
  mapsToStageId: string;
};

export const COMPONENTS: ValueChainComponent[] = [
  {
    id: "market-research",
    order: 1,
    name: "Market Research & Analysis",
    band: "presale",
    icon: LineChart,
    blurb: "Segment, size, and signal.",
    description:
      "Understand market size, segment demand, regulatory shifts, and competitor moves to inform which LoBs to lean into and which to trim.",
    activities: [
      "Market sizing and TAM analysis (NAIC statutory data, state DOI filings)",
      "Segment identification (SMB cyber, ride-share, EV home, etc.)",
      "Competitive benchmarking (filings, rate actions, expense ratios)",
      "Signal detection (social inflation, climate, regulatory)",
      "Strategic planning and LoB roadmap input",
    ],
    kpis: [
      { name: "Addressable Market $",  definition: "US premium in target segment.", benchmark: "$5B–$25B per segment typical", source: "NAIC / AM Best" },
      { name: "Competitor Density",   definition: "Carriers writing target risk.",  benchmark: "10–50 active",                source: "S&P Capital IQ" },
      { name: "Segment CAGR",         definition: "5-yr premium growth.",            benchmark: ">6% = attractive",            source: "Swiss Re sigma" },
    ],
    tools: [
      { name: "S&P Capital IQ Pro", category: "Data / 3rd-party", url: "https://www.spglobal.com" },
      { name: "AM Best",            category: "Data / 3rd-party", url: "https://www.ambest.com" },
      { name: "NAIC InfoPro",       category: "Data / 3rd-party", url: "https://content.naic.org" },
      { name: "Snowflake",          category: "Analytics",        url: "https://www.snowflake.com" },
    ],
    insurtech: [
      { name: "CyberCube",      role: "Cyber market intelligence",   url: "https://cybcube.com" },
      { name: "Gradient AI",    role: "Risk intelligence & signals", url: "https://gradientai.com" },
    ],
    mapsToStageId: "acquire",
  },
  {
    id: "product-development",
    order: 2,
    name: "Product Development",
    band: "presale",
    icon: PackageSearch,
    blurb: "Coverage forms + filings.",
    description:
      "Build coverage forms, endorsements, and rating plans. Draft filings, navigate state DOI approvals, and test pilot products before rollout.",
    activities: [
      "Coverage form and endorsement drafting",
      "Rate / rule / form filings (ISO, state-specific)",
      "Actuarial pricing and loss cost modelling",
      "Pilot LoB launches and sunsetting legacy forms",
      "Reinsurance terms baked into product economics",
    ],
    kpis: [
      { name: "Filing Cycle Time",     definition: "Days from draft to DOI approval.", benchmark: "60–120 days",           source: "SERFF" },
      { name: "Pricing Adequacy",      definition: "Rate vs. expected loss cost.",      benchmark: "95–105%",               source: "Internal actuarial" },
      { name: "New Product Hit Rate",  definition: "Pilots that reach scale.",           benchmark: "~30% succeed",          source: "McKinsey P&C survey" },
    ],
    tools: [
      { name: "ISO ERC",        category: "Data / 3rd-party", url: "https://www.verisk.com" },
      { name: "SERFF",          category: "Core platform",    url: "https://www.serff.com" },
      { name: "Milliman MG-ALFA", category: "Analytics",      url: "https://milliman.com" },
    ],
    insurtech: [
      { name: "Ladder",  role: "Dynamic life product structure", url: "https://www.ladderlife.com" },
      { name: "Bold Penguin", role: "Commercial product catalogue", url: "https://boldpenguin.com" },
    ],
    mapsToStageId: "underwrite",
  },
  {
    id: "marketing-distribution",
    order: 3,
    name: "Marketing & Distribution",
    band: "presale",
    icon: Megaphone,
    blurb: "Agents, brokers, direct, digital.",
    description:
      "Multi-channel distribution across independent agents, captive, MGAs, wholesalers, direct-to-consumer, and embedded / partner channels.",
    activities: [
      "Agent / broker appointment and management",
      "MGA and program partnerships",
      "Digital lead acquisition (SEM, affiliate, embedded)",
      "Marketing spend allocation across channels",
      "Commission scheme and bonus structure design",
    ],
    kpis: [
      { name: "CAC",                 definition: "Customer acquisition cost.",       benchmark: "Personal: $70–$300 · Commercial: $400–$2k", source: "Insurtech Assoc." },
      { name: "Channel Mix %",       definition: "Share by channel.",                 benchmark: "Personal: 60% direct · Commercial: 85% agent/broker", source: "Deloitte" },
      { name: "Agent Productivity",  definition: "Written premium per agent / yr.",  benchmark: "$1.5M–$4M",                                  source: "IIABA" },
    ],
    tools: [
      { name: "Salesforce Financial Services Cloud", category: "CRM", url: "https://salesforce.com" },
      { name: "HubSpot",        category: "CRM",           url: "https://hubspot.com" },
      { name: "Applied Epic",   category: "Distribution",  url: "https://appliedsystems.com" },
      { name: "AMS360",         category: "Distribution",  url: "https://www.vertafore.com" },
    ],
    insurtech: [
      { name: "Bold Penguin", role: "Commercial lead routing", url: "https://boldpenguin.com" },
      { name: "Insurify",     role: "Personal quote aggregator", url: "https://insurify.com" },
      { name: "Sure",         role: "Embedded distribution",   url: "https://sureapp.com" },
    ],
    mapsToStageId: "acquire",
  },
  {
    id: "customer-acquisition",
    order: 4,
    name: "Customer Acquisition",
    band: "presale",
    icon: UserPlus,
    blurb: "Lead → quote → submit.",
    description:
      "Turn marketing-qualified leads into submitted applications. Ingest third-party data, run prefill + KYC, and get to a bindable quote fast.",
    activities: [
      "Lead capture + deduplication",
      "Prefill (MVR, LexisNexis, CLUE, property data)",
      "Quote engine runs rating plan + rules",
      "Straight-through processing for simple risks",
      "Handoff to UW workbench for referred risks",
    ],
    kpis: [
      { name: "Quote-to-Bind",       definition: "Quotes that bind.",                 benchmark: "Personal auto: 15–25% · Home: 8–15%", source: "Insurity benchmarks" },
      { name: "Time-to-Quote",       definition: "Submission → quoted.",              benchmark: "Personal: <3 min · SMB: <24h",          source: "McKinsey digital UW" },
      { name: "Straight-Through %",  definition: "Bound without UW touch.",           benchmark: "Personal: >70% · SMB: >40%",            source: "Celent" },
    ],
    tools: [
      { name: "LexisNexis RiskView", category: "Data / 3rd-party", url: "https://risk.lexisnexis.com" },
      { name: "Duck Creek OnDemand", category: "Core platform",    url: "https://duckcreek.com" },
      { name: "Guidewire Jutro",     category: "Core platform",    url: "https://guidewire.com" },
    ],
    insurtech: [
      { name: "CoverGenius",  role: "Embedded quoting",         url: "https://covergenius.com" },
      { name: "EverQuote",    role: "Personal lead marketplace", url: "https://everquote.com" },
    ],
    mapsToStageId: "acquire",
  },
  {
    id: "underwriting",
    order: 5,
    name: "Underwriting",
    band: "risk",
    icon: ShieldCheck,
    blurb: "Risk selection + pricing.",
    description:
      "Select, price, and bind risk. Blend rating plans with underwriter judgment, third-party data, and (increasingly) AI models.",
    activities: [
      "Application review + supporting-doc checks",
      "Risk scoring (rules + ML models)",
      "Pricing, declinations, referrals",
      "Treaty + facultative reinsurance decisions",
      "Bind authority enforcement (carrier vs. MGA)",
    ],
    kpis: [
      { name: "Hit Ratio",           definition: "Quotes bound / quoted.",   benchmark: "Commercial: 15–30%",   source: "AM Best" },
      { name: "UW Expense Ratio",    definition: "UW expense / NWP.",        benchmark: "8–12%",                source: "NAIC IEE" },
      { name: "Decline Rate",        definition: "Declines / submitted.",    benchmark: "20–35% commercial",    source: "Swiss Re" },
      { name: "Loss Ratio (target)", definition: "Incurred loss / EP.",      benchmark: "55–65% target",        source: "AM Best" },
    ],
    tools: [
      { name: "Guidewire PolicyCenter",  category: "Core platform",   url: "https://guidewire.com" },
      { name: "Duck Creek Policy",       category: "Core platform",   url: "https://duckcreek.com" },
      { name: "Majesco P&C Policy",      category: "Core platform",   url: "https://majesco.com" },
      { name: "Verisk LightSpeed",       category: "Data / 3rd-party", url: "https://verisk.com" },
    ],
    insurtech: [
      { name: "Cytora",   role: "AI commercial risk digitisation", url: "https://cytora.com" },
      { name: "At-Bay",   role: "AI cyber UW",                      url: "https://www.at-bay.com" },
      { name: "Akur8",    role: "Transparent pricing ML",           url: "https://akur8.com" },
      { name: "Planck",   role: "SMB risk data on demand",          url: "https://planckdata.com" },
    ],
    mapsToStageId: "underwrite",
  },
  {
    id: "policy-administration",
    order: 6,
    name: "Policy Administration",
    band: "risk",
    icon: FileText,
    blurb: "Issue, endorse, service.",
    description:
      "Issue the policy, manage endorsements, process renewals and cancellations, and keep the system of record clean.",
    activities: [
      "Policy issuance + declarations pages",
      "Mid-term endorsements and rewrites",
      "Cancellations / non-renewals (with state-specific rules)",
      "Certificates of insurance (commercial)",
      "System-of-record data quality",
    ],
    kpis: [
      { name: "Endorsement Turnaround", definition: "Submit → effective.",       benchmark: "<2 business days", source: "Internal SLA" },
      { name: "Policy Accuracy %",      definition: "Policies without defects.", benchmark: ">98%",              source: "Celent" },
      { name: "Renewal Retention",      definition: "Renewed policies / up for renewal.", benchmark: "Personal auto: 85% · SMB: 80%", source: "J.D. Power" },
    ],
    tools: [
      { name: "Guidewire PolicyCenter", category: "Core platform",   url: "https://guidewire.com" },
      { name: "Duck Creek Policy",      category: "Core platform",   url: "https://duckcreek.com" },
      { name: "Majesco P&C Policy",     category: "Core platform",   url: "https://majesco.com" },
      { name: "ISO DocCenter",          category: "Core platform",   url: "https://verisk.com" },
    ],
    insurtech: [
      { name: "Socotra",  role: "Modern core platform",  url: "https://socotra.com" },
      { name: "EIS Group", role: "Cloud core",           url: "https://eisgroup.com" },
    ],
    mapsToStageId: "issue",
  },
  {
    id: "billing-collections",
    order: 7,
    name: "Billing & Collections",
    band: "financial",
    icon: Receipt,
    blurb: "Invoice, collect, reconcile.",
    description:
      "Generate invoices on the right schedule, collect on time, and reconcile to GL with minimal leakage.",
    activities: [
      "Billing plan setup (direct bill, agency bill, premium finance)",
      "Invoice generation + delivery",
      "Payment processing (ACH, card, check)",
      "Cancellations for non-pay + reinstatements",
      "GL reconciliation and commission disbursement",
    ],
    kpis: [
      { name: "DSO",               definition: "Days Sales Outstanding.",       benchmark: "25–40 days",      source: "Celent" },
      { name: "On-time Payment %", definition: "Invoices paid by due date.",    benchmark: ">90%",             source: "AM Best" },
      { name: "NSF Rate",          definition: "Failed payment attempts.",      benchmark: "<2% personal",    source: "ACH benchmarks" },
      { name: "Billing Leakage",   definition: "Uncollected vs. billed.",       benchmark: "<1%",              source: "Internal finance" },
    ],
    tools: [
      { name: "Guidewire BillingCenter", category: "Billing", url: "https://guidewire.com" },
      { name: "Duck Creek Billing",       category: "Billing", url: "https://duckcreek.com" },
      { name: "OneShield Billing",        category: "Billing", url: "https://oneshield.com" },
      { name: "Stripe",                   category: "Billing", url: "https://stripe.com" },
    ],
    insurtech: [
      { name: "Ascend",    role: "Payments + premium finance", url: "https://useascend.com" },
      { name: "InsureTech Connect", role: "Billing reconciliation", url: "https://insuretechconnect.com" },
    ],
    mapsToStageId: "bill",
  },
  {
    id: "claims-management",
    order: 8,
    name: "Claims Management",
    band: "service",
    icon: AlertTriangle,
    blurb: "FNOL → adjudicate → pay.",
    description:
      "First notice of loss through adjudication, reserving, payment, and recovery. The single biggest cost centre and the moment of truth with customers.",
    activities: [
      "FNOL intake (digital, phone, agent)",
      "Triage + assignment (severity, complexity, SIU)",
      "Coverage verification and reserving",
      "Adjudication, negotiation, and settlement",
      "Payment, subrogation, salvage, and closure",
    ],
    kpis: [
      { name: "Cycle Time (auto phys dmg)", definition: "FNOL → close.",          benchmark: "10–20 days",       source: "J.D. Power" },
      { name: "LAE Ratio",                  definition: "Loss adj expense / EP.", benchmark: "10–14%",           source: "NAIC IEE" },
      { name: "First-Contact Resolution",   definition: "Claims closed at 1st touch.", benchmark: ">35% personal auto", source: "Celent" },
      { name: "Severity",                   definition: "Avg paid per claim.",    benchmark: "Auto: $5k–$8k phys dmg", source: "AM Best" },
      { name: "Claim Leakage %",            definition: "Overpayment vs. optimal.", benchmark: "<3%",            source: "McKinsey" },
    ],
    tools: [
      { name: "Guidewire ClaimCenter", category: "Claims",           url: "https://guidewire.com" },
      { name: "Duck Creek Claims",     category: "Claims",           url: "https://duckcreek.com" },
      { name: "Snapsheet",             category: "Claims",           url: "https://snapsheetclaims.com" },
      { name: "Shift Technology",      category: "Data / 3rd-party", url: "https://shift-technology.com" },
    ],
    insurtech: [
      { name: "Tractable",  role: "AI vehicle damage appraisal", url: "https://tractable.ai" },
      { name: "Snapsheet",  role: "Virtual claims mgmt",         url: "https://snapsheetclaims.com" },
      { name: "Lemonade",   role: "AI-first claims triage",      url: "https://lemonade.com" },
      { name: "Shift Technology", role: "Fraud detection",       url: "https://shift-technology.com" },
    ],
    mapsToStageId: "claims",
  },
  {
    id: "payments",
    order: 9,
    name: "Payments",
    band: "financial",
    icon: CreditCard,
    blurb: "Indemnity, subrogation, salvage.",
    description:
      "Disburse indemnity, LAE, and allocated expense. Pursue subrogation recoveries and salvage to offset losses.",
    activities: [
      "Indemnity payments to insureds / third parties",
      "Vendor + network partner payments",
      "Subrogation pursuit (at-fault recovery)",
      "Salvage disposal and recovery tracking",
      "1099 + regulatory reporting",
    ],
    kpis: [
      { name: "Indemnity SLA",       definition: "Approved → paid.",            benchmark: "<48 hours",    source: "Internal SLA" },
      { name: "Subrogation Recovery %", definition: "Recovered / subrogatable.", benchmark: "15–25%",      source: "Arbitration Forums" },
      { name: "Salvage Yield %",     definition: "Recovery vs. book value.",    benchmark: "20–35% auto",  source: "Copart / IAA" },
      { name: "Digital Payment %",   definition: "% paid electronically.",      benchmark: ">70%",         source: "VPay benchmarks" },
    ],
    tools: [
      { name: "One Inc",  category: "Billing",          url: "https://oneinc.com" },
      { name: "VPay",     category: "Billing",          url: "https://vpayusa.com" },
      { name: "Copart",   category: "Data / 3rd-party", url: "https://copart.com" },
      { name: "IAA",      category: "Data / 3rd-party", url: "https://iaai.com" },
    ],
    insurtech: [
      { name: "Hi Marley", role: "SMS-based settlement UX", url: "https://himarley.com" },
      { name: "Slide",     role: "Modern claims payments",  url: "https://slide.com" },
    ],
    mapsToStageId: "payments",
  },
  {
    id: "customer-service",
    order: 10,
    name: "Customer Service",
    band: "service",
    icon: Headphones,
    blurb: "Service, retention, NPS.",
    description:
      "Service policyholders across channels, resolve issues, and drive retention. The quiet but compounding lever on combined ratio.",
    activities: [
      "Omnichannel service (phone, chat, app, agent)",
      "Billing and coverage inquiries",
      "Document requests (COI, dec pages)",
      "Complaint management and DOI inquiries",
      "NPS / CSAT collection and closed-loop feedback",
    ],
    kpis: [
      { name: "NPS",              definition: "Net Promoter Score.",  benchmark: "Personal: 30–50",        source: "J.D. Power" },
      { name: "CSAT",             definition: "Customer satisfaction.", benchmark: ">85%",                  source: "Internal" },
      { name: "Call Containment", definition: "Self-service resolution rate.", benchmark: ">50%",          source: "Celent" },
      { name: "Complaint Index",  definition: "Complaints per $1M premium.", benchmark: "Below peer avg",  source: "NAIC" },
    ],
    tools: [
      { name: "Salesforce Service Cloud", category: "CRM",        url: "https://salesforce.com" },
      { name: "Zendesk",                  category: "CRM",        url: "https://zendesk.com" },
      { name: "Twilio Flex",              category: "CRM",        url: "https://twilio.com" },
    ],
    insurtech: [
      { name: "Hi Marley",   role: "Insurance-specific SMS platform", url: "https://himarley.com" },
      { name: "Clearcover",  role: "App-first service UX",            url: "https://clearcover.com" },
    ],
    mapsToStageId: "renew",
  },
  {
    id: "performance-management",
    order: 11,
    name: "Performance Management",
    band: "strategy",
    icon: TrendingUp,
    blurb: "Portfolio, loss ratio, strategy.",
    description:
      "Close the loop from claims/UW back to strategy: monitor portfolio KPIs, identify adverse segments, and feed learnings into pricing + product.",
    activities: [
      "Portfolio monitoring by LoB, state, segment",
      "Loss ratio and combined ratio reporting",
      "Reserve adequacy + development triangles",
      "Capital allocation and RBC monitoring",
      "Feedback loops into UW + product + marketing",
    ],
    kpis: [
      { name: "Combined Ratio",       definition: "Loss + expense / EP.",      benchmark: "<100 profitable",   source: "AM Best" },
      { name: "Loss Ratio",           definition: "Incurred / EP.",            benchmark: "55–70%",            source: "NAIC" },
      { name: "Reserve Development",  definition: "Δ on prior-year reserves.", benchmark: "Near 0 (flat)",     source: "Schedule P" },
      { name: "RBC Ratio",            definition: "Risk-based capital / min.", benchmark: ">300% = strong",    source: "NAIC" },
    ],
    tools: [
      { name: "Snowflake",             category: "Analytics",   url: "https://snowflake.com" },
      { name: "Tableau",               category: "Analytics",   url: "https://tableau.com" },
      { name: "PowerBI",               category: "Analytics",   url: "https://powerbi.microsoft.com" },
      { name: "Milliman Arius",        category: "Analytics",   url: "https://milliman.com" },
    ],
    insurtech: [
      { name: "Carpe Data",   role: "Alt-data enrichment",         url: "https://carpe.io" },
      { name: "Quantee",      role: "Pricing monitoring",          url: "https://quantee.com" },
    ],
    mapsToStageId: "renew",
  },
];

export function componentById(id: string) {
  return COMPONENTS.find((c) => c.id === id);
}
