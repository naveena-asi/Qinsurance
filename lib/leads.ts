"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { COMPANIES } from "@/lib/content/directory";

export type LeadStatus = "NEW" | "QUALIFIED" | "MATCHED" | "QUOTED" | "BOUND" | "DECLINED";

export type Lead = {
  id: string;
  createdAt: string;
  prospectName: string;
  prospectEmail: string;
  lob: string;
  state: string;
  zip: string;
  classCode?: string;
  tivUsd?: number;
  source: string;
  channel: string;
  status: LeadStatus;
  notes?: string;
  matchedCompanyIds: string[];   // pinned matches
  contactedCompanyIds: string[]; // already reached out
};

type Store = {
  leads: Lead[];
  createLead: (l: Omit<Lead, "id" | "createdAt" | "status" | "matchedCompanyIds" | "contactedCompanyIds">) => Lead;
  updateStatus: (id: string, status: LeadStatus) => void;
  updateNotes: (id: string, notes: string) => void;
  toggleMatch: (id: string, companyId: string) => void;
  markContacted: (id: string, companyId: string) => void;
  removeLead: (id: string) => void;
};

function id(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

function safeStorage() {
  if (typeof window === "undefined") return {
    getItem: () => null, setItem: () => {}, removeItem: () => {},
  };
  return {
    getItem: (k: string) => { try { return window.localStorage.getItem(k); } catch { return null; } },
    setItem: (k: string, v: string) => { try { window.localStorage.setItem(k, v); } catch {} },
    removeItem: (k: string) => { try { window.localStorage.removeItem(k); } catch {} },
  };
}

const SEED_LEADS: Lead[] = [
  {
    id: "ld_seed_001",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    prospectName: "Marlow & Finch Bookshop",
    prospectEmail: "ops@marlowfinch.demo",
    lob: "Commercial Property",
    state: "TX",
    zip: "78205",
    classCode: "CGL 12842",
    tivUsd: 640000,
    source: "Agent portal",
    channel: "Independent agent",
    status: "MATCHED",
    matchedCompanyIds: ["pinnacle-pc", "cascade-insurance-group"],
    contactedCompanyIds: ["pinnacle-pc"],
    notes: "Bookshop on S Alamo St — 12 photos uploaded, sprinklered, 0 prior losses.",
  },
  {
    id: "ld_seed_002",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    prospectName: "Veridian Robotics",
    prospectEmail: "risk@veridian.demo",
    lob: "Cyber",
    state: "CA",
    zip: "94107",
    tivUsd: undefined,
    source: "Direct web quote",
    channel: "Direct",
    status: "QUALIFIED",
    matchedCompanyIds: ["blueline-cyber", "summit-specialty"],
    contactedCompanyIds: [],
    notes: "Series B robotics — MFA enforced, EDR deployed, $35M ARR.",
  },
  {
    id: "ld_seed_003",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    prospectName: "Pinedale Trucking LLC",
    prospectEmail: "owner@pinedaletrucking.demo",
    lob: "Commercial Auto",
    state: "TN",
    zip: "37076",
    classCode: "Trucking 7228",
    tivUsd: undefined,
    source: "Wholesale broker",
    channel: "Broker",
    status: "NEW",
    matchedCompanyIds: [],
    contactedCompanyIds: [],
    notes: "18 power units, full telematics + dashcams. Looking for a primary + $5M umbrella.",
  },
];

export const useLeads = create<Store>()(
  persist(
    (set) => ({
      leads: SEED_LEADS,
      createLead: (l) => {
        const lead: Lead = {
          ...l,
          id: id("ld"),
          createdAt: new Date().toISOString(),
          status: "NEW",
          matchedCompanyIds: [],
          contactedCompanyIds: [],
        };
        set((s) => ({ leads: [lead, ...s.leads] }));
        return lead;
      },
      updateStatus: (id, status) =>
        set((s) => ({ leads: s.leads.map((l) => (l.id === id ? { ...l, status } : l)) })),
      updateNotes: (id, notes) =>
        set((s) => ({ leads: s.leads.map((l) => (l.id === id ? { ...l, notes } : l)) })),
      toggleMatch: (id, companyId) =>
        set((s) => ({
          leads: s.leads.map((l) =>
            l.id !== id ? l : {
              ...l,
              matchedCompanyIds: l.matchedCompanyIds.includes(companyId)
                ? l.matchedCompanyIds.filter((x) => x !== companyId)
                : [...l.matchedCompanyIds, companyId],
              status: l.matchedCompanyIds.includes(companyId) ? l.status : (l.status === "NEW" ? "MATCHED" : l.status),
            },
          ),
        })),
      markContacted: (id, companyId) =>
        set((s) => ({
          leads: s.leads.map((l) =>
            l.id !== id ? l : {
              ...l,
              contactedCompanyIds: l.contactedCompanyIds.includes(companyId)
                ? l.contactedCompanyIds
                : [...l.contactedCompanyIds, companyId],
              status: l.status === "NEW" || l.status === "QUALIFIED" || l.status === "MATCHED" ? "QUOTED" : l.status,
            },
          ),
        })),
      removeLead: (id) => set((s) => ({ leads: s.leads.filter((l) => l.id !== id) })),
    }),
    {
      name: "qi-leads",
      storage: createJSONStorage(safeStorage),
      skipHydration: true,
    },
  ),
);

/** Score a lead vs a company for match recommendation. 0-100. */
export function matchScore(lead: Lead, companyId: string): number {
  const c = COMPANIES.find((x) => x.id === companyId);
  if (!c) return 0;
  let score = 0;
  // LoB overlap (40)
  const lobMatch = c.lobs.some(
    (l) => l.toLowerCase().includes(lead.lob.toLowerCase()) || lead.lob.toLowerCase().includes(l.toLowerCase()),
  );
  if (lobMatch) score += 40;
  // State support (20)
  if (c.states === "All 50" || c.states === "50 + DC") score += 20;
  else if (c.selectedStates?.includes(lead.state)) score += 20;
  // Channel fit (15)
  if (c.channelsServed?.some((ch) => ch.toLowerCase() === lead.channel.toLowerCase())) score += 15;
  // API quote (10)
  if (c.ratesByApi) score += 10;
  // Type bias by lead (15)
  if (lead.lob === "Cyber" && c.type === "MGA") score += 15;
  if (lead.lob === "Commercial Auto" && c.id === "trailmark-program") score += 15;
  return score;
}

export function topMatchesFor(lead: Lead, max = 5): { companyId: string; score: number }[] {
  return COMPANIES
    .map((c) => ({ companyId: c.id, score: matchScore(lead, c.id) }))
    .filter((m) => m.score >= 40)
    .sort((a, b) => b.score - a.score)
    .slice(0, max);
}
