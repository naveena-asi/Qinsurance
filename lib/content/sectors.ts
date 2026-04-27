export type SectorParent = "COMMERCIAL" | "PERSONAL" | "LH" | "SPECIALTY";

export type ReinsuranceIntensity = "low" | "medium" | "high" | "very-high";

export type SubSector = {
  id: string;
  parent: SectorParent;
  name: string;
  tagline: string;
  products: string[];
  riskCharacteristics: string[];
  regulatoryNotes: string[];
  businessModel: {
    distributionMix: { agent: number; broker: number; direct: number; embedded: number }; // sum = 100
    lossRatioPct: [number, number];         // typical range
    combinedRatioPct: [number, number];     // typical range
    reinsuranceIntensity: ReinsuranceIntensity;
    growthCAGRPct: number;                  // recent 5y
    usGwpBillions: number;                  // approx US GWP
  };
};

export const SECTORS: SubSector[] = [
  // -------------------- COMMERCIAL --------------------
  {
    id: "c-property",
    parent: "COMMERCIAL",
    name: "Commercial Property",
    tagline: "Buildings, contents, business interruption.",
    products: ["Building", "Business personal property", "Business interruption", "Equipment breakdown"],
    riskCharacteristics: [
      "CAT-exposed (wind, hail, wildfire, flood, EQ)",
      "Replacement cost inflation sensitive",
      "Construction, occupancy, protection, exposure (COPE) drives rating",
      "Concentration accumulation risk across portfolios",
    ],
    regulatoryNotes: [
      "Admitted in all states; ISO forms most common",
      "State-filed rate, rule, and form requirements",
      "Schedule P (short-tail) reporting to NAIC",
    ],
    businessModel: {
      distributionMix: { agent: 40, broker: 50, direct: 5, embedded: 5 },
      lossRatioPct: [55, 75],
      combinedRatioPct: [92, 108],
      reinsuranceIntensity: "very-high",
      growthCAGRPct: 8.1,
      usGwpBillions: 79,
    },
  },
  {
    id: "c-gl",
    parent: "COMMERCIAL",
    name: "General Liability",
    tagline: "Premises, operations, products & completed ops.",
    products: ["Premises & ops GL", "Products liability", "Completed operations", "Personal & advertising injury"],
    riskCharacteristics: [
      "Long-tail (claims can emerge years later)",
      "Social inflation sensitive (nuclear verdicts)",
      "Class code + territory drives pricing",
      "Defense costs often inside limits",
    ],
    regulatoryNotes: [
      "Admitted, CGL-based (CG 00 01 ISO form)",
      "State-filed; SERFF filings standard",
      "Schedule P long-tail reserving",
    ],
    businessModel: {
      distributionMix: { agent: 45, broker: 45, direct: 5, embedded: 5 },
      lossRatioPct: [58, 78],
      combinedRatioPct: [96, 112],
      reinsuranceIntensity: "high",
      growthCAGRPct: 6.4,
      usGwpBillions: 58,
    },
  },
  {
    id: "c-wc",
    parent: "COMMERCIAL",
    name: "Workers' Compensation",
    tagline: "Statutory coverage for workplace injury.",
    products: ["Statutory WC", "Employer's liability"],
    riskCharacteristics: [
      "Statutory benefits — limits set by state",
      "Class code + payroll drives rating",
      "Medical inflation & prescription drug costs",
      "Return-to-work programs materially lower loss",
    ],
    regulatoryNotes: [
      "State WC boards (NCCI in most; CA/NY/PA use own bureau)",
      "Mono-state funds (OH, ND, WA, WY) — carriers cannot write",
      "Loss-cost multipliers instead of rate filings in NCCI states",
    ],
    businessModel: {
      distributionMix: { agent: 55, broker: 35, direct: 5, embedded: 5 },
      lossRatioPct: [55, 70],
      combinedRatioPct: [90, 102],
      reinsuranceIntensity: "medium",
      growthCAGRPct: 3.2,
      usGwpBillions: 67,
    },
  },
  {
    id: "c-auto",
    parent: "COMMERCIAL",
    name: "Commercial Auto",
    tagline: "Trucking, fleet, and non-fleet vehicles.",
    products: ["Trucking liability", "Physical damage", "Hired & non-owned", "Motor carrier"],
    riskCharacteristics: [
      "Persistently adverse loss trends (nuclear verdicts)",
      "Telematics + video can meaningfully improve loss ratio",
      "Driver turnover is a leading indicator",
      "Severity, not frequency, is the issue",
    ],
    regulatoryNotes: [
      "FMCSA filings for motor carriers",
      "State DOI filings; excess/umbrella often layered",
    ],
    businessModel: {
      distributionMix: { agent: 45, broker: 40, direct: 10, embedded: 5 },
      lossRatioPct: [70, 90],
      combinedRatioPct: [100, 118],
      reinsuranceIntensity: "medium",
      growthCAGRPct: 10.2,
      usGwpBillions: 67,
    },
  },
  {
    id: "c-umbrella",
    parent: "COMMERCIAL",
    name: "Commercial Umbrella / Excess",
    tagline: "Higher limits above primary liability.",
    products: ["Commercial umbrella", "Excess liability", "Lead umbrella"],
    riskCharacteristics: [
      "Limits-management discipline is the whole game",
      "Underlying auto / GL trends drive frequency of attachment",
      "Capacity-constrained in soft segments (trucking, habitational)",
    ],
    regulatoryNotes: [
      "Surplus lines for non-admitted capacity",
      "State-specific follow-form requirements",
    ],
    businessModel: {
      distributionMix: { agent: 25, broker: 70, direct: 2, embedded: 3 },
      lossRatioPct: [50, 80],
      combinedRatioPct: [90, 120],
      reinsuranceIntensity: "very-high",
      growthCAGRPct: 9.5,
      usGwpBillions: 28,
    },
  },
  {
    id: "c-cyber",
    parent: "COMMERCIAL",
    name: "Cyber",
    tagline: "Ransomware, privacy, business interruption.",
    products: ["First-party cyber", "Third-party / privacy", "Tech E&O", "Crime / social engineering"],
    riskCharacteristics: [
      "Systemic / correlated loss potential (a single CVE lights up a portfolio)",
      "Ransomware frequency/severity still volatile",
      "Hygiene-based underwriting (MFA, EDR, backups)",
      "Fast-moving threat landscape — quarterly re-rating common",
    ],
    regulatoryNotes: [
      "State breach-notification laws (all 50 states)",
      "OFAC screening for ransomware payments",
      "NAIC Insurance Data Security Model Law adoption",
    ],
    businessModel: {
      distributionMix: { agent: 10, broker: 80, direct: 5, embedded: 5 },
      lossRatioPct: [45, 80],
      combinedRatioPct: [85, 115],
      reinsuranceIntensity: "very-high",
      growthCAGRPct: 22.4,
      usGwpBillions: 12,
    },
  },
  {
    id: "c-do",
    parent: "COMMERCIAL",
    name: "D&O (Directors & Officers)",
    tagline: "Management liability for public & private boards.",
    products: ["Public D&O", "Private D&O", "Non-profit D&O", "Side A DIC"],
    riskCharacteristics: [
      "Securities class actions drive public-company severity",
      "M&A activity drives frequency",
      "IPO / SPAC exposure is episodic",
      "Multi-layer towers are the norm",
    ],
    regulatoryNotes: [
      "Typically surplus lines for public / large private",
      "ABA Model Business Corporation Act influences coverage",
    ],
    businessModel: {
      distributionMix: { agent: 10, broker: 80, direct: 5, embedded: 5 },
      lossRatioPct: [55, 85],
      combinedRatioPct: [95, 118],
      reinsuranceIntensity: "high",
      growthCAGRPct: 5.1,
      usGwpBillions: 13,
    },
  },
  {
    id: "c-eo",
    parent: "COMMERCIAL",
    name: "Professional Liability (E&O)",
    tagline: "Services failure for accountants, lawyers, agents, tech.",
    products: ["Miscellaneous E&O", "Lawyers", "Accountants", "Agents & brokers"],
    riskCharacteristics: [
      "Long-tail, defense-heavy",
      "Claims-made triggers + retroactive date discipline",
      "Regulatory investigations increasingly covered",
    ],
    regulatoryNotes: [
      "Many professions mandate minimum limits (law, real estate, mortgage)",
      "Mix of admitted + surplus lines",
    ],
    businessModel: {
      distributionMix: { agent: 30, broker: 60, direct: 5, embedded: 5 },
      lossRatioPct: [55, 80],
      combinedRatioPct: [92, 112],
      reinsuranceIntensity: "high",
      growthCAGRPct: 6.7,
      usGwpBillions: 15,
    },
  },

  // -------------------- PERSONAL --------------------
  {
    id: "p-auto",
    parent: "PERSONAL",
    name: "Personal Auto",
    tagline: "The single largest US line by premium.",
    products: ["Liability (BI/PD)", "Collision", "Comprehensive", "UM/UIM", "Med pay / PIP"],
    riskCharacteristics: [
      "Frequency trending down long-term; severity up sharply",
      "Telematics-based rating a durable edge",
      "State-by-state tort vs. no-fault differences",
      "Used car values & parts inflation swing phys damage",
    ],
    regulatoryNotes: [
      "Admitted; state DOI rate filings",
      "Mandatory minimum limits vary by state",
      "Consumer-facing — rate suppression in CA, NY, NJ, MA",
    ],
    businessModel: {
      distributionMix: { agent: 35, broker: 5, direct: 55, embedded: 5 },
      lossRatioPct: [65, 80],
      combinedRatioPct: [95, 108],
      reinsuranceIntensity: "low",
      growthCAGRPct: 5.4,
      usGwpBillions: 329,
    },
  },
  {
    id: "p-home",
    parent: "PERSONAL",
    name: "Homeowners",
    tagline: "Dwelling, contents, liability for owner-occupied.",
    products: ["HO-3 Special", "HO-5 Comprehensive", "HO-6 Condo", "Coverage A extension", "Scheduled personal property"],
    riskCharacteristics: [
      "Roof-age-driven rating increasingly common",
      "Wildfire, hail, and hurricane are dominant CAT perils",
      "Replacement cost inflation persists",
      "Non-weather water losses trending up",
    ],
    regulatoryNotes: [
      "Admitted; state form filings (ISO / AAIS / state-specific)",
      "FL, LA, CA market stress → state FAIR / Citizens insurers",
      "Flood excluded — NFIP / private flood separate",
    ],
    businessModel: {
      distributionMix: { agent: 45, broker: 5, direct: 45, embedded: 5 },
      lossRatioPct: [55, 80],
      combinedRatioPct: [92, 112],
      reinsuranceIntensity: "high",
      growthCAGRPct: 7.8,
      usGwpBillions: 134,
    },
  },
  {
    id: "p-renters",
    parent: "PERSONAL",
    name: "Renters",
    tagline: "Contents + liability for tenants.",
    products: ["HO-4 renters", "Add-ons: pet, identity theft, water backup"],
    riskCharacteristics: [
      "Low severity, high frequency for small theft / water",
      "Penetration still <50% of renters",
      "Attach rate with landlord is a distribution lever",
    ],
    regulatoryNotes: [
      "Admitted; landlord mandates increasingly common",
    ],
    businessModel: {
      distributionMix: { agent: 20, broker: 0, direct: 45, embedded: 35 },
      lossRatioPct: [40, 55],
      combinedRatioPct: [78, 92],
      reinsuranceIntensity: "low",
      growthCAGRPct: 9.2,
      usGwpBillions: 5,
    },
  },
  {
    id: "p-umbrella",
    parent: "PERSONAL",
    name: "Personal Umbrella",
    tagline: "Excess limits above auto + home.",
    products: ["Personal umbrella $1M–$10M limits"],
    riskCharacteristics: [
      "Cheap for what it does — attach-rate growing",
      "Higher-wealth households often under-covered",
      "Nuclear verdict exposure in severe auto cases",
    ],
    regulatoryNotes: [
      "Admitted in most states; some surplus lines for high limits",
    ],
    businessModel: {
      distributionMix: { agent: 60, broker: 10, direct: 25, embedded: 5 },
      lossRatioPct: [30, 60],
      combinedRatioPct: [72, 95],
      reinsuranceIntensity: "medium",
      growthCAGRPct: 8.0,
      usGwpBillions: 4,
    },
  },
  {
    id: "p-flood",
    parent: "PERSONAL",
    name: "Flood (NFIP + Private)",
    tagline: "Separate from homeowners — federal + private.",
    products: ["NFIP standard flood", "Excess flood", "Private primary flood"],
    riskCharacteristics: [
      "Catastrophic; correlated with hurricanes",
      "NFIP's Risk Rating 2.0 is repricing the book",
      "Mapping accuracy + climate change materially shifts risk",
    ],
    regulatoryNotes: [
      "NFIP runs the federal program (FEMA)",
      "Mandatory purchase for federally-backed mortgages in SFHAs",
      "Private market regulated as surplus lines in most states",
    ],
    businessModel: {
      distributionMix: { agent: 60, broker: 30, direct: 5, embedded: 5 },
      lossRatioPct: [50, 120],
      combinedRatioPct: [95, 160],
      reinsuranceIntensity: "very-high",
      growthCAGRPct: 6.1,
      usGwpBillions: 4.5,
    },
  },

  // -------------------- LIFE & HEALTH --------------------
  {
    id: "lh-term",
    parent: "LH",
    name: "Term Life",
    tagline: "Pure death benefit, no cash value.",
    products: ["10 / 20 / 30 yr level term", "Return-of-premium term"],
    riskCharacteristics: [
      "Mortality-only — long-tail but stable",
      "Digital underwriting + accelerated UW standard",
      "Lapse rates material to profitability",
    ],
    regulatoryNotes: [
      "State DOI + NAIC model regs",
      "Reg XXX / AXXX reserving",
    ],
    businessModel: {
      distributionMix: { agent: 55, broker: 20, direct: 20, embedded: 5 },
      lossRatioPct: [40, 60],
      combinedRatioPct: [82, 95],
      reinsuranceIntensity: "very-high",
      growthCAGRPct: 4.3,
      usGwpBillions: 18,
    },
  },
  {
    id: "lh-wl",
    parent: "LH",
    name: "Whole / Universal Life",
    tagline: "Permanent life with cash value.",
    products: ["Whole life", "Universal life", "IUL (indexed UL)", "VUL"],
    riskCharacteristics: [
      "Interest-rate sensitive (spread business)",
      "Complex product — suitability scrutiny",
      "Long-dated liabilities; ALM critical",
    ],
    regulatoryNotes: [
      "State DOI + SEC for VUL",
      "Reg AG 49 / 49-A illustration standards",
    ],
    businessModel: {
      distributionMix: { agent: 65, broker: 30, direct: 2, embedded: 3 },
      lossRatioPct: [55, 75],
      combinedRatioPct: [88, 102],
      reinsuranceIntensity: "high",
      growthCAGRPct: 2.8,
      usGwpBillions: 95,
    },
  },
  {
    id: "lh-annuity",
    parent: "LH",
    name: "Annuities",
    tagline: "Accumulation + decumulation wrappers.",
    products: ["Fixed", "Fixed indexed (FIA)", "Variable", "Immediate / deferred income"],
    riskCharacteristics: [
      "Interest-rate sensitive — spread business",
      "Guaranteed living benefits = long-tail tail risk",
      "Surrender charge design shapes persistency",
    ],
    regulatoryNotes: [
      "State DOI + SEC for variable",
      "DOL fiduciary / SEC Reg BI on sales practices",
    ],
    businessModel: {
      distributionMix: { agent: 30, broker: 55, direct: 10, embedded: 5 },
      lossRatioPct: [50, 75],
      combinedRatioPct: [82, 100],
      reinsuranceIntensity: "very-high",
      growthCAGRPct: 11.2,
      usGwpBillions: 385,
    },
  },
  {
    id: "lh-group-health",
    parent: "LH",
    name: "Group Health",
    tagline: "Employer-sponsored medical plans.",
    products: ["PPO", "HMO", "HDHP + HSA", "Self-funded ASO"],
    riskCharacteristics: [
      "Medical trend runs ~5–7% annually",
      "Specialty drug spend is the biggest cost lever",
      "Network design + formulary drive outcomes",
    ],
    regulatoryNotes: [
      "ERISA preemption for self-funded plans",
      "ACA minimum essential coverage / MLR rebates",
      "State DOI for fully-insured",
    ],
    businessModel: {
      distributionMix: { agent: 35, broker: 55, direct: 5, embedded: 5 },
      lossRatioPct: [82, 92],
      combinedRatioPct: [94, 104],
      reinsuranceIntensity: "medium",
      growthCAGRPct: 5.1,
      usGwpBillions: 990,
    },
  },
  {
    id: "lh-medicare",
    parent: "LH",
    name: "Medicare Advantage",
    tagline: "Privatised Medicare Part C + Supplement.",
    products: ["MA HMO / PPO", "MA-PD (with Rx)", "Medicare Supplement (Medigap)", "Part D"],
    riskCharacteristics: [
      "Risk-adjustment model drives revenue per member",
      "Star ratings determine CMS bonus payments",
      "High member acquisition + retention costs",
      "Regulatory tightening on marketing practices",
    ],
    regulatoryNotes: [
      "CMS oversight (MA, Part D, Medigap)",
      "Annual Enrollment Period drives seasonality",
      "Bid submission & rate review cycle",
    ],
    businessModel: {
      distributionMix: { agent: 60, broker: 25, direct: 10, embedded: 5 },
      lossRatioPct: [85, 92],
      combinedRatioPct: [95, 104],
      reinsuranceIntensity: "low",
      growthCAGRPct: 8.9,
      usGwpBillions: 470,
    },
  },

  // -------------------- SPECIALTY --------------------
  {
    id: "s-marine",
    parent: "SPECIALTY",
    name: "Marine",
    tagline: "Ocean + inland cargo, hull, P&I.",
    products: ["Ocean cargo", "Inland marine", "Hull & machinery", "P&I (protection & indemnity)"],
    riskCharacteristics: [
      "High-value, low-frequency losses",
      "Geopolitical risk on ocean cargo (Red Sea, sanctions)",
      "London market dominant for hull",
    ],
    regulatoryNotes: [
      "Jones Act for US coastwise trade",
      "Admitted inland marine; often surplus lines for ocean",
    ],
    businessModel: {
      distributionMix: { agent: 15, broker: 75, direct: 5, embedded: 5 },
      lossRatioPct: [45, 75],
      combinedRatioPct: [85, 110],
      reinsuranceIntensity: "very-high",
      growthCAGRPct: 6.2,
      usGwpBillions: 22,
    },
  },
  {
    id: "s-energy",
    parent: "SPECIALTY",
    name: "Energy",
    tagline: "Upstream + downstream + power + renewables.",
    products: ["Upstream (exploration / production)", "Downstream (refining)", "Midstream", "Renewables (wind / solar)"],
    riskCharacteristics: [
      "Severity-driven (BI/PD in the billions)",
      "Energy transition reshaping risk pool",
      "Offshore wind + battery storage emerging exposures",
    ],
    regulatoryNotes: [
      "Surplus lines in most states",
      "OPA-90 pollution liability for offshore",
    ],
    businessModel: {
      distributionMix: { agent: 5, broker: 85, direct: 5, embedded: 5 },
      lossRatioPct: [40, 95],
      combinedRatioPct: [82, 125],
      reinsuranceIntensity: "very-high",
      growthCAGRPct: 5.6,
      usGwpBillions: 9,
    },
  },
  {
    id: "s-bond",
    parent: "SPECIALTY",
    name: "Surety & Bonds",
    tagline: "Three-party guarantees (obligee, principal, surety).",
    products: ["Contract surety", "Commercial surety", "Fidelity / crime bonds", "Court bonds"],
    riskCharacteristics: [
      "Credit risk more than traditional P&C risk",
      "Historically very low loss ratios (pre-qualification)",
      "Cycle-sensitive (construction market)",
    ],
    regulatoryNotes: [
      "T-listed sureties (US Treasury) for federal bonds",
      "Miller Act bonds for federal construction",
      "State-by-state approval",
    ],
    businessModel: {
      distributionMix: { agent: 30, broker: 60, direct: 5, embedded: 5 },
      lossRatioPct: [15, 35],
      combinedRatioPct: [55, 80],
      reinsuranceIntensity: "medium",
      growthCAGRPct: 6.3,
      usGwpBillions: 9,
    },
  },
  {
    id: "s-parametric",
    parent: "SPECIALTY",
    name: "Parametric",
    tagline: "Triggers + payouts — no loss adjustment.",
    products: ["Parametric hurricane", "Earthquake", "Drought / rainfall", "Hotel occupancy", "Cyber downtime"],
    riskCharacteristics: [
      "Payout = trigger, no claims adjudication",
      "Basis risk is the trade-off for speed",
      "Data-quality dependent (satellite, IoT, exchange feeds)",
    ],
    regulatoryNotes: [
      "Typically surplus lines",
      "Regulatory question: is it insurance or a derivative? → treated as insurance when indemnity-linked",
    ],
    businessModel: {
      distributionMix: { agent: 5, broker: 75, direct: 15, embedded: 5 },
      lossRatioPct: [40, 90],
      combinedRatioPct: [72, 112],
      reinsuranceIntensity: "very-high",
      growthCAGRPct: 28.5,
      usGwpBillions: 1.6,
    },
  },
];

export const SECTOR_PARENTS: {
  key: SectorParent;
  label: string;
  blurb: string;
}[] = [
  { key: "COMMERCIAL", label: "Commercial P&C",  blurb: "Property, liability, specialty for businesses." },
  { key: "PERSONAL",   label: "Personal P&C",    blurb: "Auto, home, renters, umbrella, flood." },
  { key: "LH",         label: "Life & Health",   blurb: "Term, permanent, annuities, group, Medicare." },
  { key: "SPECIALTY",  label: "Specialty",       blurb: "Marine, energy, surety, parametric." },
];

export function sectorById(id: string) {
  return SECTORS.find((s) => s.id === id);
}

export function sectorsByParent(p: SectorParent) {
  return SECTORS.filter((s) => s.parent === p);
}

export function formatReIntensity(r: ReinsuranceIntensity) {
  return { low: "Low", medium: "Medium", high: "High", "very-high": "Very high" }[r];
}
