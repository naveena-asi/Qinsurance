"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, BookOpen, Presentation, GitFork, Users, Target, LineChart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { OnboardingSteps } from "@/components/onboarding/OnboardingSteps";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/cn";

const GOALS = [
  { id: "learn",    title: "Learn the industry",        blurb: "End-to-end, visual, guided.", icon: BookOpen },
  { id: "present",  title: "Present to stakeholders",   blurb: "Board-ready decks, PDF exports.", icon: Presentation },
  { id: "fork",     title: "Fork & annotate",           blurb: "Save our map as yours.", icon: GitFork },
  { id: "team",     title: "Align my team",             blurb: "Shared workspace + comments.", icon: Users },
  { id: "position", title: "Position my product",       blurb: "Pin my company on the chain.", icon: Target },
  { id: "kpi",      title: "Benchmark KPIs",            blurb: "Loss ratio, CAC, retention.", icon: LineChart },
];

export default function GoalsPage() {
  const router = useRouter();
  const patch = useSession((s) => s.patchOnboarding);
  const saved = useSession((s) => s.onboarding.goals) ?? [];
  const [selected, setSelected] = useState<string[]>(saved);

  function toggle(id: string) {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  function next() {
    patch({ goals: selected });
    router.push("/onboarding/invite");
  }

  return (
    <div className="animate-fade-up space-y-10">
      <OnboardingSteps currentId="goals" />

      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">What brings you to Qinsurance?</h1>
        <p className="mt-2 text-ink-soft">Pick all that apply. We use this to tune your dashboard.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {GOALS.map((g) => {
          const active = selected.includes(g.id);
          return (
            <Card
              key={g.id}
              interactive
              onClick={() => toggle(g.id)}
              className={cn(
                "p-5",
                active && "border-brand-500 shadow-cardHover ring-2 ring-brand-300/50",
              )}
            >
              <div className="flex items-start gap-3">
                <span className={`w-10 h-10 rounded-tile flex items-center justify-center transition ${
                  active ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-700"
                }`}>
                  <g.icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-semibold text-ink">{g.title}</div>
                  <p className="text-sm text-ink-soft mt-1 leading-snug">{g.blurb}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={() => router.back()}>Back</Button>
        <Button onClick={next} disabled={selected.length === 0}>
          Continue <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
