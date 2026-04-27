export type TreatyKind = "QS" | "SURPLUS" | "XOL";

export type TreatyType = {
  id: TreatyKind;
  name: string;
  subtitle: string;
  description: string;
  mechanics: string[];
  whenToUse: string[];
  pros: string[];
  cons: string[];
  typicalBuyer: string;
};

export const TREATIES: TreatyType[] = [
  {
    id: "QS",
    name: "Quota Share (Pro-rata)",
    subtitle: "Cede a fixed share of every risk.",
    description:
      "Reinsurer takes a fixed percentage of every policy's premium and every loss, plus a ceding commission paid back to the cedent to reimburse acquisition costs. Simple, capital-efficient, and the backbone of most young / fast-growing carriers' reinsurance programs.",
    mechanics: [
      "Cedent keeps X%, cedes (100−X)% to reinsurer on every risk",
      "Premium and loss share the same percentage — pro-rata",
      "Reinsurer pays a ceding commission (typical 25–32%) back to cedent",
      "No attachment point — reinsurer pays from dollar one",
    ],
    whenToUse: [
      "Young or fast-growing carrier that needs surplus relief",
      "New line of business where loss experience is immature",
      "Simple cession for a broad book — low admin overhead",
    ],
    pros: [
      "Immediate surplus relief (unearned-premium reserve ceded too)",
      "Simple bordereaux reporting",
      "Aligns cedent + reinsurer on the whole book",
    ],
    cons: [
      "You give up profitable risk along with the bad",
      "Ceding commission negotiation is the economic battleground",
      "Doesn't specifically protect against CAT tail risk",
    ],
    typicalBuyer: "Growing regional carriers, new MGAs, specialty launches.",
  },
  {
    id: "SURPLUS",
    name: "Surplus Share",
    subtitle: "Cede only the amount above a line.",
    description:
      "Cedent retains a 'line' (e.g., $1M per risk) and cedes the surplus above that line — up to a stated capacity — on a pro-rata basis for the ceded portion only. Great for portfolios with uneven risk sizes (commercial property).",
    mechanics: [
      "Cedent sets a retention line per risk (e.g., $1M)",
      "Any risk written with limits above the line cedes the surplus pro-rata",
      "Smaller risks are retained 100%; larger risks share pro-rata above the line",
      "Treaty defines total capacity in 'lines' (e.g., 5 lines → $5M capacity)",
    ],
    whenToUse: [
      "Commercial property with varying TIVs",
      "Carrier wants to keep small risks but cap single-risk exposure",
    ],
    pros: [
      "Retention of all small, profitable risks",
      "Caps single-risk PML without capping the whole book",
      "Flexibility to write larger risks than surplus would allow",
    ],
    cons: [
      "More complex bordereaux than quota share",
      "Less surplus relief than quota share at same ceded premium",
    ],
    typicalBuyer: "Mid-size P&C carriers writing commercial property / marine.",
  },
  {
    id: "XOL",
    name: "Excess of Loss (XoL)",
    subtitle: "Reinsurer pays above an attachment.",
    description:
      "Non-proportional. Cedent keeps 100% of premium, reinsurer pays losses above an attachment point up to a limit. Layered towers buy catastrophe and per-risk protection. The industry's primary CAT defence.",
    mechanics: [
      "Reinsurer pays $X in excess of $Y per loss event (or per risk)",
      "No share of premium below the attachment",
      "Reinsurance premium is a negotiated rate-on-line",
      "Typically layered: $Y xs $Z, then $W xs ($Y+$Z), etc.",
    ],
    whenToUse: [
      "Catastrophe protection (hurricane, EQ, wildfire) — CAT XoL",
      "Per-risk large-loss protection on a fire book",
      "Stop-loss on an entire LoB result",
    ],
    pros: [
      "Protects against severity / tail without sharing routine losses",
      "Capital-efficient for CAT exposure",
      "Flexible — attach where you want",
    ],
    cons: [
      "No ceding commission; expense-heavy in soft markets",
      "Rate-on-line resets hard after major events",
      "Reinsurer doesn't share working-layer losses",
    ],
    typicalBuyer: "Any carrier with CAT exposure; all reinsurance programs.",
  },
];

export type OtherForm = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  bullets: string[];
  typicalBuyer: string;
  highlight?: boolean;
};

export const OTHER_FORMS: OtherForm[] = [
  {
    id: "facultative",
    name: "Facultative",
    subtitle: "One risk at a time.",
    description:
      "Negotiated per-risk reinsurance, used when a submission is too large, too unusual, or falls outside a treaty. Slow and expensive per dollar, but essential for outliers — think large industrial property, shock-loss D&O, unusual professional liability.",
    bullets: [
      "Per-risk underwriting by the reinsurer",
      "Negotiated terms, premium, and ceding commission on each risk",
      "Often placed through a broker (Guy Carpenter, Aon Re, Gallagher Re)",
      "Slow placement; acceptable for outliers that would blow up a treaty",
    ],
    typicalBuyer: "Any cedent with a risk that doesn't fit the treaty — one-off placements.",
  },
  {
    id: "flow",
    name: "Flow",
    subtitle: "The book-of-business subscription.",
    description:
      "A long-term, automatic placement of a defined book of business to a reinsurer (often an MGA's book). Think of it as 'reinsurance-as-a-service' on a program — predictable capacity, defined underwriting rules, and pre-agreed pricing. Powers most MGA / fronting arrangements.",
    bullets: [
      "Reinsurer commits capacity for a whole program / MGA book",
      "Automatic cession under agreed underwriting guidelines",
      "Often 70–100% ceded — fronting carrier keeps small share plus fee",
      "Multi-year arrangements common; deep alignment between MGA + reinsurer",
    ],
    typicalBuyer: "MGAs with fronting carriers, program administrators, captives.",
    highlight: true,
  },
];

// -------------------- Simulator presets --------------------

export type Preset = {
  id: string;
  name: string;
  blurb: string;
  gpwMillions: number;
  lossRatioPct: number;
  expenseRatioPct: number;
  cedePct: number;
  cedingCommissionPct: number;
  startingRbcPct: number;
  startingSurplusMillions: number;
};

export const PRESETS: Preset[] = [
  {
    id: "small",
    name: "Small carrier",
    blurb: "Young admitted P&C, new states, needs surplus relief.",
    gpwMillions: 150,
    lossRatioPct: 64,
    expenseRatioPct: 30,
    cedePct: 40,
    cedingCommissionPct: 30,
    startingRbcPct: 320,
    startingSurplusMillions: 60,
  },
  {
    id: "regional",
    name: "Regional mutual",
    blurb: "Multi-line P&C mutual in CAT-exposed geography.",
    gpwMillions: 500,
    lossRatioPct: 62,
    expenseRatioPct: 28,
    cedePct: 25,
    cedingCommissionPct: 27,
    startingRbcPct: 450,
    startingSurplusMillions: 280,
  },
  {
    id: "mga",
    name: "Specialty MGA (with fronting)",
    blurb: "Cyber / excess SMB book fronted by admitted carrier.",
    gpwMillions: 200,
    lossRatioPct: 55,
    expenseRatioPct: 32,
    cedePct: 90,
    cedingCommissionPct: 34,
    startingRbcPct: 380,
    startingSurplusMillions: 40,
  },
];
