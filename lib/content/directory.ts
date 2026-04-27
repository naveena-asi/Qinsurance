/**
 * Distribution directory — carriers, brokers, MGAs, wholesalers participating
 * in the Qinsurance Atlas demo. All numbers/specifics are illustrative and
 * tied to publicly-known company positioning (no NDA-style data).
 */

export type CompanyType = "CARRIER" | "BROKER" | "WHOLESALER" | "MGA";

export type Company = {
  id: string;                       // slug
  name: string;
  type: CompanyType;
  tagline: string;
  description: string;
  hq: string;                       // city, state
  founded: number;
  employees: string;                // "10,000+" etc
  // Carriers
  amBest?: "A++" | "A+" | "A" | "A-" | "B++" | "B+" | "B" | "Not rated";
  gwpUsdBillions?: number;
  combinedRatio?: number;           // typical
  // Coverage scope
  lobs: string[];                   // line of business labels
  states: "All 50" | "50 + DC" | "Selected";
  selectedStates?: string[];
  appetite: string[];               // bullets
  appetiteRedFlags?: string[];      // declines
  channelsServed?: ("Independent agent" | "Captive agent" | "Broker" | "Direct" | "Embedded")[];
  // Connect
  contactEmail: string;
  appointmentLeadTimeDays: number;
  ratesByApi: boolean;              // quote API available?
  // Visual
  brandHue: number;                 // hue 0-360 for avatar
  highlight?: boolean;              // featured
};

const c = (h: number): Company["brandHue"] => h;

