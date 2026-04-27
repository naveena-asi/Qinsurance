"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

/* ------------------------------------------------------------------ */
/*  Typed Policy object — grows as it moves through the 8 stages       */
/* ------------------------------------------------------------------ */

export type LoB =
  | "Personal Auto"
  | "Homeowners"
  | "Commercial Property"
  | "General Liability"
  | "Workers' Comp"
  | "Cyber";

export type Channel = "Independent agent" | "Captive agent" | "Broker" | "Direct" | "Embedded";

export type Submission = {
  lob: LoB;
  state: string;          // 2-letter
  zip: string;
  classCode?: string;     // commercial only
  tivUsd?: number;        // total insured value for property lines
  prospectName: string;
  prospectEmail: string;
  channel: Channel;
  agentName?: string;
  // Prefill pull (populated when user clicks "Run prefill")
  prefill?: {
    mvrHits?: number;        // violations
    clueLosses?: number;     // prior losses in 5y
    creditTier?: "A" | "B" | "C";
    catZone?: 1 | 2 | 3 | 4;
    sprinklered?: boolean;
    propertyYearBuilt?: number;
    pulledAt: string;
  };
  // Quote (populated when user clicks "Generate quote")
  quote?: {
    submissionId: string;
    indicativePremiumUsd: number;
    hitProbabilityPct: number;
    generatedAt: string;
  };
};

export type UnderwritingDecision = "ACCEPT" | "REFER" | "DECLINE";

export type Underwrite = {
  riskScore: number;              // 0–100
  decision: UnderwritingDecision;
  finalPremiumUsd: number;
  endorsements: string[];         // form codes picked
  cededPct: number;               // sent to treaty
  reason: string;
  decidedAt: string;
};

export type Issued = {
  policyNumber: string;
  effectiveDate: string;          // ISO
  termMonths: 6 | 12;
  declarationsUrl?: string;       // we just synthesize a blob URL
  issuedAt: string;
};

export type BillingPlan = {
  mode: "direct" | "agency";
  cadence: "monthly" | "quarterly" | "semiAnnual" | "annual";
  method: "ACH" | "Card" | "Check";
  installments: {
    id: string;
    dueDate: string;
    amountUsd: number;
    paidAt?: string;
  }[];
};

export type Claim = {
  claimNumber: string;
  lossDate: string;
  lossType: "Hail" | "Water" | "Theft" | "Fire" | "Collision" | "Liability" | "Cyber" | "Other";
  description: string;
  photos: number;                 // mock — just a count
  severity: "Light" | "Moderate" | "Heavy";
  fraudScore: number;             // 0–1
  initialReserveUsd: number;
  currentReserveUsd: number;
  status: "Open" | "Closed" | "Denied";
  openedAt: string;
  closedAt?: string;
};

export type Payment = {
  id: string;
  method: "ACH" | "Check" | "Digital wallet";
  amountUsd: number;             // indemnity
  laeUsd: number;
  subrogationUsd: number;
  salvageUsd: number;
  paidAt: string;
};

export type Renewal = {
  priorPremiumUsd: number;
  renewalPremiumUsd: number;
  priceChangePct: number;
  retentionProbPct: number;
  offerSentAt?: string;
  action?: "Accepted" | "NonRenewed" | "Pending";
};

export type CessionSnapshot = {
  treatyId: string;
  cededPct: number;
  cededPremiumUsd: number;
  cededLossUsd: number;
  netPremiumUsd: number;
  netLossUsd: number;
  computedAt: string;
};

export type Policy = {
  id: string;
  createdAt: string;
  submission?: Submission;
  underwrite?: Underwrite;
  issued?: Issued;
  billing?: BillingPlan;
  claim?: Claim;
  payment?: Payment;
  renewal?: Renewal;
  cession?: CessionSnapshot;
};

export const STAGE_ORDER: Array<keyof Policy | "acquire"> = [
  "acquire", "underwrite", "issued", "billing", "claim", "payment", "renewal", "cession",
];

export const STAGE_IDS = ["acquire", "underwrite", "issue", "bill", "claims", "payments", "renew", "reinsurance"] as const;
export type StageId = typeof STAGE_IDS[number];

export function stageIndex(id: StageId): number {
  return STAGE_IDS.indexOf(id);
}

/* ------------------------------------------------------------------ */
/*  Store                                                              */
/* ------------------------------------------------------------------ */

