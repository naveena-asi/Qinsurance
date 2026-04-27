/**
 * Templates library — pitch decks, diligence checklists, operating plans,
 * strategy memos, compliance templates. Linked to value chain components,
 * lifecycle stages, and sub-sectors where applicable.
 */

import type { PersonaId } from "@/lib/personas";

export type TemplateCategory = "Pitch Deck" | "Diligence" | "Operating Plan" | "Strategy Memo" | "Compliance" | "Financial Model";
export type TemplateFormat = "Slide deck" | "Memo" | "Spreadsheet" | "Checklist" | "Wireframe";

export type TemplateDoc = {
  id: string;
  title: string;
  category: TemplateCategory;
  format: TemplateFormat;
  description: string;
  sections: string[];          // "what's inside"
  bestFor: PersonaId[];
  linkedComponents?: string[]; // value chain component ids
  linkedStages?: string[];     // lifecycle stage ids
  linkedSectors?: string[];    // sub-sector ids
  estPages: string;
  difficulty: "Quick" | "Standard" | "In-depth";
};

export const TEMPLATES: TemplateDoc[] = [
  /* ---------------- Pitch decks ---------------- */
  {
    id: "tpl-deck-mga",
    title: "MGA program pitch — to fronting carrier",
    category: "Pitch Deck",
    format: "Slide deck",
    description:
      "12-slide deck an MGA uses to pitch a new program to a fronting carrier. Covers target market, UW thesis, capacity ask, reinsurance panel, projected economics.",
    sections: [
      "Cover + executive summary",
      "Market opportunity — TAM, growth, white space",
      "Target market + risk profile",
      "Underwriting thesis (yes / no rules)",
      "Distribution + lead-source plan",
      "Reinsurance panel + ceded share",
      "5-year P&L projection",
      "Carrier ask — capacity, paper, fronting fee",
      "Team + track record",
      "Go-live timeline",
      "Risks + mitigations",
      "Appendix — bordereaux sample, compliance",
    ],
    bestFor: ["MGA", "INSURTECH", "ADVISOR"],
    linkedComponents: ["product-development", "marketing-distribution", "underwriting"],
    estPages: "12 slides",
    difficulty: "Standard",
  },
  {
    id: "tpl-deck-insurtech-a",
    title: "Insurtech Series A — pitch deck",
    category: "Pitch Deck",
    format: "Slide deck",
    description:
      "Series A deck for an insurtech founder. Frames the company against the value chain, shows traction, unit economics, and the path to profitability.",
    sections: [
      "Vision + problem",
      "Where we play on the value chain (overlay diagram)",
      "Product demo screenshots",
      "Distribution traction (CAC, channel mix)",
      "Unit economics (LR, LTV, payback)",
      "Tech moat + data flywheel",
      "Competition + positioning",
      "Team + advisors",
      "Capital strategy (carrier paper, reinsurance)",
      "Use of funds",
      "Milestones + targets",
      "Appendix — pricing model, retention curves",
    ],
    bestFor: ["INSURTECH", "INVESTOR", "ADVISOR"],
    linkedComponents: ["customer-acquisition", "underwriting"],
    estPages: "14 slides",
    difficulty: "Standard",
  },
  {
    id: "tpl-deck-carrier-launch",
    title: "Carrier launch — Series B/C deck",
    category: "Pitch Deck",
    format: "Slide deck",
    description:
      "Growth-stage deck for a carrier-MGA hybrid raising capital to take paper in-house. Investor-grade financial diligence + regulatory roadmap.",
    sections: [
      "Why now — market conditions, regulatory shift",
      "Track record on flow treaty",
      "Path to admitted carrier (NAIC roadmap)",
      "Statutory financials + RBC modelling",
      "Reinsurance restructure post-launch",
      "Team — actuaries, reg counsel, claims",
      "Cap table + use of funds",
      "5-year statutory P&L",
      "Risks — reserving, regulatory, market",
    ],
    bestFor: ["INSURTECH", "INVESTOR", "ADVISOR"],
    linkedComponents: ["performance-management", "product-development"],
    estPages: "20 slides",
    difficulty: "In-depth",
  },
  {
    id: "tpl-deck-reins-treaty",
    title: "Reinsurance treaty submission deck",
    category: "Pitch Deck",
    format: "Slide deck",
    description:
      "Cedent's annual treaty submission to reinsurers. Bordereaux, loss history, exposures, requested terms, panel ask.",
    sections: [
      "Cedent overview + portfolio mix",
      "Historical loss triangles",
      "CAT exposure + PML",
      "Current reinsurance program structure",
      "Proposed treaty terms — quota share / XoL",
      "Capacity ask + commission",
      "Bordereaux samples + reporting cadence",
      "Track record — recent recoveries",
      "Why this panel",
    ],
    bestFor: ["CARRIER_EXEC", "REINS_BROKER", "REINSURER"],
    linkedComponents: ["performance-management"],
    linkedStages: ["reinsurance"],
    estPages: "16 slides",
    difficulty: "In-depth",
  },

  /* ---------------- Diligence ---------------- */
  {
    id: "tpl-dd-financial",
    title: "Financial DD — checklist",
    category: "Diligence",
    format: "Checklist",
    description:
      "Buy-side financial diligence on an insurance carrier or MGA target. Statutory + GAAP overlay, reserve adequacy, capital, key metrics.",
    sections: [
      "5y statutory financials (Yellow / Blue Book)",
      "GAAP financials (if available)",
      "Schedule P — loss development triangles",
      "RBC ratio + capital adequacy",
      "Reserve study (independent actuary)",
      "Reinsurance recoveries + counterparty risk",
      "Investment portfolio + duration risk",
      "Operating expense breakdown",
      "Customer + producer concentration",
      "Off-balance-sheet exposures",
    ],
    bestFor: ["INVESTOR", "ADVISOR", "CARRIER_EXEC"],
    estPages: "8 pages",
    difficulty: "In-depth",
  },
  {
    id: "tpl-dd-regulatory",
    title: "Regulatory DD — checklist",
    category: "Diligence",
    format: "Checklist",
    description:
      "State-by-state licensing, filings, exam history, market conduct, complaint index across the target's footprint.",
    sections: [
      "State licensing (NAIC NIPR pull)",
      "Producer licensing reciprocity",
      "Active SERFF filings (last 24 months)",
      "Market conduct exam findings",
      "Consumer complaint index (NAIC)",
      "RRG / surplus-lines status",
      "AML/OFAC compliance program",
      "Data privacy (CCPA, NY DFS 23 NYCRR 500)",
      "Holding company filings (Form B/D)",
    ],
    bestFor: ["INVESTOR", "ADVISOR", "CARRIER_EXEC"],
    estPages: "6 pages",
    difficulty: "Standard",
  },
  {
    id: "tpl-dd-actuarial",
    title: "Actuarial DD — checklist",
    category: "Diligence",
    format: "Checklist",
    description:
      "Pricing adequacy, reserving methodology, loss-development assumptions, IBNR — by line of business.",
    sections: [
      "Pricing models per LoB",
      "Reserve setting methodology (case + IBNR)",
      "Loss-development triangles by AY",
      "Tail factor + ultimate selection",
      "Reinsurance recoveries — booked vs. expected",
      "Actuarial Statement of Opinion",
      "Sensitivity to severity / inflation",
      "Independent actuarial review (if any)",
    ],
    bestFor: ["ACTUARY", "INVESTOR", "ADVISOR"],
    linkedComponents: ["performance-management", "underwriting"],
    estPages: "5 pages",
    difficulty: "In-depth",
  },
  {
    id: "tpl-dd-tech",
    title: "Technology DD — checklist",
    category: "Diligence",
    format: "Checklist",
    description:
      "Core systems, data architecture, API surface, security posture, tech debt at an insurance target.",
    sections: [
      "Core platform (Guidewire / Duck Creek / custom)",
      "Data architecture + warehouse",
      "API surface (quote, bind, claim, billing)",
      "Cyber security posture (MFA, EDR, IR plan)",
      "SaaS dependencies + concentration",
      "Tech debt — versions, deprecated systems",
      "Engineering team — headcount, attrition",
      "Roadmap + product velocity",
    ],
    bestFor: ["INVESTOR", "ADVISOR"],
    estPages: "6 pages",
    difficulty: "Standard",
  },

  /* ---------------- Operating plans ---------------- */
  {
    id: "tpl-op-uw-cyber",
    title: "Cyber underwriting guidelines",
    category: "Operating Plan",
    format: "Memo",
    description:
      "Hygiene-based cyber underwriting playbook for SMB and mid-market. MFA, EDR, backups, IR plan, sector restrictions.",
    sections: [
      "Target market definition",
      "Mandatory hygiene controls",
      "Tier matrix — Standard / Preferred / Restricted",
      "Industry restrictions",
      "Limit / retention guidelines by revenue band",
      "Endorsement schedule (ransomware, social engineering)",
      "Decline criteria",
      "Referral matrix — who decides what",
    ],
    bestFor: ["UNDERWRITER", "MGA", "CARRIER_EXEC"],
    linkedComponents: ["underwriting"],
    linkedStages: ["underwrite"],
    linkedSectors: ["c-cyber"],
    estPages: "8 pages",
    difficulty: "Standard",
  },
  {
    id: "tpl-op-claims-playbook",
    title: "Claims playbook — TPA agreement",
    category: "Operating Plan",
    format: "Memo",
    description:
      "TPA delegated authority structure with audit rights, performance metrics, and corrective-action triggers.",
    sections: [
      "Scope of delegated authority",
      "Reserve-setting authority limits",
      "Settlement authority bands",
      "SIU / fraud referral protocol",
      "TPA scorecard metrics + thresholds",
      "Audit cadence + scope",
      "Corrective action plan triggers",
      "Termination clauses",
    ],
    bestFor: ["CLAIMS", "MGA", "CARRIER_EXEC"],
    linkedComponents: ["claims-management"],
    linkedStages: ["claims"],
    estPages: "12 pages",
    difficulty: "Standard",
  },
  {
    id: "tpl-op-producer-onboard",
    title: "Producer onboarding playbook",
    category: "Operating Plan",
    format: "Checklist",
    description:
      "30-day onboarding for new appointed producers — licensing, training, system access, first-90-day production targets.",
    sections: [
      "Day 0 — appointment paperwork + licensing verification",
      "Day 1–7 — system access, training, UW guidelines walkthrough",
      "Day 8–30 — shadow + first submissions",
      "Day 30–90 — production ramp expectations",
      "First quarterly review template",
      "Performance scorecards",
    ],
    bestFor: ["AGENT", "BROKER", "CARRIER_EXEC"],
    linkedComponents: ["marketing-distribution"],
    estPages: "6 pages",
    difficulty: "Quick",
  },

  /* ---------------- Strategy memos ---------------- */
  {
    id: "tpl-strat-sector-entry",
    title: "Sub-sector entry memo",
    category: "Strategy Memo",
    format: "Memo",
    description:
      "Should we enter this sub-sector? TAM, competitive landscape, capital + reinsurance plan, P&L scenario, recommendation.",
    sections: [
      "Question + recommendation",
      "Sub-sector overview (volume, growth, regulation)",
      "Competitive landscape",
      "Distribution channel fit",
      "Capital + reinsurance requirements",
      "5-year P&L scenario",
      "Risk factors + kill criteria",
      "Build / partner / acquire decision",
    ],
    bestFor: ["CARRIER_EXEC", "ADVISOR", "INVESTOR"],
    estPages: "10 pages",
    difficulty: "In-depth",
  },
  {
    id: "tpl-strat-capital",
    title: "Capital allocation memo",
    category: "Strategy Memo",
    format: "Memo",
    description:
      "Annual capital allocation across LoBs and channels. RBC overlay, reinsurance structure, dividend policy.",
    sections: [
      "Surplus + RBC starting position",
      "LoB-level capital usage and ROIC",
      "Reinsurance impact — surplus relief modelling",
      "Capital release from sub-sector exits",
      "Capital deployment — growth, M&A, dividends",
      "Sensitivity scenarios",
    ],
    bestFor: ["CARRIER_EXEC", "ACTUARY", "ADVISOR"],
    linkedComponents: ["performance-management"],
    estPages: "8 pages",
    difficulty: "In-depth",
  },
  {
    id: "tpl-strat-distribution",
    title: "Distribution channel review",
    category: "Strategy Memo",
    format: "Memo",
    description:
      "Where should we double down? Independent agent vs. broker vs. direct vs. embedded — by LoB, with CAC/LTV math.",
    sections: [
      "Current channel mix + premium share",
      "Channel-level CAC + LTV",
      "Loss-ratio differential by channel",
      "Producer / partner concentration",
      "Channel investment recommendations",
      "Implementation roadmap",
    ],
    bestFor: ["CARRIER_EXEC", "ADVISOR"],
    linkedComponents: ["marketing-distribution"],
    estPages: "8 pages",
    difficulty: "Standard",
  },

  /* ---------------- M&A ---------------- */
  {
    id: "tpl-ma-target-landscape",
    title: "M&A target landscape — sub-sector",
    category: "Strategy Memo",
    format: "Memo",
    description:
      "Market scan of acquisition targets in a specific sub-sector. Strategic fit, financial profile, accessibility.",
    sections: [
      "Sub-sector definition + TAM",
      "Top 25 targets — table format",
      "Strategic fit scoring",
      "Financial profile (revenue, EBITDA, multiples)",
      "Ownership status (PE-backed / public / family)",
      "Recent transaction comps",
      "Top 5 priority targets",
    ],
    bestFor: ["INVESTOR", "ADVISOR", "CARRIER_EXEC"],
    estPages: "12 pages",
    difficulty: "In-depth",
  },
  {
    id: "tpl-ma-comps",
    title: "Transaction comparables — model",
    category: "Financial Model",
    format: "Spreadsheet",
    description:
      "Recent insurance M&A transaction comps with multiples (P/B, P/E, EV/GWP, EV/EBITDA).",
    sections: [
      "Last 5y carrier transactions",
      "Last 5y MGA transactions",
      "Multiples by sub-sector",
      "Multiples by buyer type (strategic / PE)",
      "Median + range output",
      "Valuation triangulation tab",
    ],
    bestFor: ["INVESTOR", "ADVISOR"],
    estPages: "Excel · 8 tabs",
    difficulty: "In-depth",
  },
  {
    id: "tpl-ma-synergy",
    title: "Synergy model — carrier merger",
    category: "Financial Model",
    format: "Spreadsheet",
    description:
      "Cost + revenue synergy modelling for two-carrier mergers. Distribution overlap, claims handling, IT consolidation.",
    sections: [
      "Run-rate cost base (both companies)",
      "Distribution overlap — producer dedup",
      "Claims-handling consolidation",
      "IT systems rationalisation",
      "Premium retention assumptions",
      "Revenue synergies (cross-sell)",
      "Phasing — Y1 / Y2 / Y3",
      "Risk-adjusted vs. plan",
    ],
    bestFor: ["INVESTOR", "ADVISOR", "CARRIER_EXEC"],
    estPages: "Excel · 12 tabs",
    difficulty: "In-depth",
  },

  /* ---------------- Compliance ---------------- */
  {
    id: "tpl-cmp-serff",
    title: "SERFF rate filing — template",
    category: "Compliance",
    format: "Memo",
    description:
      "Template SERFF rate filing packet — actuarial memorandum, exhibits, response to anticipated DOI questions.",
    sections: [
      "Filing summary + rate change",
      "Actuarial memorandum",
      "Loss experience exhibits",
      "Trend factors (loss + premium)",
      "Credibility weighting",
      "Anticipated DOI questions + responses",
      "Public-facing rate history",
    ],
    bestFor: ["CARRIER_EXEC", "ACTUARY"],
    linkedComponents: ["product-development", "performance-management"],
    estPages: "20 pages",
    difficulty: "In-depth",
  },
  {
    id: "tpl-cmp-doi-response",
    title: "DOI response — template",
    category: "Compliance",
    format: "Memo",
    description:
      "Standard structure for responding to a state DOI inquiry, market conduct exam findings, or consumer complaint.",
    sections: [
      "Cover letter + filing reference",
      "Response to each finding (numbered)",
      "Supporting exhibits",
      "Remediation plan + timeline",
      "Affirmation of compliance",
    ],
    bestFor: ["CARRIER_EXEC", "ADVISOR"],
    estPages: "6 pages",
    difficulty: "Standard",
  },
  {
    id: "tpl-cmp-audit-response",
    title: "Audit response packet",
    category: "Compliance",
    format: "Checklist",
    description:
      "Standard packet for fronting-carrier or reinsurer audit. Bordereaux, reserve studies, claims sampling, UW spot checks.",
    sections: [
      "Bordereaux reconciliation (period under audit)",
      "Reserve study (most recent)",
      "Claims sample (statistical + targeted)",
      "Underwriting spot checks (15 files)",
      "Compliance memorandum",
      "Findings remediation tracker",
    ],
    bestFor: ["MGA", "REINSURER", "CARRIER_EXEC"],
    linkedStages: ["claims", "reinsurance"],
    estPages: "10 pages",
    difficulty: "Standard",
  },
];

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  "Pitch Deck", "Diligence", "Operating Plan", "Strategy Memo", "Compliance", "Financial Model",
];

export function templateById(id: string) {
  return TEMPLATES.find((t) => t.id === id);
}

export function templatesByCategory(c: TemplateCategory) {
  return TEMPLATES.filter((t) => t.category === c);
}
