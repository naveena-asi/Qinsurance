export type DemoEventKind =
  | "acquire" | "underwrite" | "issue" | "bill" | "claims" | "payments" | "renew" | "reinsurance";

export type DemoDataPoint = { label: string; value: string };

export type DemoEvent = {
  id: string;
  kind: DemoEventKind;
  stageOrder: number;
  componentId: string; // which value-chain component owns this hop
  title: string;
  timestamp: string;   // human-readable
  inputs: DemoDataPoint[];
  outputs: DemoDataPoint[];
  systems: string[];
  narration: string;
};

/**
 * Demo scenario: Policy PC-2026-0482 — a small commercial property policy
 * for "Marlow & Finch Bookshop" in San Antonio, TX written by Pinnacle P&C.
 * Follows the policy from acquisition through a minor claim and a treaty cession.
 */
export const DEMO_POLICY_ID = "PC-2026-0482";
export const DEMO_INSURED = "Marlow & Finch Bookshop";
export const DEMO_CARRIER = "Pinnacle P&C";

export const DEMO_EVENTS: DemoEvent[] = [
  {
    id: "e1",
    kind: "acquire",
    stageOrder: 1,
    componentId: "customer-acquisition",
    title: "Quote submitted",
    timestamp: "Mar 04, 2026 · 10:12 CST",
    narration:
      "Indie retail agent Ramos & Co. submits a SMB property quote via the carrier's agent portal.",
    inputs: [
      { label: "Lead source",  value: "Applied Epic → Pinnacle portal" },
      { label: "Class code",   value: "CGL 12842 — Books / stationery retail" },
      { label: "Location",     value: "217 S Alamo St, San Antonio, TX 78205" },
      { label: "TIV",          value: "$640,000" },
    ],
    outputs: [
      { label: "Submission #", value: "SUB-2026-09811" },
      { label: "Indicative",   value: "$4,820 / yr" },
      { label: "Hit probability", value: "41% (model)" },
    ],
    systems: ["Salesforce FSC", "Applied Epic", "LexisNexis Prefill"],
  },
  {
    id: "e2",
    kind: "underwrite",
    stageOrder: 2,
    componentId: "underwriting",
    title: "AI-assisted underwriting",
    timestamp: "Mar 04, 2026 · 11:47 CST",
    narration:
      "Risk engine pulls property attributes, CAT scores, and prior losses. Model scores the risk 82 / 100; UW referral cleared with one exclusion for mold.",
    inputs: [
      { label: "CAT exposure",    value: "Hail zone 4 · Wind zone 2" },
      { label: "Sprinklered",     value: "Yes (full)" },
      { label: "Prior losses",    value: "0 reported (5 yr CLUE)" },
      { label: "Occupancy",       value: "Retail — single tenant" },
    ],
    outputs: [
      { label: "Risk score",      value: "82 / 100 (Accept)" },
      { label: "Final premium",   value: "$4,620 / yr" },
      { label: "Endorsements",    value: "Mold exclusion CP-17-28" },
      { label: "Ceded to treaty", value: "45% (flow treaty)" },
    ],
    systems: ["Guidewire PolicyCenter", "Verisk LightSpeed", "Cytora risk engine"],
  },
  {
    id: "e3",
    kind: "issue",
    stageOrder: 3,
    componentId: "policy-administration",
    title: "Policy bound & issued",
    timestamp: "Mar 05, 2026 · 09:22 CST",
    narration:
      "Policy PC-2026-0482 is bound effective Mar 15. Declarations page and forms are generated and delivered to the agent.",
    inputs: [
      { label: "Bind authority",  value: "Agent (within schedule)" },
      { label: "Effective",       value: "Mar 15, 2026 → Mar 15, 2027" },
    ],
    outputs: [
      { label: "Policy #",        value: "PC-2026-0482" },
      { label: "Dec page",        value: "Issued (PDF)" },
      { label: "Forms",           value: "CP-00-10, CP-00-90, CP-17-28" },
    ],
    systems: ["Guidewire PolicyCenter", "ISO DocCenter"],
  },
  {
    id: "e4",
    kind: "bill",
    stageOrder: 4,
    componentId: "billing-collections",
    title: "First invoice paid",
    timestamp: "Mar 15, 2026 · 07:00 CST",
    narration:
      "Quarterly direct-bill schedule. First installment of $1,155 posted via ACH on the effective date.",
    inputs: [
      { label: "Plan",            value: "Direct bill · quarterly" },
      { label: "Method",          value: "ACH (connected bank)" },
    ],
    outputs: [
      { label: "Installment",     value: "$1,155.00" },
      { label: "Status",          value: "Paid on-time" },
      { label: "Next invoice",    value: "Jun 15, 2026" },
    ],
    systems: ["Guidewire BillingCenter", "One Inc"],
  },
  {
    id: "e5",
    kind: "claims",
    stageOrder: 5,
    componentId: "claims-management",
    title: "Hail claim reported (FNOL)",
    timestamp: "Jul 08, 2026 · 16:41 CST",
    narration:
      "Insured reports roof damage from a severe hailstorm. Mobile FNOL with photos uploaded through the customer app; Tractable runs AI damage appraisal in parallel.",
    inputs: [
      { label: "Loss date",       value: "Jul 07, 2026 (hailstorm)" },
      { label: "Reported by",     value: "Insured (mobile app)" },
      { label: "Photos",          value: "12 uploaded (roof)" },
    ],
    outputs: [
      { label: "Claim #",         value: "CL-2026-44817" },
      { label: "Initial reserve", value: "$26,500" },
      { label: "AI severity",     value: "Moderate (Tractable)" },
      { label: "Fraud flag",      value: "None (Shift score 0.04)" },
    ],
    systems: ["Guidewire ClaimCenter", "Tractable", "Shift Technology"],
  },
  {
    id: "e6",
    kind: "payments",
    stageOrder: 6,
    componentId: "payments",
    title: "Indemnity paid",
    timestamp: "Jul 22, 2026 · 11:05 CST",
    narration:
      "Roof replacement approved at $22,840 after a $2,500 deductible. Paid by ACH to the insured; contractor paid directly from vendor network.",
    inputs: [
      { label: "Estimate",        value: "$25,340 (contractor)" },
      { label: "Deductible",      value: "$2,500" },
    ],
    outputs: [
      { label: "Net indemnity",   value: "$22,840" },
      { label: "Payment method",  value: "ACH + vendor direct" },
      { label: "Subrogation",     value: "None (weather)" },
      { label: "Salvage",         value: "N/A" },
    ],
    systems: ["One Inc", "VPay"],
  },
  {
    id: "e7",
    kind: "renew",
    stageOrder: 7,
    componentId: "performance-management",
    title: "Renewal offer generated",
    timestamp: "Jan 15, 2027 · 08:00 CST",
    narration:
      "60-day-out renewal. Portfolio model adjusts rate +4.2% for hail-zone 4; retention model says this risk has a 92% stay probability at the new price.",
    inputs: [
      { label: "Prior premium",   value: "$4,620" },
      { label: "Claim activity",  value: "1 hail · $22,840 paid" },
      { label: "CAT reweight",    value: "+4.2% (hail zone 4)" },
    ],
    outputs: [
      { label: "Renewal premium", value: "$4,815 / yr" },
      { label: "Retention prob",  value: "92% (model)" },
      { label: "Offer sent",      value: "Agent portal + email" },
    ],
    systems: ["Guidewire PolicyCenter", "Snowflake", "Akur8 pricing"],
  },
  {
    id: "e8",
    kind: "reinsurance",
    stageOrder: 8,
    componentId: "performance-management",
    title: "Ceded to flow treaty",
    timestamp: "Q2 2026 cession · settled Q3 2026",
    narration:
      "45% of the risk flows to Pinnacle's 2026 commercial property flow treaty with Munich Re. The claim triggers a pro-rata recovery on the cession.",
    inputs: [
      { label: "Treaty",          value: "2026 Commercial Property Flow" },
      { label: "Ceded share",     value: "45% (pro-rata)" },
    ],
    outputs: [
      { label: "Ceded premium",   value: "$2,079" },
      { label: "Ceded loss",      value: "$10,278" },
      { label: "Net retained loss", value: "$12,562" },
      { label: "Treaty cedent ID", value: "Pinnacle-MR-2026-CP-FLOW" },
    ],
    systems: ["SAP FS-RI", "Sapiens ReinsuranceMaster"],
  },
];