export const COMPANIES: Company[] = [
  // ---------------- Carriers ----------------
  {
    id: "pinnacle-pc",
    name: "Pinnacle P&C",
    type: "CARRIER",
    tagline: "Mid-market commercial property + casualty.",
    description:
      "Regional carrier focused on commercial property, GL, and small-fleet auto in the Sun Belt. Quota-share-led capital structure with Munich Re flow treaty. Demo carrier used across Qinsurance worked examples.",
    hq: "Austin, TX",
    founded: 2014,
    employees: "1,200",
    amBest: "A-",
    gwpUsdBillions: 0.6,
    combinedRatio: 96,
    lobs: ["Commercial Property", "General Liability", "Workers' Comp", "Commercial Auto"],
    states: "Selected",
    selectedStates: ["TX", "OK", "AR", "LA", "NM", "AZ"],
    appetite: [
      "Property TIV $250k–$10M",
      "Class codes ex-construction, ex-cannabis",
      "<2 prior losses in 5y",
      "Full sprinkler protection on >$2M TIV",
    ],
    appetiteRedFlags: ["Habitational over 4 stories", "Wood-frame restaurants"],
    channelsServed: ["Independent agent", "Broker"],
    contactEmail: "submissions@pinnaclepc.demo",
    appointmentLeadTimeDays: 14,
    ratesByApi: true,
    brandHue: c(265),
    highlight: true,
  },
  {
    id: "meridian-mutual",
    name: "Meridian Mutual",
    type: "CARRIER",
    tagline: "Personal lines + small commercial mutual.",
    description:
      "Member-owned mutual writing homeowners, personal auto, and small business in the Midwest. Strong policyholder-dividend tradition. Heavy independent-agent distribution.",
    hq: "Columbus, OH",
    founded: 1936,
    employees: "3,500",
    amBest: "A+",
    gwpUsdBillions: 4.2,
    combinedRatio: 95,
    lobs: ["Homeowners", "Personal Auto", "Renters", "Small Commercial Property", "BOP"],
    states: "Selected",
    selectedStates: ["OH", "IN", "MI", "PA", "WV", "KY", "IA", "IL", "WI", "MO"],
    appetite: [
      "Standard auto + home in Midwest",
      "BOP for class 1–4 risks",
      "Multi-line bundling preferred",
    ],
    channelsServed: ["Independent agent", "Captive agent"],
    contactEmail: "agents@meridianmutual.demo",
    appointmentLeadTimeDays: 21,
    ratesByApi: true,
    brandHue: c(220),
  },
  {
    id: "summit-specialty",
    name: "Summit Specialty",
    type: "CARRIER",
    tagline: "Specialty E&S — D&O, E&O, Cyber.",
    description:
      "Surplus-lines specialty carrier for management liability (D&O), professional liability (E&O), and stand-alone cyber. Excess and umbrella towers up to $25M.",
    hq: "New York, NY",
    founded: 2008,
    employees: "850",
    amBest: "A",
    gwpUsdBillions: 1.4,
    combinedRatio: 94,
    lobs: ["D&O", "E&O", "Cyber", "Excess Liability", "Umbrella"],
    states: "All 50",
    appetite: [
      "Public + private D&O up to $10M primary",
      "Tech / finance / healthcare E&O",
      "Cyber for $100M–$1B revenue",
    ],
    appetiteRedFlags: ["Cannabis", "Pre-IPO crypto"],
    channelsServed: ["Broker"],
    contactEmail: "newbiz@summitspecialty.demo",
    appointmentLeadTimeDays: 10,
    ratesByApi: false,
    brandHue: c(310),
  },
  {
    id: "harbor-indemnity",
    name: "Harbor Indemnity",
    type: "CARRIER",
    tagline: "Marine, energy, and inland marine specialty.",
    description:
      "Specialty E&S writer for ocean marine, hull, P&I, energy, and inland marine. Lloyd's-syndicate alignment for hull capacity.",
    hq: "Houston, TX",
    founded: 1998,
    employees: "420",
    amBest: "A",
    gwpUsdBillions: 0.9,
    combinedRatio: 98,
    lobs: ["Ocean Marine", "Inland Marine", "Energy", "Hull"],
    states: "All 50",
    appetite: [
      "Cargo on ocean vessels (ex-Red Sea)",
      "Onshore + offshore energy ex-political risk",
      "Inland marine for builders' risk + transit",
    ],
    channelsServed: ["Broker", "Independent agent"],
    contactEmail: "underwriting@harborindemnity.demo",
    appointmentLeadTimeDays: 7,
    ratesByApi: false,
    brandHue: c(195),
  },
  {
    id: "cascade-insurance-group",
    name: "Cascade Insurance Group",
    type: "CARRIER",
    tagline: "Personal + commercial in the Pacific NW.",
    description:
      "West-coast multi-line carrier known for wildfire-aware homeowners underwriting and standard commercial in OR/WA/CA.",
    hq: "Portland, OR",
    founded: 1972,
    employees: "2,100",
    amBest: "A",
    gwpUsdBillions: 2.1,
    combinedRatio: 99,
    lobs: ["Homeowners", "Commercial Property", "Personal Auto", "Workers' Comp"],
    states: "Selected",
    selectedStates: ["OR", "WA", "CA", "ID", "NV"],
    appetite: [
      "Wildfire-mitigated homes (Class 1–3)",
      "Commercial property TIV $500k–$25M",
      "WC for class codes 0–4",
    ],
    appetiteRedFlags: ["Tier 4 wildfire zones"],
    channelsServed: ["Independent agent"],
    contactEmail: "submissions@cascadegroup.demo",
    appointmentLeadTimeDays: 18,
    ratesByApi: true,
    brandHue: c(160),
  },
  {
    id: "ironwood-re",
    name: "Ironwood Re",
    type: "CARRIER",
    tagline: "Reinsurer — quota share + property cat.",
    description:
      "Reinsurer for primary carriers seeking flow treaty capacity and property CAT XoL. Bermuda-domiciled with US ops in CT.",
    hq: "Hartford, CT",
    founded: 2003,
    employees: "300",
    amBest: "A+",
    gwpUsdBillions: 2.8,
    combinedRatio: 92,
    lobs: ["Reinsurance — Property CAT", "Reinsurance — Casualty", "Flow / quota share"],
    states: "All 50",
    appetite: ["Carrier programs $50M+ ceded premium"],
    channelsServed: ["Broker"],
    contactEmail: "treaty@ironwoodre.demo",
    appointmentLeadTimeDays: 30,
    ratesByApi: false,
    brandHue: c(15),
  },
  {
    id: "lakeshore-mutual",
    name: "Lakeshore Mutual",
    type: "CARRIER",
    tagline: "Farm + small commercial mutual.",
    description:
      "Cooperative mutual writing farm, agribusiness, and small-town commercial in the upper Midwest.",
    hq: "Madison, WI",
    founded: 1906,
    employees: "750",
    amBest: "A",
    gwpUsdBillions: 0.4,
    combinedRatio: 97,
    lobs: ["Farm Owners", "Crop", "Small Commercial", "Personal Auto"],
    states: "Selected",
    selectedStates: ["WI", "MN", "IA", "MI", "ND", "SD"],
    appetite: ["Farms <2,000 acres", "BOP for ag retailers", "Auto bundled with farm"],
    channelsServed: ["Independent agent"],
    contactEmail: "agents@lakeshoremutual.demo",
    appointmentLeadTimeDays: 14,
    ratesByApi: false,
    brandHue: c(140),
  },

  // ---------------- Brokers ----------------
  {
    id: "axis-brokerage",
    name: "Axis Commercial Brokerage",
    type: "BROKER",
    tagline: "Mid-market retail broker — Commercial P&C.",
    description:
      "Full-service retail broker for $5M–$250M revenue businesses. Specialises in Commercial P&C, employee benefits, and management liability.",
    hq: "Chicago, IL",
    founded: 2002,
    employees: "640",
    lobs: ["Commercial P&C", "D&O", "E&O", "Employee Benefits", "Cyber"],
    states: "All 50",
    appetite: ["Mid-market construction, manufacturing, professional services", "Multi-line accounts"],
    channelsServed: ["Broker"],
    contactEmail: "newbiz@axiscommercial.demo",
    appointmentLeadTimeDays: 5,
    ratesByApi: false,
    brandHue: c(285),
  },
  {
    id: "harbor-broker-network",
    name: "Harbor Broker Network",
    type: "BROKER",
    tagline: "Independent retail broker — Personal & SMB.",
    description:
      "Independent agency network with 240 storefronts across the Sun Belt. Personal lines and SMB commercial.",
    hq: "Tampa, FL",
    founded: 1988,
    employees: "1,400",
    lobs: ["Personal Auto", "Homeowners", "Small Commercial", "BOP"],
    states: "Selected",
    selectedStates: ["FL", "GA", "TX", "AZ", "NV", "AL", "SC", "NC"],
    appetite: ["Personal auto + home bundles", "SMB up to $5M revenue"],
    channelsServed: ["Independent agent"],
    contactEmail: "carriers@harborbroker.demo",
    appointmentLeadTimeDays: 3,
    ratesByApi: true,
    brandHue: c(40),
  },
  {
    id: "stonecourt-advisory",
    name: "Stonecourt Risk Advisory",
    type: "BROKER",
    tagline: "Large-account risk management broker.",
    description:
      "Boutique risk advisory for Fortune 1000 accounts — global property programs, complex casualty, cyber, M&A reps & warranties.",
    hq: "New York, NY",
    founded: 2011,
    employees: "320",
    lobs: ["Global Property", "Excess Casualty", "Cyber", "Reps & Warranties", "Captives"],
    states: "All 50",
    appetite: ["Fortune 1000 accounts only"],
    channelsServed: ["Broker"],
    contactEmail: "advisory@stonecourt.demo",
    appointmentLeadTimeDays: 7,
    ratesByApi: false,
    brandHue: c(0),
  },

  // ---------------- Wholesalers ----------------
  {
    id: "amwest-wholesale",
    name: "AmWest Wholesale",
    type: "WHOLESALER",
    tagline: "E&S wholesale broker — broad spectrum.",
    description:
      "National wholesale broker placing surplus-lines and specialty risks for retail brokers. Property, casualty, professional, and management liability.",
    hq: "Atlanta, GA",
    founded: 1995,
    employees: "950",
    lobs: ["E&S Property", "E&S Casualty", "Professional", "Management Liability", "Specialty"],
    states: "All 50",
    appetite: ["Distressed property", "Excess casualty layers", "Tech E&O"],
    channelsServed: ["Broker"],
    contactEmail: "submit@amwestwholesale.demo",
    appointmentLeadTimeDays: 4,
    ratesByApi: false,
    brandHue: c(330),
  },
  {
    id: "specialty-tower",
    name: "Specialty Tower Group",
    type: "WHOLESALER",
    tagline: "Excess + umbrella wholesale specialist.",
    description:
      "Wholesale specialist for excess casualty and umbrella towers — strong relationships with London, Bermuda, and US-domestic markets.",
    hq: "Dallas, TX",
    founded: 2007,
    employees: "180",
    lobs: ["Excess Liability", "Umbrella", "Lead Umbrella", "Layered Property"],
    states: "All 50",
    appetite: ["Towers $5M to $200M", "Tough class codes welcome"],
    channelsServed: ["Broker"],
    contactEmail: "newbiz@specialtytower.demo",
    appointmentLeadTimeDays: 6,
    ratesByApi: false,
    brandHue: c(255),
  },

  // ---------------- MGAs ----------------
  {
    id: "blueline-cyber",
    name: "BlueLine Cyber MGA",
    type: "MGA",
    tagline: "Cyber-only MGA for SMB and mid-market.",
    description:
      "MGA underwriting cyber + tech E&O for $1M–$1B revenue companies. Hygiene-based UW (MFA, EDR, backups). Backed by an Ironwood Re flow treaty.",
    hq: "San Francisco, CA",
    founded: 2019,
    employees: "140",
    lobs: ["Cyber", "Tech E&O", "Crime / Social Engineering"],
    states: "All 50",
    appetite: [
      "Companies with MFA + EDR + offline backups",
      "Tech / SaaS / professional services",
      "Limits to $5M primary",
    ],
    appetiteRedFlags: ["No MFA on email", "Healthcare without HIPAA program"],
    channelsServed: ["Broker", "Independent agent"],
    contactEmail: "submissions@bluelinecyber.demo",
    appointmentLeadTimeDays: 4,
    ratesByApi: true,
    brandHue: c(190),
    highlight: true,
  },
  {
    id: "trailmark-program",
    name: "TrailMark Program Administrator",
    type: "MGA",
    tagline: "MGA for trucking & transportation.",
    description:
      "Program administrator for trucking, transportation, and logistics. Telematics-driven UW with on-board video. Fronted by Pinnacle P&C.",
    hq: "Memphis, TN",
    founded: 2017,
    employees: "210",
    lobs: ["Commercial Auto — Trucking", "Motor Carrier", "Cargo"],
    states: "Selected",
    selectedStates: ["TN", "AR", "MS", "AL", "GA", "TX", "OK", "MO", "KY", "IL", "IN"],
    appetite: ["Long-haul fleets 5–250 power units", "Telematics + dashcam mandatory"],
    appetiteRedFlags: ["New ventures <2y", "Ice / refrigerated without GPS"],
    channelsServed: ["Independent agent", "Broker"],
    contactEmail: "submissions@trailmarkprogram.demo",
    appointmentLeadTimeDays: 6,
    ratesByApi: true,
    brandHue: c(85),
  },
  {
    id: "fairhaven-pet",
    name: "Fairhaven Pet MGA",
    type: "MGA",
    tagline: "Pet medical insurance MGA — direct + embedded.",
    description:
      "Direct-to-consumer and embedded (vet networks, retailers) pet insurance MGA. Fronted by a national carrier; reinsured by a panel.",
    hq: "Boston, MA",
    founded: 2020,
    employees: "95",
    lobs: ["Pet Insurance"],
    states: "All 50",
    appetite: ["Dogs + cats, all ages, all breeds"],
    channelsServed: ["Direct", "Embedded"],
    contactEmail: "partnerships@fairhavenpet.demo",
    appointmentLeadTimeDays: 5,
    ratesByApi: true,
    brandHue: c(20),
  },
  {
    id: "atrium-equine",
    name: "Atrium Equine MGA",
    type: "MGA",
    tagline: "Niche MGA — equine + livestock.",
    description:
      "MGA for equine mortality, livestock, and farm-related risks. Lloyd's-aligned capacity for high-value horses.",
    hq: "Lexington, KY",
    founded: 2010,
    employees: "55",
    lobs: ["Equine Mortality", "Livestock", "Farm — niche"],
    states: "All 50",
    appetite: ["Performance horses $10k–$5M value", "Cattle herds 50–5,000 head"],
    channelsServed: ["Broker", "Independent agent"],
    contactEmail: "underwriting@atriumequine.demo",
    appointmentLeadTimeDays: 8,
    ratesByApi: false,
    brandHue: c(50),
  },
];

export const TYPE_LABEL: Record<CompanyType, string> = {
  CARRIER: "Carriers",
  BROKER: "Brokers",
  WHOLESALER: "Wholesalers",
  MGA: "MGAs",
};

export const TYPE_BLURB: Record<CompanyType, string> = {
  CARRIER: "Carry the risk on their balance sheet.",
  BROKER: "Represent the insured.",
  WHOLESALER: "Place E&S / surplus-lines through retail brokers.",
  MGA: "Underwrite + bind on behalf of carriers under delegated authority.",
};

export function companiesByType(t: CompanyType) {
  return COMPANIES.filter((c) => c.type === t);
}

export function companyById(id: string) {
  return COMPANIES.find((c) => c.id === id);
}
