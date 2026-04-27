"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useSession } from "@/lib/session";
import { useWorkspace, type Plan } from "@/lib/workspace";
import { cn } from "@/lib/cn";

type Tier = {
  id: Plan;
  name: string;
  priceMonthly: number | "Custom";
  blurb: string;
  features: string[];
  cta: string;
  highlight?: boolean;
};

const TIERS: Tier[] = [
  {
    id: "FREE",
    name: "Free",
    priceMonthly: 0,
    blurb: "For individuals exploring the map.",
    features: [
      "All 11 value-chain components",
      "All 8 lifecycle stages",
      "All 22 sub-sectors + compare mode",
      "Reinsurance module + simulator",
      "Glossary (35+ terms)",
      "Personal workspace (1 member)",
      "PNG + PDF export",
    ],
    cta: "Start free",
  },
  {
    id: "TEAM",
    name: "Team",
    priceMonthly: 39,
    blurb: "For carriers, brokers, and MGAs working together.",
    features: [
      "Everything in Free",
      "Unlimited team members",
      "Workspace annotations + comments",
      "Private forks of the map",
      "iframe embeds (16:9 / 4:3 / card)",
      "Persona-aware PDF reports with your logo",
      "Priority email support",
    ],
    cta: "Upgrade to Team",
    highlight: true,
  },
  {
    id: "ENTERPRISE",
    name: "Enterprise",
    priceMonthly: "Custom",
    blurb: "For programs, large carriers, and reinsurers.",
    features: [
      "Everything in Team",
      "SSO (SAML / OIDC)",
      "Custom insurtech directory",
      "Admin content editor (your terms)",
      "Dedicated support + SLA",
      "Procurement + DPA",
      "Custom exports + render-worker quota",
    ],
    cta: "Contact sales",
  },
];

export default function PricingPage() {
  const router = useRouter();
  const user = useSession((s) => s.user);
  const workspaces = useWorkspace((s) => s.workspaces);
  const currentId = useWorkspace((s) => s.currentWorkspaceId);
  const setPlan = useWorkspace((s) => s.setPlan);
  const current = workspaces.find((w) => w.id === currentId);

  function choose(tier: Tier) {
    if (tier.id === "ENTERPRISE") {
      window.location.href = "mailto:sales@qinsurance.co?subject=Enterprise%20plan";
      return;
    }
    if (!user) {
      router.push("/signup");
      return;
    }
    if (!current) {
      router.push("/workspace");
      return;
    }
    setPlan(current.id, tier.id);
    router.push("/workspace");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <section className="max-w-6xl mx-auto w-full px-6 pt-14 pb-8 text-center">
        <span className="qi-chip">
          <Sparkles className="w-3.5 h-3.5" /> Simple pricing
        </span>
        <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-ink">
          Free for individuals.
          <br />
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(90deg,#8633B8 0%,#9c4dcc 50%,#9c4dcc 100%)" }}
          >
            Team plan for the real work.
          </span>
        </h1>
        <p className="mt-4 text-ink-soft max-w-2xl mx-auto">
          Explore the whole map for free. Upgrade when you need annotations, private forks, embeds, and persona-aware PDF reports.
        </p>
      </section>

      <section className="max-w-6xl mx-auto w-full px-6 pb-16 grid lg:grid-cols-3 gap-4">
        {TIERS.map((t) => {
          const isCurrent = current?.plan === t.id;
          return (
            <Card
              key={t.id}
              className={cn(
                "p-6 relative",
                t.highlight && "ring-2 ring-brand-300 shadow-cardHover",
              )}
            >
              {t.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-white bg-gradient-to-r from-brand-600 to-pink-600 px-2.5 py-1 rounded-full">
                  Most popular
                </span>
              )}
              <div className="text-sm font-bold text-ink">{t.name}</div>
              <div className="mt-3 flex items-end gap-1">
                <div className="text-4xl font-bold text-ink tracking-tight">
                  {t.priceMonthly === "Custom" ? "Custom" : `$${t.priceMonthly}`}
                </div>
                {t.priceMonthly !== "Custom" && (
                  <div className="text-sm text-ink-mute mb-1.5">/ user / month</div>
                )}
              </div>
              <div className="mt-2 text-sm text-ink-soft">{t.blurb}</div>

              <Button
                className="w-full mt-5"
                variant={t.highlight ? "primary" : "secondary"}
                onClick={() => choose(t)}
                disabled={isCurrent}
              >
                {isCurrent ? "Current plan" : t.cta}
                {!isCurrent && <ArrowRight className="w-4 h-4" />}
              </Button>

              <ul className="mt-5 space-y-2">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
      </section>

      {/* Notes */}
      <section className="max-w-6xl mx-auto w-full px-6 pb-20">
        <Card className="p-6 text-center">
          <div className="text-sm text-ink-soft max-w-2xl mx-auto">
            <b className="text-ink">Note on this build:</b> Stripe billing is wired as a UI flow only in the local preview —
            clicking <b>Upgrade to Team</b> instantly sets the plan on your current workspace in local storage. Real card capture,
            invoices, and dunning land with the production deployment alongside Auth.js + Neon + Stripe webhooks.
          </div>
        </Card>
      </section>

      <SiteFooter />
    </div>
  );
}
