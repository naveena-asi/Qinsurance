import type { BandKey } from "./tokens";
import type { LucideIcon } from "lucide-react";
import {
  LineChart,
  PackageSearch,
  Megaphone,
  UserPlus,
  ShieldCheck,
  FileText,
  Receipt,
  AlertTriangle,
  CreditCard,
  HeadphonesIcon,
  TrendingUp,
} from "lucide-react";

export type ComponentTeaser = {
  id: string;
  order: number;
  name: string;
  band: BandKey;
  icon: LucideIcon;
  blurb: string;
};

export const VALUE_CHAIN: ComponentTeaser[] = [
  { id: "market-research",       order: 1,  name: "Market Research",       band: "presale",   icon: LineChart,     blurb: "Segment, size, and signal." },
  { id: "product-development",   order: 2,  name: "Product Development",   band: "presale",   icon: PackageSearch, blurb: "Coverage forms + filings." },
  { id: "marketing-distribution",order: 3,  name: "Marketing & Distribution", band: "presale", icon: Megaphone,   blurb: "Agents, brokers, direct, digital." },
  { id: "customer-acquisition",  order: 4,  name: "Customer Acquisition",  band: "presale",   icon: UserPlus,      blurb: "Lead → quote → submit." },
  { id: "underwriting",          order: 5,  name: "Underwriting",          band: "risk",      icon: ShieldCheck,   blurb: "Risk selection + pricing." },
  { id: "policy-administration", order: 6,  name: "Policy Administration", band: "risk",      icon: FileText,      blurb: "Issue, endorse, service." },
  { id: "billing-collections",   order: 7,  name: "Billing & Collections", band: "financial", icon: Receipt,       blurb: "Invoice, collect, reconcile." },
  { id: "claims-management",     order: 8,  name: "Claims Management",     band: "service",   icon: AlertTriangle, blurb: "FNOL → adjudicate → pay." },
  { id: "payments",              order: 9,  name: "Payments",              band: "financial", icon: CreditCard,    blurb: "Indemnity, subrogation, salvage." },
  { id: "customer-service",      order: 10, name: "Customer Service",      band: "service",   icon: HeadphonesIcon,blurb: "Service, retention, NPS." },
  { id: "performance-management",order: 11, name: "Performance Management",band: "strategy",  icon: TrendingUp,    blurb: "Portfolio, loss ratio, strategy." },
];

export type LifecycleTeaser = {
  id: string;
  order: number;
  name: string;
  blurb: string;
};

export const LIFECYCLE: LifecycleTeaser[] = [
  { id: "acquire",      order: 1, name: "Acquire",       blurb: "Leads & quotes" },
  { id: "underwrite",   order: 2, name: "Underwrite",    blurb: "Risk & pricing" },
  { id: "issue",        order: 3, name: "Issue & Admin", blurb: "Bind & service" },
  { id: "bill",         order: 4, name: "Bill & Collect", blurb: "Invoice & AR" },
  { id: "claims",       order: 5, name: "Claims",         blurb: "FNOL → pay" },
  { id: "payments",     order: 6, name: "Payments",       blurb: "Indemnity & subro" },
  { id: "renew",        order: 7, name: "Renew",          blurb: "Retention" },
  { id: "reinsurance",  order: 8, name: "Reinsurance",    blurb: "Cede & retro" },
];
