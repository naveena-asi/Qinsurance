"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { OnboardingSteps } from "@/components/onboarding/OnboardingSteps";
import { PERSONAS, type PersonaId } from "@/lib/personas";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/cn";

export default function PersonaPage() {
  const router = useRouter();
  const patch = useSession((s) => s.patchOnboarding);
  const saved = useSession((s) => s.onboarding.persona);
  const [selected, setSelected] = useState<PersonaId | undefined>(saved);

  function next() {
    if (!selected) return;
    patch({ persona: selected });
    router.push("/onboarding/profile");
  }

  return (
    <div className="animate-fade-up space-y-10">
      <OnboardingSteps currentId="persona" />

      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Choose your persona</h1>
        <p className="mt-2 text-ink-soft">
          We&apos;ll tailor the map — value chain, lifecycle, reinsurance, and insurtech overlay — to what matters to you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {PERSONAS.map((p) => {
          const isSelected = selected === p.id;
          return (
            <Card
              key={p.id}
              interactive
              onClick={() => setSelected(p.id)}
              className={cn(
                "p-5 transition",
                isSelected && "border-brand-500 shadow-cardHover ring-2 ring-brand-300/50",
              )}
            >
              <div className="flex items-start gap-3">
                <IconTile icon={<p.icon />} band="presale" />
                <div className="min-w-0">
                  <div className="font-semibold text-ink">{p.title}</div>
                  <p className="text-sm text-ink-soft mt-1 leading-snug">{p.blurb}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="flex items-center justify-end gap-3">
        <Button variant="ghost" onClick={() => router.back()}>Back</Button>
        <Button onClick={next} disabled={!selected}>
          Continue <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
