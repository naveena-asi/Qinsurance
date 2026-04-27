/**
 * Per-component operational features. The Value Chain component drawer
 * shows these as "Run this component" links so each box on the chain has
 * real interactive features behind it.
 */

import type { LucideIcon } from "lucide-react";
import {
  Building2, Users, UserPlus, BookOpen, ShieldCheck, FileText, Receipt,
  AlertTriangle, CreditCard, RefreshCcw, BarChart3, PlayCircle, Layers,
} from "lucide-react";

export type ComponentFeature = {
  href: string;
  title: string;
  blurb: string;
  icon: LucideIcon;
  cta?: string;          // e.g. "Open", "Run", "List my company"
  external?: boolean;    // visual hint
};

export const FEATURES_BY_COMPONENT: Record<string, ComponentFeature[]> = {
  "market-research": [
    {
      href: "/sectors",
      title: "Sub-sector explorer",
      blurb: "Compare loss ratio, combined ratio, distribution mix, growth across 22 sub-sectors.",
      icon: BarChart3,
    },
    {
      href: "/sectors/compare",
      title: "Compare mode",
      blurb: "Pick 2–3 sub-sectors and see them side-by-side.",
      icon: Layers,
    },
  ],
  "product-development": [
    {
      href: "/glossary",
      title: "Glossary",
      blurb: "35 terms — coverage forms, ISO codes, KPIs, regulatory.",
      icon: BookOpen,
    },
  ],
  "marketing-distribution": [
    {
      href: "/directory",
      title: "Distribution directory",
      blurb: "Carriers, brokers, wholesalers, MGAs in the network. Search by LoB / state.",
      icon: Building2,
      cta: "Open directory",
    },
    {
      href: "/directory/onboard",
      title: "List my company",
      blurb: "7-step partner onboarding — type, profile, coverage, appetite, compliance, contact.",
      icon: UserPlus,
      cta: "Onboard",
    },
  ],
  "customer-acquisition": [
    {
      href: "/leads",
      title: "Leads",
      blurb: "Capture inbound leads, qualify them, match each to the right partner.",
      icon: Users,
      cta: "Open leads",
    },
    {
      href: "/leads/new",
      title: "New lead",
      blurb: "Create a lead from any source — agent portal, direct, paid search, embedded.",
      icon: UserPlus,
      cta: "New lead",
    },
    {
      href: "/flow/acquire/try",
      title: "Acquire flow (5 screens)",
      blurb: "Lead source → contact → eligibility → prefill → quote.",
      icon: PlayCircle,
      cta: "Run flow",
    },
  ],
  "underwriting": [
    {
      href: "/flow/underwrite/try",
      title: "Underwrite flow (6 screens)",
      blurb: "Review → risk score → pricing → endorsements → treaty → bind.",
      icon: ShieldCheck,
      cta: "Run flow",
    },
  ],
  "policy-administration": [
    {
      href: "/flow/issue/try",
      title: "Issue & Administer flow",
      blurb: "Bound risk summary → policy number → dec page → delivery.",
      icon: FileText,
      cta: "Run flow",
    },
  ],
  "billing-collections": [
    {
      href: "/flow/bill/try",
      title: "Bill & Collect flow",
      blurb: "Plan + cadence + method → installment schedule → mark paid → DSO.",
      icon: Receipt,
      cta: "Run flow",
    },
  ],
  "claims-management": [
    {
      href: "/flow/claims/try",
      title: "Claims flow (7 screens)",
      blurb: "FNOL → coverage → triage → reserve → assign → settle → close.",
      icon: AlertTriangle,
      cta: "Run flow",
    },
  ],
  "payments": [
    {
      href: "/flow/payments/try",
      title: "Payments flow",
      blurb: "Approved claim → breakdown (deductible, LAE, subro, salvage) → disburse.",
      icon: CreditCard,
      cta: "Run flow",
    },
  ],
  "customer-service": [
    {
      href: "/flow/renew/try",
      title: "Renew / Retain flow",
      blurb: "Reprice with loss experience → retention curve → send offer or non-renew.",
      icon: RefreshCcw,
      cta: "Run flow",
    },
  ],
  "performance-management": [
    {
      href: "/reinsurance/simulator",
      title: "Cession simulator",
      blurb: "Move the ceded-% slider — see surplus relief and combined ratio respond live.",
      icon: BarChart3,
      cta: "Open simulator",
    },
    {
      href: "/reinsurance",
      title: "Reinsurance module",
      blurb: "Treaty / facultative / flow tabs with diagrams, plus the simulator.",
      icon: Layers,
      cta: "Open module",
    },
  ],
};

export function featuresForComponent(id: string): ComponentFeature[] {
  return FEATURES_BY_COMPONENT[id] ?? [];
}
