"use client";

import { useEffect } from "react";
import { useSession } from "@/lib/session";
import { useWorkspace, ensureDefaultWorkspace } from "@/lib/workspace";
import { usePolicyRun } from "@/lib/policy-run";
import { useLeads } from "@/lib/leads";

export function SessionHydrator() {
  useEffect(() => {
    async function run() {
      await useSession.persist.rehydrate();
      await useWorkspace.persist.rehydrate();
      await usePolicyRun.persist.rehydrate();
      await useLeads.persist.rehydrate();
      const user = useSession.getState().user;
      const onboarding = useSession.getState().onboarding;
      if (user) {
        ensureDefaultWorkspace(user.email, onboarding.companyName);
      }
    }
    void run();
  }, []);
  return null;
}