type Store = {
  policies: Policy[];
  currentPolicyId?: string;
  currentStage: StageId;

  startNewPolicy: () => Policy;
  setCurrentPolicy: (id: string) => void;
  setStage: (id: StageId) => void;
  advance: () => void;
  back: () => void;

  patchSubmission: (patch: Partial<Submission>) => void;
  runPrefill: () => void;
  generateQuote: () => void;

  decideUnderwrite: (u: Underwrite) => void;

  issuePolicy: (termMonths: 6 | 12) => void;

  setBillingPlan: (mode: BillingPlan["mode"], cadence: BillingPlan["cadence"], method: BillingPlan["method"]) => void;
  markInstallmentPaid: (id: string) => void;

  fileFnol: (c: Partial<Claim>) => void;
  adjustReserve: (usd: number) => void;
  closeClaim: (outcome: "Closed" | "Denied") => void;

  disbursePayment: (p: Omit<Payment, "id" | "paidAt">) => void;

  runRenewal: (priceChangePct: number) => void;
  setRenewalAction: (a: Renewal["action"]) => void;

  computeCession: (treatyId?: string) => void;

  resetCurrent: () => void;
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

function emptyPolicy(): Policy {
  return {
    id: id("pol"),
    createdAt: new Date().toISOString(),
  };
}

/* ---------------- Pure computations used by forms ---------------- */

export function computeQuote(s: Submission): Submission["quote"] {
  // Cheap, deterministic "quote" that looks plausible
  const tiv = s.tivUsd ?? (s.lob === "Personal Auto" ? 35000 : s.lob === "Homeowners" ? 450000 : 250000);
  const base = s.lob === "Cyber" ? tiv * 0.012
    : s.lob === "Commercial Property" ? tiv * 0.0085
    : s.lob === "Homeowners" ? tiv * 0.0055
    : s.lob === "Personal Auto" ? 1700
    : s.lob === "General Liability" ? 3800
    : s.lob === "Workers' Comp" ? 6400
    : 2400;
  const catBump = (s.prefill?.catZone ?? 1) * 0.04;
  const lossBump = (s.prefill?.clueLosses ?? 0) * 0.08;
  const creditBump = s.prefill?.creditTier === "C" ? 0.1 : s.prefill?.creditTier === "B" ? 0.04 : 0;
  const sprinklerDiscount = s.prefill?.sprinklered ? -0.06 : 0;
  const premium = Math.round(base * (1 + catBump + lossBump + creditBump + sprinklerDiscount));

  const hit = Math.min(0.75, Math.max(0.08,
    (s.lob === "Personal Auto" ? 0.3 : s.lob === "Cyber" ? 0.18 : 0.25)
    - (s.prefill?.clueLosses ?? 0) * 0.03
    - (s.prefill?.creditTier === "C" ? 0.06 : 0),
  ));

  return {
    submissionId: `SUB-${new Date().getFullYear()}-${Math.floor(Math.random() * 90000 + 10000)}`,
    indicativePremiumUsd: premium,
    hitProbabilityPct: Math.round(hit * 100),
    generatedAt: new Date().toISOString(),
  };
}

export function fakePrefill(lob: LoB): Submission["prefill"] {
  return {
    mvrHits: lob === "Personal Auto" ? Math.floor(Math.random() * 3) : 0,
    clueLosses: Math.floor(Math.random() * 2),
    creditTier: (["A", "A", "B", "C"] as const)[Math.floor(Math.random() * 4)],
    catZone: (Math.floor(Math.random() * 4) + 1) as 1 | 2 | 3 | 4,
    sprinklered: lob === "Commercial Property" || lob === "Homeowners" ? Math.random() > 0.3 : undefined,
    propertyYearBuilt: 1980 + Math.floor(Math.random() * 45),
    pulledAt: new Date().toISOString(),
  };
}

export function computeRiskScore(s: Submission, factors: {
  sprinklered: boolean; priorLosses: number; creditTier: "A" | "B" | "C"; catZone: 1 | 2 | 3 | 4;
}): { score: number; decision: UnderwritingDecision; reasons: string[] } {
  const reasons: string[] = [];
  let score = 90;
  if (!factors.sprinklered && (s.lob === "Commercial Property" || s.lob === "Homeowners")) {
    score -= 8; reasons.push("−8 no sprinkler system");
  } else if (factors.sprinklered) {
    reasons.push("+0 sprinkler protected");
  }
  score -= factors.priorLosses * 6; if (factors.priorLosses > 0) reasons.push(`−${factors.priorLosses * 6} ${factors.priorLosses} prior loss${factors.priorLosses === 1 ? "" : "es"}`);
  const tierPenalty = factors.creditTier === "C" ? 12 : factors.creditTier === "B" ? 4 : 0;
  score -= tierPenalty; if (tierPenalty) reasons.push(`−${tierPenalty} credit tier ${factors.creditTier}`);
  const catPenalty = (factors.catZone - 1) * 5;
  score -= catPenalty; if (catPenalty) reasons.push(`−${catPenalty} CAT zone ${factors.catZone}`);
  score = Math.max(0, Math.min(100, score));

  const decision: UnderwritingDecision = score >= 75 ? "ACCEPT" : score >= 55 ? "REFER" : "DECLINE";
  return { score, decision, reasons };
}

export function generateInstallments(annualPremiumUsd: number, cadence: BillingPlan["cadence"], effective: Date): BillingPlan["installments"] {
  const n = cadence === "monthly" ? 12 : cadence === "quarterly" ? 4 : cadence === "semiAnnual" ? 2 : 1;
  const each = Math.round((annualPremiumUsd / n) * 100) / 100;
  const out: BillingPlan["installments"] = [];
  for (let i = 0; i < n; i++) {
    const d = new Date(effective);
    const monthsBetween = cadence === "monthly" ? 1 : cadence === "quarterly" ? 3 : cadence === "semiAnnual" ? 6 : 12;
    d.setMonth(d.getMonth() + i * monthsBetween);
    out.push({ id: id("inst"), dueDate: d.toISOString(), amountUsd: each });
  }
  return out;
}

/* ---------------- Zustand store ---------------- */

export const usePolicyRun = create<Store>()(
  persist(
    (set, get) => ({
      policies: [],
      currentPolicyId: undefined,
      currentStage: "acquire",

      startNewPolicy: () => {
        const p = emptyPolicy();
        set((s) => ({
          policies: [p, ...s.policies],
          currentPolicyId: p.id,
          currentStage: "acquire",
        }));
        return p;
      },

      setCurrentPolicy: (pid) => set({ currentPolicyId: pid, currentStage: "acquire" }),
      setStage: (sid) => set({ currentStage: sid }),
      advance: () =>
        set((s) => {
          const i = STAGE_IDS.indexOf(s.currentStage);
          return { currentStage: STAGE_IDS[Math.min(STAGE_IDS.length - 1, i + 1)] };
        }),
      back: () =>
        set((s) => {
          const i = STAGE_IDS.indexOf(s.currentStage);
          return { currentStage: STAGE_IDS[Math.max(0, i - 1)] };
        }),

      patchSubmission: (patch) =>
        set((s) => mutateCurrent(s, (p) => {
          p.submission = { ...(p.submission ?? defaultSubmission()), ...patch };
        })),

      runPrefill: () =>
        set((s) => mutateCurrent(s, (p) => {
          if (!p.submission) p.submission = defaultSubmission();
          p.submission.prefill = fakePrefill(p.submission.lob);
        })),

      generateQuote: () =>
        set((s) => mutateCurrent(s, (p) => {
          if (!p.submission) return;
          p.submission.quote = computeQuote(p.submission);
        })),

      decideUnderwrite: (u) =>
        set((s) => mutateCurrent(s, (p) => {
          p.underwrite = u;
        })),

      issuePolicy: (termMonths) =>
        set((s) => mutateCurrent(s, (p) => {
          const year = new Date().getFullYear();
          const num = `PC-${year}-${Math.floor(Math.random() * 9000 + 1000)}`;
          const today = new Date();
          const eff = new Date(today); eff.setDate(eff.getDate() + 10);
          p.issued = {
            policyNumber: num,
            effectiveDate: eff.toISOString(),
            termMonths,
            issuedAt: new Date().toISOString(),
          };
        })),

      setBillingPlan: (mode, cadence, method) =>
        set((s) => mutateCurrent(s, (p) => {
          if (!p.issued || !p.underwrite) return;
          const annual = p.underwrite.finalPremiumUsd * (p.issued.termMonths === 12 ? 1 : 0.5);
          p.billing = {
            mode, cadence, method,
            installments: generateInstallments(annual, cadence, new Date(p.issued.effectiveDate)),
          };
        })),

      markInstallmentPaid: (instId) =>
        set((s) => mutateCurrent(s, (p) => {
          if (!p.billing) return;
          const it = p.billing.installments.find((i) => i.id === instId);
          if (it) it.paidAt = new Date().toISOString();
        })),

      fileFnol: (c) =>
        set((s) => mutateCurrent(s, (p) => {
          const year = new Date().getFullYear();
          const num = `CL-${year}-${Math.floor(Math.random() * 90000 + 10000)}`;
          const init = c.initialReserveUsd ?? 5000;
          p.claim = {
            claimNumber: num,
            lossDate: c.lossDate ?? new Date().toISOString(),
            lossType: c.lossType ?? "Other",
            description: c.description ?? "",
            photos: c.photos ?? 0,
            severity: c.severity ?? "Moderate",
            fraudScore: c.fraudScore ?? 0.05,
            initialReserveUsd: init,
            currentReserveUsd: init,
            status: "Open",
            openedAt: new Date().toISOString(),
          };
        })),

      adjustReserve: (usd) =>
        set((s) => mutateCurrent(s, (p) => {
          if (p.claim) p.claim.currentReserveUsd = Math.max(0, usd);
        })),

      closeClaim: (outcome) =>
        set((s) => mutateCurrent(s, (p) => {
          if (p.claim) {
            p.claim.status = outcome;
            p.claim.closedAt = new Date().toISOString();
          }
        })),

      disbursePayment: (p) =>
        set((s) => mutateCurrent(s, (pol) => {
          pol.payment = { ...p, id: id("pay"), paidAt: new Date().toISOString() };
        })),

      runRenewal: (priceChangePct) =>
        set((s) => mutateCurrent(s, (p) => {
          if (!p.underwrite) return;
          const prior = p.underwrite.finalPremiumUsd;
          const renewal = Math.round(prior * (1 + priceChangePct / 100));
          // simple retention model: every +1% price costs ~1.3 pts of prob
          const base = 0.85;
          const retention = Math.max(0.05, Math.min(0.98, base - Math.max(0, priceChangePct) * 0.013));
          p.renewal = {
            priorPremiumUsd: prior,
            renewalPremiumUsd: renewal,
            priceChangePct,
            retentionProbPct: Math.round(retention * 100),
            action: "Pending",
          };
        })),

      setRenewalAction: (a) =>
        set((s) => mutateCurrent(s, (p) => {
          if (p.renewal) {
            p.renewal.action = a;
            if (a !== "Pending") p.renewal.offerSentAt = new Date().toISOString();
          }
        })),

      computeCession: (treatyId) =>
        set((s) => mutateCurrent(s, (p) => {
          if (!p.underwrite) return;
          const prem = p.underwrite.finalPremiumUsd;
          const paid = (p.payment?.amountUsd ?? 0) + (p.payment?.laeUsd ?? 0);
          const cedePct = p.underwrite.cededPct;
          const cedePrem = Math.round(prem * cedePct / 100);
          const cedeLoss = Math.round(paid * cedePct / 100);
          p.cession = {
            treatyId: treatyId ?? "Treaty-2026-CP-FLOW",
            cededPct: cedePct,
            cededPremiumUsd: cedePrem,
            cededLossUsd: cedeLoss,
            netPremiumUsd: prem - cedePrem,
            netLossUsd: Math.max(0, paid - cedeLoss),
            computedAt: new Date().toISOString(),
          };
        })),

      resetCurrent: () =>
        set((s) => ({
          policies: s.policies.filter((p) => p.id !== s.currentPolicyId),
          currentPolicyId: undefined,
          currentStage: "acquire",
        })),
    }),
    {
      name: "qi-policy-run",
      storage: createJSONStorage(safeStorage),
      skipHydration: true,
    },
  ),
);

/* ---------------- helpers ---------------- */

function mutateCurrent(state: Store, mutator: (p: Policy) => void) {
  if (!state.currentPolicyId) return {};
  const idx = state.policies.findIndex((p) => p.id === state.currentPolicyId);
  if (idx === -1) return {};
  const next = [...state.policies];
  const copy: Policy = JSON.parse(JSON.stringify(next[idx]));
  mutator(copy);
  next[idx] = copy;
  return { policies: next };
}

function defaultSubmission(): Submission {
  return {
    lob: "Commercial Property",
    state: "TX",
    zip: "78205",
    classCode: "CGL 12842",
    tivUsd: 640000,
    prospectName: "",
    prospectEmail: "",
    channel: "Independent agent",
    agentName: "",
  };
}

export function currentPolicy(): Policy | undefined {
  const s = usePolicyRun.getState();
  return s.policies.find((p) => p.id === s.currentPolicyId);
}
