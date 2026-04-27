"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { PersonaId } from "./personas";

export type SessionUser = {
  email: string;
  name: string;
  avatar?: string;
};

type OnboardingState = {
  persona?: PersonaId;
  accountType?: "INDIVIDUAL" | "ENTITY";
  companyName?: string;
  role?: string;
  country?: "US";
  lineOfBusiness?: string;
  goals?: string[];
  invitedEmails?: string[];
  completedAt?: string;
};

type SessionState = {
  user?: SessionUser;
  onboarding: OnboardingState;
  setUser: (u: SessionUser | undefined) => void;
  patchOnboarding: (patch: Partial<OnboardingState>) => void;
  completeOnboarding: () => void;
  signOut: () => void;
};

// SSR-safe storage: during server render `window` is undefined, so return a
// no-op; on the client, wrap JSON.parse in try/catch so a corrupt value never
// throws during hydration.
function safeStorage() {
  if (typeof window === "undefined") {
    return {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    };
  }
  return {
    getItem: (k: string) => {
      try { return window.localStorage.getItem(k); } catch { return null; }
    },
    setItem: (k: string, v: string) => {
      try { window.localStorage.setItem(k, v); } catch {}
    },
    removeItem: (k: string) => {
      try { window.localStorage.removeItem(k); } catch {}
    },
  };
}

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      user: undefined,
      onboarding: {},
      setUser: (u) => set({ user: u }),
      patchOnboarding: (patch) =>
        set((s) => ({ onboarding: { ...s.onboarding, ...patch } })),
      completeOnboarding: () =>
        set((s) => ({
          onboarding: { ...s.onboarding, completedAt: new Date().toISOString() },
        })),
      signOut: () => set({ user: undefined, onboarding: {} }),
    }),
    {
      name: "qi-session",
      storage: createJSONStorage(safeStorage),
      skipHydration: true,
    },
  ),
);
