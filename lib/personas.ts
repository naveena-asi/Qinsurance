import type { LucideIcon } from "lucide-react";
import {
  Building2,
  ShieldCheck,
  FileCheck2,
  Users,
  Handshake,
  Briefcase,
  Layers,
  Rocket,
  GraduationCap,
  Lightbulb,
  TrendingUp,
  Calculator,
  Shield,
  Network,
} from "lucide-react";

export type PersonaId =
  | "CARRIER_EXEC"
  | "UNDERWRITER"
  | "CLAIMS"
  | "AGENT"
  | "BROKER"
  | "MGA"
  | "REINSURER"
  | "INSURTECH"
  | "STUDENT"
  | "ADVISOR"
  | "INVESTOR"
  | "ACTUARY"
  | "RISK_MGR"
  | "REINS_BROKER";

export type Persona = {
  id: PersonaId;
  title: string;
  blurb: string;
  icon: LucideIcon;
  defaultRoute: string;
};

export const PERSONAS: Persona[] = [
  {
    id: "CARRIER_EXEC",
    title: "Carrier Strategy / Ops",
    blurb: "Align leadership on the value chain and where to place the next bet.",
    icon: Building2,
    defaultRoute: "/chain?overlay=on",
  },
  {
    id: "UNDERWRITER",
    title: "Underwriter",
    blurb: "See upstream signals and downstream claims feedback into UW decisions.",
    icon: ShieldCheck,
    defaultRoute: "/carrier/uw-desk",
  },
  {
    id: "CLAIMS",
    title: "Claims Manager / Adjuster",
    blurb: "Step-through FNOL → adjudicate → pay → subrogate with fraud flags.",
    icon: FileCheck2,
    defaultRoute: "/carrier/claims-desk",
  },
  {
    id: "AGENT",
    title: "Independent / Captive Agent",
    blurb: "Position your role to prospects and carriers in the distribution chain.",
    icon: Users,
    defaultRoute: "/agency",
  },
  {
    id: "BROKER",
    title: "Retail / Wholesale Broker",
    blurb: "Client-ready explanation of Commercial, Specialty, and reinsurance value.",
    icon: Handshake,
    defaultRoute: "/broker",
  },
  {
    id: "MGA",
    title: "MGA / Program Administrator",
    blurb: "Show carriers how MGA authority compresses UW + binding.",
    icon: Briefcase,
    defaultRoute: "/mga",
  },
  {
    id: "REINSURER",
    title: "Reinsurer / Retrocession",
    blurb: "Teach cedents about treaty, facultative, and flow reinsurance.",
    icon: Layers,
    defaultRoute: "/reinsurer",
  },
  {
    id: "INSURTECH",
    title: "Insurtech Founder / Analyst",
    blurb: "Position your product on the chain; identify white space.",
    icon: Rocket,
    defaultRoute: "/chain?overlay=on&edit=pins",
  },
  {
    id: "STUDENT",
    title: "Student / Regulator",
    blurb: "Learn the industry end-to-end with guided animation and glossary.",
    icon: GraduationCap,
    defaultRoute: "/flow?animation=autoplay&glossary=open",
  },
  {
    id: "ADVISOR",
    title: "Strategy Advisor / Consultant",
    blurb: "Pitch decks, market entry memos, M&A advisory work — fast.",
    icon: Lightbulb,
    defaultRoute: "/templates",
  },
  {
    id: "INVESTOR",
    title: "Investor / M&A Banker",
    blurb: "Insurance M&A pipeline, comps, diligence checklists, sector deep-dives.",
    icon: TrendingUp,
    defaultRoute: "/ma",
  },
  {
    id: "ACTUARY",
    title: "Actuary",
    blurb: "Pricing, reserving, Schedule P, loss-development triangles.",
    icon: Calculator,
    defaultRoute: "/carrier/schedule-p",
  },
  {
    id: "RISK_MGR",
    title: "Corporate Risk Manager",
    blurb: "Captive, large-deductible programs, retained loss reporting.",
    icon: Shield,
    defaultRoute: "/captive",
  },
  {
    id: "REINS_BROKER",
    title: "Reinsurance Broker",
    blurb: "Treaty placements, layered programs, retrocession, Lloyd's market.",
    icon: Network,
    defaultRoute: "/reinsurer/treaties",
  },
];

export function personaById(id: PersonaId | undefined | null): Persona | undefined {
  if (!id) return undefined;
  return PERSONAS.find((p) => p.id === id);
}
