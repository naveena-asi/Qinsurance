"use client";

import { useSession } from "@/lib/session";

/**
 * One-click demo account seed. Logs in a fictional carrier strategy lead at
 * Pinnacle P&C and marks onboarding complete so the user lands straight on the
 * dashboard with the Value Chain unlocked.
 */
export function seedDemoAccount() {
  const s = useSession.getState();
  s.setUser({
    email: "demo@qinsurance.co",
    name: "Demo User",
  });
  s.patchOnboarding({
    persona: "CARRIER_EXEC",
    accountType: "ENTITY",
    companyName: "Pinnacle P&C",
    role: "VP, Strategy & Portfolio",
    country: "US",
    lineOfBusiness: "Commercial P&C",
    goals: ["learn", "present", "kpi"],
    invitedEmails: [],
  });
  s.completeOnboarding();
}

export function isDemoUser() {
  const u = useSession.getState().user;
  return u?.email === "demo@qinsurance.co";
}
