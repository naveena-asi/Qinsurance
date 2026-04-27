export type GlossaryTerm = {
  id: string;            // kebab-case slug
  term: string;          // canonical display form
  abbr?: string;         // e.g. "CAC"
  short: string;         // 1-line working definition
  long: string;          // 3–6 sentence definition
  seeAlso?: string[];    // other term ids
  relatedComponents?: string[]; // component ids
  relatedStages?: string[];     // stage ids
  relatedSectors?: string[];    // sub-sector ids
  sources?: string[];
  category:
    | "KPIs & ratios"
    | "Products & LoB"
    | "Reinsurance"
    | "Claims"
    | "Distribution"
    | "Regulation"
    | "Data & AI"
    | "Capital & accounting";
};

export const GLOSSARY: GlossaryTerm[] = [
  // ---------------- KPIs & ratios ----------------
  {
    id: "cac",
    term: "Customer Acquisition Cost",
    abbr: "CAC",
    short: "All-in cost to bring on a new policy — marketing, commission, underwriting.",
    long:
      "CAC is the fully loaded cost to acquire one new customer or policy: marketing spend, agent/broker commission, underwriting expense, and any third-party data costs. Carriers compare CAC to the expected policy LTV to decide which channels and segments deserve more capital.",
    seeAlso: ["channel-mix", "ltv", "quote-to-bind"],
    relatedComponents: ["marketing-distribution", "customer-acquisition"],
    relatedStages: ["acquire"],
    category: "KPIs & ratios",
  },
  {
    id: "loss-ratio",
    term: "Loss Ratio",
    short: "Incurred losses divided by earned premium.",
    long:
      "Loss ratio = incurred losses ÷ earned premium. The single cleanest indicator of UW performance. Carriers watch both calendar-year and accident-year loss ratios, and decompose them by LoB, channel, and segment to find adverse pockets.",
    seeAlso: ["combined-ratio", "expense-ratio"],
    relatedStages: ["underwrite", "claims"],
    sources: ["NAIC IEE", "AM Best"],
    category: "KPIs & ratios",
  },
  {
    id: "expense-ratio",
    term: "Expense Ratio",
    short: "Underwriting expenses divided by written or earned premium.",
    long:
      "Expense ratio covers commissions, acquisition costs, general and administrative overhead, and premium taxes — divided by written (statutory) or earned (GAAP) premium. Direct carriers typically run lower than independent agent channels because they skip commission.",
    seeAlso: ["loss-ratio", "combined-ratio"],
    category: "KPIs & ratios",
  },
  {
    id: "combined-ratio",
    term: "Combined Ratio",
    short: "Loss ratio + expense ratio — the P&C profitability yardstick.",
    long:
      "Combined ratio = loss ratio + expense ratio. Below 100% = underwriting profit. Above 100% = underwriting loss (which investment income may or may not cover). Industry target is usually 95–98%; CAT-heavy lines can run hotter in bad years.",
    seeAlso: ["loss-ratio", "expense-ratio"],
    sources: ["AM Best"],
    category: "KPIs & ratios",
  },
  {
    id: "hit-ratio",
    term: "Hit Ratio",
    short: "Quotes bound divided by quotes issued.",
    long:
      "How often an underwriter's quote becomes a bound policy. Low hit ratio can mean under-pricing your target segment's competition, overly strict UW, or a bad channel fit. Commercial lines sit around 15–30%; personal auto is much higher.",
    relatedStages: ["underwrite"],
    category: "KPIs & ratios",
  },
  {
    id: "lae",
    term: "Loss Adjustment Expense",
    abbr: "LAE",
    short: "The cost of handling a claim, separate from the indemnity paid.",
    long:
      "LAE covers adjusting, legal, SIU, and allocated expert costs. Split into Allocated (ALAE — tied to a specific claim) and Unallocated (ULAE — overhead). LAE ratio is LAE ÷ earned premium; P&C carriers run around 10–14%.",
    seeAlso: ["ibnr", "severity"],
    relatedComponents: ["claims-management"],
    relatedStages: ["claims"],
    category: "Claims",
  },
  {
    id: "severity",
    term: "Severity",
    short: "Average cost per paid claim.",
    long:
      "Severity tells you what the average closed-and-paid claim costs. Rising severity is the dominant trend in US auto and liability lines — driven by medical inflation, parts costs, and social inflation (nuclear verdicts).",
    seeAlso: ["frequency", "loss-ratio"],
    relatedStages: ["claims"],
    category: "Claims",
  },
  {
    id: "frequency",
    term: "Frequency",
    short: "Claims per exposure unit.",
    long:
      "Frequency = number of claims ÷ exposure base (earned car-years, sq ft, $ of payroll, etc.). Declining long-term frequency in auto has been offset by rising severity, keeping loss ratios elevated.",
    category: "Claims",
  },
  {
    id: "ibnr",
    term: "Incurred But Not Reported",
    abbr: "IBNR",
    short: "Reserves for claims that happened but haven't been reported yet.",
    long:
      "IBNR covers the statistical tail: claims where the loss event happened during the policy period but the insured hasn't told the carrier yet. Actuaries estimate IBNR using loss development triangles on historical reporting patterns. Long-tail lines (GL, D&O, WC) carry large IBNR.",
    sources: ["NAIC Schedule P", "CAS loss reserving"],
    category: "Claims",
  },
  {
    id: "fnol",
    term: "First Notice of Loss",
    abbr: "FNOL",
    short: "The first report of a claim to the carrier.",
    long:
      "FNOL is the moment a claim enters the carrier's workflow — via phone, agent, digital app, or telematics. Good FNOL capture (structured data, photos, location) compresses cycle time by days.",
    relatedStages: ["claims"],
    relatedComponents: ["claims-management"],
    category: "Claims",
  },

  // ---------------- Reinsurance ----------------
  {
    id: "quota-share",
    term: "Quota Share",
    short: "Pro-rata treaty ceding a fixed share of every risk.",
    long:
      "Reinsurer takes a fixed % of every policy's premium and every loss, and pays a ceding commission back to the cedent. Simple, capital-efficient, and the backbone of most growing carriers' programs.",
    seeAlso: ["surplus-share", "xol", "ceding-commission", "flow-reinsurance"],
    category: "Reinsurance",
  },
  {
    id: "surplus-share",
    term: "Surplus Share",
    short: "Pro-rata cession only above a stated retention line.",
    long:
      "Cedent keeps 100% of risks up to a chosen 'line' (e.g., $1M per risk) and cedes the surplus above that pro-rata. Great for books with uneven risk sizes — commercial property, marine.",
    seeAlso: ["quota-share"],
    category: "Reinsurance",
  },
  {
    id: "xol",
    term: "Excess of Loss",
    abbr: "XoL",
    short: "Non-proportional reinsurance — reinsurer pays losses above an attachment.",
    long:
      "Cedent keeps 100% of premium. Reinsurer pays losses above an attachment up to a limit. Almost always layered into a tower (e.g., $30M xs $20M, then $50M xs $50M). The industry's primary CAT defence.",
    seeAlso: ["attachment-point", "rate-on-line"],
    category: "Reinsurance",
  },
  {
    id: "ceding-commission",
    term: "Ceding Commission",
    short: "Fee paid by reinsurer to cedent on ceded premium, reimbursing acquisition costs.",
    long:
      "On a quota share, the reinsurer typically pays the cedent back 25–32% of ceded premium as ceding commission to offset the cedent's acquisition costs. Negotiating the ceding commission is where most of the economics live in a pro-rata deal.",
    category: "Reinsurance",
  },
  {
    id: "attachment-point",
    term: "Attachment Point",
    short: "Where an XoL layer starts paying.",
    long:
      "The dollar amount of loss at which a reinsurance layer starts responding. A 'Layer 1: $30M xs $20M' has an attachment of $20M and a limit of $30M. CAT layers usually attach where the cedent's PML risk bites.",
    seeAlso: ["xol", "rate-on-line"],
    category: "Reinsurance",
  },
  {
    id: "rate-on-line",
    term: "Rate on Line",
    abbr: "RoL",
    short: "Reinsurance premium as a % of the layer's limit.",
    long:
      "RoL = reinsurance premium ÷ layer limit. A $3M premium for a $30M layer is a 10% RoL. Rates-on-line rise sharply after major CAT events (e.g., post-Katrina, post-Ian) in a 'hard' reinsurance market.",
    seeAlso: ["xol", "attachment-point"],
    category: "Reinsurance",
  },
  {
    id: "flow-reinsurance",
    term: "Flow Reinsurance",
    short: "Automatic book-of-business cession to a committed reinsurer.",
    long:
      "A long-term, automatic placement of a defined book (often an MGA program) to a reinsurer. Capacity is committed in advance and cession happens under agreed UW rules. Powers most fronting / MGA structures.",
    seeAlso: ["quota-share", "fronting-carrier", "mga"],
    category: "Reinsurance",
  },
  {
    id: "facultative",
    term: "Facultative",
    short: "Per-risk reinsurance, negotiated one submission at a time.",
    long:
      "Used when a risk is too big, too unusual, or falls outside the treaty. The reinsurer underwrites the specific risk. Slow and expensive per dollar, but essential for outliers.",
    seeAlso: ["quota-share", "xol"],
    category: "Reinsurance",
  },

  // ---------------- Products & LoB ----------------
  {
    id: "do",
    term: "Directors & Officers",
    abbr: "D&O",
    short: "Management liability for public, private, and non-profit boards.",
    long:
      "Covers claims against corporate directors and officers for alleged wrongful acts: securities class actions, breach of duty, regulatory investigations. Typically written in layered towers, heavily driven by securities litigation environment.",
    seeAlso: ["eo", "side-a-dic"],
    relatedSectors: ["c-do"],
    category: "Products & LoB",
  },
  {
    id: "eo",
    term: "Errors & Omissions",
    abbr: "E&O",
    short: "Professional liability for services failure.",
    long:
      "Covers negligence claims against professionals — lawyers, accountants, tech companies, agents/brokers — for errors or omissions in delivering professional services. Long-tail, defense-heavy, triggered on a claims-made basis.",
    seeAlso: ["do"],
    relatedSectors: ["c-eo"],
    category: "Products & LoB",
  },
  {
    id: "side-a-dic",
    term: "Side A DIC",
    short: "Last-line D&O coverage for individual directors.",
    long:
      "Side A = coverage for individuals when the company can't indemnify them (usually due to insolvency or legal prohibition). DIC = Difference in Conditions, sitting above the primary D&O tower with broader terms.",
    seeAlso: ["do"],
    category: "Products & LoB",
  },
  {
    id: "surplus-lines",
    term: "Surplus Lines",
    short: "Non-admitted insurance for risks the admitted market won't take.",
    long:
      "When admitted carriers won't write a risk (unusual, high-hazard, or needs custom terms), the insured places with a surplus-lines (non-admitted) carrier through a surplus-lines broker. The carrier doesn't need state rate/form approval but the insured pays a state-specific surplus-lines tax.",
    seeAlso: ["admitted", "mga"],
    category: "Regulation",
  },
  {
    id: "admitted",
    term: "Admitted Carrier",
    short: "A carrier licensed and state-approved in the state it writes.",
    long:
      "Admitted carriers file rates and forms with the state DOI, pay into the state guaranty fund (so policyholders are protected if the carrier fails), and can write on admitted paper. The opposite is surplus-lines / non-admitted.",
    seeAlso: ["surplus-lines"],
    category: "Regulation",
  },

  // ---------------- Distribution ----------------
  {
    id: "mga",
    term: "Managing General Agent",
    abbr: "MGA",
    short: "A specialised underwriter with binding authority delegated by a carrier.",
    long:
      "An MGA underwrites and binds business on behalf of a carrier — often with pre-agreed underwriting rules and a reinsurance treaty backing the program. Carriers that don't want to build an in-house specialty UW team buy from MGAs. MGAs almost always pair with fronting carriers.",
    seeAlso: ["fronting-carrier", "flow-reinsurance", "broker"],
    category: "Distribution",
  },
  {
    id: "fronting-carrier",
    term: "Fronting Carrier",
    short: "Admitted paper for a program that cedes ~100% to reinsurers.",
    long:
      "A fronting carrier lends its admitted licences to an MGA's program, cedes almost all the risk to reinsurers, and keeps a small share plus a fronting fee (~5–10%). Crucial connector between capital markets and insurance distribution.",
    seeAlso: ["mga", "flow-reinsurance"],
    category: "Distribution",
  },
  {
    id: "broker",
    term: "Broker",
    short: "Represents the insured, not the carrier.",
    long:
      "Retail brokers (serving commercial insureds) and wholesale brokers (serving agents seeking surplus-lines capacity) represent their clients' interests. In Commercial Specialty (~85% broker-sourced) they're the dominant channel.",
    seeAlso: ["agent", "mga", "surplus-lines"],
    category: "Distribution",
  },
  {
    id: "agent",
    term: "Agent",
    short: "Represents the carrier — captive or independent.",
    long:
      "Captive agents write for a single carrier (State Farm, Allstate). Independent agents write across many carriers. Legally, agents represent the carrier (unlike brokers). Commercial lines still rely heavily on agents for small and mid-market.",
    seeAlso: ["broker"],
    category: "Distribution",
  },
  {
    id: "channel-mix",
    term: "Channel Mix",
    short: "How premium splits across distribution channels.",
    long:
      "The % of premium written through agents, brokers, direct, and embedded. Personal auto is ~60% direct; commercial specialty is 85% broker-sourced. Carriers that aren't explicit about channel mix end up over-serving the least profitable one.",
    category: "Distribution",
  },

  // ---------------- Regulation ----------------
  {
    id: "naic",
    term: "National Association of Insurance Commissioners",
    abbr: "NAIC",
    short: "The standards-setting body for US state insurance regulators.",
    long:
      "NAIC is not a regulator itself but publishes model laws, annual financial statements (the yellow/blue books), the Insurance Data Security Model Law, and financial ratios. Its InfoPro / SERFF systems are what carriers actually use day-to-day.",
    category: "Regulation",
  },
  {
    id: "rbc",
    term: "Risk-Based Capital",
    abbr: "RBC",
    short: "NAIC formula for the minimum surplus a carrier must hold.",
    long:
      "RBC is a NAIC-prescribed formula that sums capital charges for underwriting, credit, market, and operational risks, then compares to the carrier's actual surplus. Below 200% invites regulatory attention; strong carriers run 400–600%.",
    seeAlso: ["surplus", "schedule-p"],
    category: "Capital & accounting",
  },
  {
    id: "surplus",
    term: "Surplus",
    short: "Assets minus liabilities on a statutory basis — the carrier's 'equity'.",
    long:
      "Statutory surplus is what's left after obligations to policyholders. Reinsurance (especially quota share at inception) and retained earnings are the main ways to grow surplus. Think of it as the carrier's balance-sheet capacity to write new business.",
    seeAlso: ["rbc", "quota-share"],
    category: "Capital & accounting",
  },
  {
    id: "schedule-p",
    term: "Schedule P",
    short: "NAIC statutory schedule showing loss development by LoB and year.",
    long:
      "Schedule P is the historical loss triangle every P&C insurer files annually. Actuaries and analysts use it to assess reserve adequacy, development, and long-tail behaviour. It's the backbone of IBNR estimates and industry research.",
    seeAlso: ["ibnr", "loss-ratio"],
    category: "Capital & accounting",
  },
  {
    id: "serff",
    term: "SERFF",
    short: "System for Electronic Rate & Form Filing.",
    long:
      "NAIC-run system through which insurers submit rate, rule, and form filings to state insurance departments. If you're changing a coverage or price, it goes through SERFF.",
    category: "Regulation",
  },
  {
    id: "nfip",
    term: "National Flood Insurance Program",
    abbr: "NFIP",
    short: "Federally-run flood insurance program managed by FEMA.",
    long:
      "NFIP provides standard flood insurance in participating communities; federally-backed mortgages in flood hazard areas must carry it. Risk Rating 2.0 (rolled out 2021–23) reprices policies to true risk, raising cost in high-exposure areas.",
    relatedSectors: ["p-flood"],
    category: "Regulation",
  },

  // ---------------- Data & AI ----------------
  {
    id: "clue",
    term: "CLUE Report",
    short: "Comprehensive Loss Underwriting Exchange — prior-loss history.",
    long:
      "LexisNexis-operated database of auto and property claim history, usually 5–7 years back. Personal-lines underwriters rely on it for prior-loss context on submissions.",
    category: "Data & AI",
  },
  {
    id: "mvr",
    term: "MVR",
    short: "Motor Vehicle Record — state-issued driving history.",
    long:
      "Pulled from state DMVs. Shows licences, violations, accidents, and convictions. Core input into auto underwriting and rating alongside CLUE.",
    category: "Data & AI",
  },
  {
    id: "telematics",
    term: "Telematics",
    short: "UBI rating using driving behaviour data.",
    long:
      "Usage-based insurance using smartphone or OBD-II device data: mileage, hard braking, time-of-day, phone handling. Root, Metromile, and now State Farm Drive Safe & Save all rely on telematics to price more accurately.",
    seeAlso: ["cac"],
    category: "Data & AI",
  },
  {
    id: "risk-score",
    term: "Risk Score",
    short: "Aggregate UW decision score (often ML-derived).",
    long:
      "Underwriters increasingly wrap their judgment and third-party data into a 0–100 model-derived score, with cut-offs for accept/refer/decline. Good models explain their drivers; black-box scores struggle with DOI scrutiny.",
    seeAlso: ["hit-ratio"],
    relatedStages: ["underwrite"],
    category: "Data & AI",
  },
  {
    id: "fraud-score",
    term: "Fraud Score",
    short: "Probability a claim is fraudulent.",
    long:
      "Vendors (Shift, FRISS, Verisk) score every FNOL using network patterns, historical fraud rings, and anomaly detection. High scores route to SIU (Special Investigation Unit) for deep review.",
    relatedStages: ["claims"],
    category: "Data & AI",
  },
  {
    id: "risk-adjustment",
    term: "Risk Adjustment",
    short: "CMS payment adjustment by health/demographic risk.",
    long:
      "In Medicare Advantage and ACA plans, premiums from CMS are adjusted based on the enrolled members' risk scores. Accurate coding of chronic conditions materially changes payment — and has been a focus of DOJ and OIG investigations.",
    relatedSectors: ["lh-medicare", "lh-group-health"],
    category: "Regulation",
  },
];

export function glossaryById(id: string) {
  return GLOSSARY.find((t) => t.id === id);
}

export function glossaryByAbbr(abbr: string) {
  const a = abbr.toUpperCase();
  return GLOSSARY.find((t) => t.abbr?.toUpperCase() === a);
}
