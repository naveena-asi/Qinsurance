"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Building2, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { OnboardingSteps } from "@/components/onboarding/OnboardingSteps";
import { useSession } from "@/lib/session";

const LOBS = [
  "Personal P&C",
  "Commercial P&C",
  "Life & Annuities",
  "Health",
  "Specialty",
  "Reinsurance",
];

export default function ProfilePage() {
  const router = useRouter();
  const patch = useSession((s) => s.patchOnboarding);
  const state = useSession((s) => s.onboarding);

  const [accountType, setAccountType] = useState<"INDIVIDUAL" | "ENTITY">(
    state.accountType ?? "ENTITY",
  );
  const [companyName, setCompanyName] = useState(state.companyName ?? "");
  const [role, setRole] = useState(state.role ?? "");
  const [lob, setLob] = useState(state.lineOfBusiness ?? "");

  function next(e: React.FormEvent) {
    e.preventDefault();
    patch({
      accountType,
      companyName,
      role,
      lineOfBusiness: lob,
      country: "US",
    });
    router.push("/onboarding/goals");
  }

  return (
    <form onSubmit={next} className="animate-fade-up space-y-10">
      <OnboardingSteps currentId="profile" />

      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Basic profile</h1>
        <p className="mt-2 text-ink-soft">Let&apos;s start with some basic details about you.</p>
      </div>

      <Card className="p-6 md:p-8 space-y-6">
        {/* Account type toggle */}
        <div>
          <label className="qi-label">Account type</label>
          <div className="grid grid-cols-2 gap-3">
            <ToggleCard
              active={accountType === "INDIVIDUAL"}
              onClick={() => setAccountType("INDIVIDUAL")}
              icon={<User className="w-4 h-4" />}
              title="Individual"
              subtitle="Student, consultant, founder"
            />
            <ToggleCard
              active={accountType === "ENTITY"}
              onClick={() => setAccountType("ENTITY")}
              icon={<Building2 className="w-4 h-4" />}
              title="Company"
              subtitle="Carrier, broker, MGA, reinsurer"
            />
          </div>
        </div>

        {accountType === "ENTITY" && (
          <div>
            <label className="qi-label">Company name</label>
            <Input
              placeholder="Acme Insurance Group"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="qi-label">Your role</label>
            <Input
              placeholder="VP Underwriting, Claims Manager, etc."
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="qi-label">Primary line of business</label>
            <div className="relative">
              <select
                className="qi-input appearance-none pr-9"
                value={lob}
                onChange={(e) => setLob(e.target.value)}
                required
              >
                <option value="">Select…</option>
                {LOBS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-mute">▾</span>
            </div>
          </div>
        </div>

        <div className="text-xs text-ink-mute">
          This calibrates the default map, KPIs, and insurtech overlay for your persona.
        </div>
      </Card>

      <div className="flex items-center justify-between gap-3">
        <Button variant="ghost" type="button" onClick={() => router.back()}>Back</Button>
        <Button type="submit">Continue <ArrowRight className="w-4 h-4" /></Button>
      </div>
    </form>
  );
}

function ToggleCard({
  active,
  onClick,
  icon,
  title,
  subtitle,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left rounded-card border transition p-4 ${
        active
          ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-300/50"
          : "border-ink-line bg-white hover:border-brand-300"
      }`}
    >
      <div className="flex items-center gap-2">
        <span className={`w-8 h-8 rounded-tile flex items-center justify-center ${
          active ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-700"
        }`}>
          {icon}
        </span>
        <div>
          <div className="font-semibold text-ink text-sm">{title}</div>
          <div className="text-xs text-ink-mute">{subtitle}</div>
        </div>
      </div>
    </button>
  );
}
