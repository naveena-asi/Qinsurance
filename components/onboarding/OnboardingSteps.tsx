"use client";
import { Stepper, type Step } from "@/components/ui/Stepper";

export const STEPS: Step[] = [
  { id: "persona", label: "Persona" },
  { id: "profile", label: "Profile" },
  { id: "goals", label: "Goals" },
  { id: "invite", label: "Invite" },
];

export function OnboardingSteps({ currentId }: { currentId: string }) {
  const idx = STEPS.findIndex((s) => s.id === currentId);
  return <Stepper steps={STEPS} currentIndex={Math.max(0, idx)} />;
}
