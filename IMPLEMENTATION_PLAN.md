# Qinsurance Atlas — Implementation Plan

**Companion to:** `PRD.md`
**Version:** 0.1
**Last updated:** 2026-04-24

---

## 1. Tech stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | **Next.js 15 (App Router) + React 19 + TypeScript** | SSR for SEO (landing, glossary), RSC for fast detail drawers, server actions for mutations, single repo for marketing + app |
| Styling | **Tailwind CSS v4** + **shadcn/ui** | Design-token driven; Charantra-style components fall out of the box; easy to map the purple palette |
| Animation | **Framer Motion** + **Lottie** | Framer for drawers/hover/page transitions; Lottie for the lifecycle flow animation |
| Diagrams | Custom SVG + **D3** (scales only) + **React Flow** (for the Data Flow pipeline interactivity) | React Flow gives draggable/zoomable stage graph without reinventing |
| Charts (simulator) | **Recharts** | Minimal, React-first, fits the simulator bars |
| State | **Zustand** (UI) + **TanStack Query** (server cache) | No Redux overhead; Query handles stale-while-revalidate for admin content |
| Forms | **React Hook Form** + **Zod** | Type-safe, matches the onboarding multi-step pattern |
| Auth | **Auth.js (NextAuth v5)** with Credentials, Google, LinkedIn; email OTP via **Resend** | Already native to Next.js; OTP matches Charantra flow |
| DB | **PostgreSQL** (Neon) + **Prisma** | Serverless-friendly; Prisma schema maps 1:1 to the PRD entities |
| File/object storage | **S3** (or Cloudflare R2) | Exports, Lottie JSON, insurtech logos |
| PDF / PNG / GIF render | **Playwright** headless Chrome worker on a small Fly.io / Railway container | Reliable viewport captures + GIF via `gifski` |
| Payments | **Stripe** (Pro / Team / Enterprise) | Standard |
| Email | **Resend** | OTP + notifications + workspace invites |
| Analytics | **PostHog** | Events, funnels, session replays |
| Error | **Sentry** | FE + BE |
| Hosting | Vercel (app) + Fly.io (render worker) + Neon (DB) + R2 (storage) | Low-ops, matches scale for v1 |
| CI | GitHub Actions | Lint + typecheck + e2e + deploy |
| E2E | Playwright | One framework for tests + render worker |

---

## 2. Architecture

```
┌────────────────────────────────────────────────┐
│               Browser (Next.js)                 │
│  ─ App router                                   │
│  ─ RSC + client components                      │
│  ─ Framer / Lottie / React Flow                 │
└───────────────┬────────────────────────────────┘
                │ fetch / server actions
┌───────────────┴────────────────────────────────┐
│            Next.js server (Vercel)              │
│  ─ Auth.js                                      │
│  ─ tRPC / server actions                        │
│  ─ Prisma client                                │
└────┬───────────────────────┬───────────────────┘
     │                       │
┌────┴──────┐          ┌─────┴─────────┐
│ Postgres  │          │  Render worker │
│ (Neon)    │          │  (Playwright)  │
└───────────┘          └────┬───────────┘
                            │
                       ┌────┴─────┐
                       │   R2/S3  │
                       │ (exports)│
                       └──────────┘
```

---

## 3. Folder structure

```
qinsurance/
├─ app/
│  ├─ (marketing)/page.tsx              # landing
│  ├─ (marketing)/pricing/page.tsx
│  ├─ (auth)/login/page.tsx
│  ├─ (auth)/signup/page.tsx
│  ├─ (auth)/verify/page.tsx
│  ├─ (auth)/forgot/page.tsx
│  ├─ (app)/layout.tsx                  # authed shell
│  ├─ (app)/onboarding/persona/page.tsx
│  ├─ (app)/onboarding/profile/page.tsx
│  ├─ (app)/onboarding/goals/page.tsx
│  ├─ (app)/dashboard/page.tsx
│  ├─ (app)/chain/page.tsx              # Value Chain
│  ├─ (app)/chain/[componentId]/page.tsx
│  ├─ (app)/sectors/page.tsx
│  ├─ (app)/sectors/compare/page.tsx
│  ├─ (app)/flow/page.tsx               # Data Flow
│  ├─ (app)/flow/[stageId]/page.tsx
│  ├─ (app)/reinsurance/page.tsx
│  ├─ (app)/reinsurance/simulator/page.tsx
│  ├─ (app)/glossary/page.tsx
│  ├─ (app)/glossary/[termId]/page.tsx
│  ├─ (app)/workspace/[id]/page.tsx
│  ├─ (app)/settings/page.tsx
│  ├─ (admin)/admin/page.tsx
│  └─ api/
│     ├─ auth/[...nextauth]/route.ts
│     ├─ export/route.ts                # enqueue render job
│     └─ webhooks/stripe/route.ts
├─ components/
│  ├─ ui/                                # shadcn primitives (Button, Card, Dialog…)
│  ├─ chain/
│  │  ├─ ValueChainStrip.tsx
│  │  ├─ ComponentCard.tsx
│  │  └─ ComponentDetailDrawer.tsx
│  ├─ flow/
│  │  ├─ LifecycleFlow.tsx              # React Flow instance
│  │  ├─ StageNode.tsx
│  │  └─ StageDetailDrawer.tsx
│  ├─ reinsurance/
│  │  ├─ CessionSlider.tsx
│  │  └─ BalanceSheetImpact.tsx
│  ├─ insurtech/OverlayToggle.tsx
│  ├─ animation/Player.tsx
│  ├─ export/ExportDialog.tsx
│  └─ shared/PersonaBadge.tsx
├─ lib/
│  ├─ db.ts                              # Prisma client
│  ├─ auth.ts                            # Auth.js config
│  ├─ tokens.ts                          # design tokens (purple palette)
│  ├─ animation-timeline.ts
│  └─ export-queue.ts
├─ prisma/
│  ├─ schema.prisma
│  └─ seed.ts                            # seeds 11 components, 8 stages, 4 sectors, 300 glossary terms
├─ public/
│  ├─ logo.svg
│  └─ insurtech/…                        # cached logos
├─ worker/                               # separate deploy
│  ├─ Dockerfile
│  ├─ index.ts                           # Playwright render worker
│  └─ gifski.ts
├─ tests/
│  ├─ e2e/
│  └─ unit/
├─ .env.example
├─ next.config.ts
├─ tailwind.config.ts
└─ package.json
```

---

## 4. Design tokens (purple)

`lib/tokens.ts` (source of truth, consumed by Tailwind config):

```ts
export const tokens = {
  brand: {
    50:  '#F5F3FF',
    100: '#EDE9FE',
    200: '#DDD6FE',
    300: '#C4B5FD',
    400: '#A78BFA',
    500: '#8B5CF6',
    600: '#7C3AED',   // primary CTA
    700: '#6D28D9',
    800: '#5B21B6',
    900: '#4C1D95',
  },
  heroGradient: 'linear-gradient(90deg,#8B5CF6 0%,#A855F7 50%,#EC4899 100%)',
  canvas: 'radial-gradient(1200px 800px at 0% 0%, #F5F3FF 0%, #FFFFFF 50%, #FDF4FF 100%)',
  bands: {
    presale:  { tile: '#EDE9FE', icon: '#7C3AED' },
    risk:     { tile: '#D1FAE5', icon: '#10B981' },
    financial:{ tile: '#FDE68A', icon: '#D97706' },
    service:  { tile: '#FECACA', icon: '#DC2626' },
    strategy: { tile: '#E9D5FF', icon: '#6D28D9' },
  },
  semantic: {
    success: { fg: '#16A34A', bg: '#DCFCE7' },
    warning: { fg: '#F59E0B', bg: '#FEF3C7' },
    danger:  { fg: '#EF4444', bg: '#FEE2E2' },
  },
  radius: { card: 14, button: 10, tile: 10 },
  shadow: { card: '0 8px 24px rgba(124,58,237,0.08)' },
};
```

Tailwind picks these up via `theme.extend.colors.brand` and a custom `bg-canvas` utility.

---

## 5. Component library inventory (shadcn + custom)

**From shadcn/ui (vanilla):**
Button, Input, Label, Textarea, Select, Checkbox, RadioGroup, Switch, Tabs, Dialog, Sheet (drawer), Popover, Tooltip, DropdownMenu, Command (palette), Avatar, Badge, Card, Separator, Toast.

**Custom wrappers:** `PrimaryButton`, `SecondaryButton`, `TextLinkWithChevron`, `IconTile` (44×44 rounded tinted tile), `Stepper`, `StatPill`, `BandBadge`.

**Domain components:** listed in folder tree (§3) — each under 200 LoC.

---

## 6. Routing & persona defaults

A small `personaDefaults.ts` map controls the **default landing route** after onboarding:

```ts
{
  CARRIER_EXEC:    { route: '/chain', insurtechOverlay: true },
  UNDERWRITER:     { route: '/flow/underwrite' },
  CLAIMS:          { route: '/flow/claims', animation: 'autoplay' },
  AGENT:           { route: '/chain/marketing-distribution' },
  BROKER:          { route: '/sectors?tab=commercial' },
  MGA:             { route: '/chain?annotationLayer=mga' },
  REINSURER:       { route: '/reinsurance' },
  INSURTECH:       { route: '/chain?overlay=on&edit=pins' },
  STUDENT:         { route: '/flow?animation=autoplay&glossary=open' },
}
```

---

## 7. State management

- **UI state** (drawer open, animation playing, overlay toggle): Zustand store `useAtlasStore`.
- **Server state** (components, sectors, stages, glossary): TanStack Query with 10-minute stale time; seeded at build via RSC.
- **Form state** (auth, onboarding, admin editors): React Hook Form + Zod schemas shared with server actions.

---

## 8. API surface

Preferred: **server actions + a thin tRPC surface** for anything called from workers.

```
auth.login / auth.signup / auth.verifyOtp / auth.forgot
onboarding.save
workspace.create / invite / list
content.listComponents / getComponent / listStages / getStage
content.listSectors / compareSectors
content.glossary.list / get
insurtech.list / pin / unpin
annotation.create / list / resolve
export.enqueue / status          ← pushes job to render worker
simulator.run                    ← pure function, cached
admin.component.upsert / publish
admin.stage.upsert / publish
admin.sector.upsert / publish
admin.glossary.upsert
stripe.webhook
```

All protected by Auth.js session + per-workspace RBAC middleware.

---

## 9. Database schema (Prisma sketch)

```prisma
model User {
  id           String   @id @default(cuid())
  email        String   @unique
  name         String?
  persona      Persona?
  primaryLoB   String?
  createdAt    DateTime @default(now())
  memberships  WorkspaceMember[]
  annotations  Annotation[]
}

enum Persona {
  CARRIER_EXEC UNDERWRITER CLAIMS AGENT BROKER MGA REINSURER INSURTECH STUDENT
}

model Workspace {
  id         String  @id @default(cuid())
  name       String
  plan       Plan    @default(FREE)
  members    WorkspaceMember[]
  annotations Annotation[]
  createdAt  DateTime @default(now())
}

enum Plan { FREE PRO TEAM ENTERPRISE }

model WorkspaceMember {
  userId      String
  workspaceId String
  role        Role
  user        User       @relation(fields: [userId], references: [id])
  workspace   Workspace  @relation(fields: [workspaceId], references: [id])
  @@id([userId, workspaceId])
}

enum Role { OWNER EDITOR VIEWER }

model Component {
  id          String @id
  order       Int
  name        String
  band        Band
  description String
  activities  String[]
  kpis        Json        // [{name, definition, benchmark, source}]
  tools       Json        // [{name, url}]
  published   Boolean     @default(true)
}

enum Band { PRESALE RISK FINANCIAL SERVICE STRATEGY }

model LifecycleStage {
  id          String @id
  order       Int
  name        String
  inputs      String[]
  outputs     String[]
  systems     Json
  kpis        Json
  dataPoints  String[]
  published   Boolean @default(true)
}

model SubSector {
  id            String @id
  parent        SubSectorParent
  name          String
  products      String[]
  riskChar      String[]
  businessModel Json
  regulatoryNotes String[]
}

enum SubSectorParent { COMMERCIAL PERSONAL LH SPECIALTY }

model InsurtechCompany {
  id          String @id @default(cuid())
  name        String
  logoUrl     String
  description String
  url         String
  stageIds    String[]
  componentIds String[]
}

model GlossaryTerm {
  id                   String @id
  term                 String
  definition           String
  sources              String[]
  relatedComponentIds  String[]
  relatedStageIds      String[]
}

model Annotation {
  id          String   @id @default(cuid())
  workspaceId String
  authorId    String
  target      Json     // {type: 'component'|'stage', id: string}
  body        String
  resolved    Boolean  @default(false)
  createdAt   DateTime @default(now())
  comments    Comment[]
  workspace   Workspace @relation(fields: [workspaceId], references: [id])
  author      User      @relation(fields: [authorId], references: [id])
}

model Comment {
  id           String   @id @default(cuid())
  annotationId String
  authorId     String
  body         String
  createdAt    DateTime @default(now())
  annotation   Annotation @relation(fields: [annotationId], references: [id])
}

model Export {
  id          String   @id @default(cuid())
  userId      String
  workspaceId String?
  type        ExportType
  status      ExportStatus
  url         String?
  payload     Json
  createdAt   DateTime @default(now())
}

enum ExportType { PNG PDF GIF INFOGRAPHIC }
enum ExportStatus { QUEUED RUNNING DONE FAILED }

model SimulatorRun {
  id             String @id @default(cuid())
  userId         String
  preset         String
  cededPct       Float
  grossPremium   Float
  results        Json
  createdAt      DateTime @default(now())
}

model Subscription {
  id               String @id
  workspaceId      String @unique
  stripeCustomerId String
  plan             Plan
  status           String
  currentPeriodEnd DateTime
}
```

---

## 10. Render worker (exports)

- Separate small service (`/worker`), deployed to Fly.io.
- Accepts job `{ type: 'png'|'pdf'|'gif', url, viewport, options }` on Redis/Upstash queue.
- Spawns Playwright Chromium, navigates to the authenticated app URL with a one-shot token, performs capture, writes to R2, updates `Export.status`.
- GIF: 30 × 1s frames → `gifski` → mp4/gif fallback.
- PDF: headless Chrome print-to-PDF with a dedicated `/print/*` route optimised for print CSS.

---

## 11. Seeding & content pipeline

`prisma/seed.ts` writes:
- 11 Components (with bands, activities, KPIs, tools)
- 8 LifecycleStages (with inputs/outputs/systems/KPIs/datapoints)
- 4 SubSectorParents × ~8 children each
- ~50 Insurtech companies
- 300 Glossary terms

Content is authored in MDX in `content/` and imported by the seeder — so editorial teams can PR content changes without touching code.

---

## 12. Testing

- **Unit**: Vitest for tokens, store, simulator math, persona router.
- **Component**: Storybook + Chromatic for the IconTile, ComponentCard, CessionSlider visual tests.
- **E2E**: Playwright — 10 critical journeys (signup, onboarding, chain explore, stage drawer, simulator, export PNG, invite teammate, comment, glossary lookup, admin publish).
- **A11y**: `axe-playwright` on every critical page, contrast check for the purple palette.
- **Perf**: Lighthouse CI budget — LCP < 2s on landing & dashboard.

---

## 13. Security

- Auth.js sessions, HttpOnly cookies, SameSite=Lax.
- Per-workspace RBAC middleware; all server actions check membership.
- Stripe webhooks verified by signature.
- Insurtech logos served from our CDN (no hot-linking).
- Export tokens one-shot, 60s TTL.
- Rate limits on auth + export endpoints via Upstash.

---

## 14. Observability

- PostHog events: `persona_selected`, `component_opened`, `stage_opened`, `simulator_run`, `export_requested`, `share_link_copied`, `annotation_created`.
- Sentry FE + BE + worker.
- Structured logs (pino) with `requestId` + `workspaceId`.

---

## 15. Build phases (maps to PRD §14)

### M0 — Foundations (1 wk)
- Repo init, Next.js 15, Tailwind v4, shadcn, design tokens, Auth.js + Resend OTP, Prisma, Neon, basic shell + landing + auth + onboarding.
- **Definition of done:** can sign up, verify OTP, pick persona, land on an empty dashboard.

### M1 — Value Chain + Sub-sector (1.5 wk)
- `ValueChainStrip` with 11 cards, detail drawer, band color system, glossary v1, admin component editor (draft/publish), Sub-sector explorer + compare mode.
- **DoD:** all 11 components readable; Sub-sector compare shows real data for 3 columns.

### M2 — Data Flow + Animation (1.5 wk)
- React Flow pipeline, 8 stage nodes, animated edge pulse, stage drawer, Lottie narration track, command palette, deep-linking component → stage.
- **DoD:** auto-play and step modes both complete a full lifecycle loop.

### M3 — Reinsurance + Insurtech overlay (1 wk)
- Reinsurance tabs, CessionSlider, BalanceSheetImpact, insurtech directory + overlay toggle + pin editor.
- **DoD:** slider changes reflect in all three output cards in real time; overlay draws pins over both chain and flow.

### M4 — Export + Share + Embed (1 wk)
- Render worker + Playwright, PNG + PDF + GIF, ExportDialog, Share dialog, embed iframe with OG previews.
- **DoD:** a PDF report reliably renders with cover page + chain + flow + glossary appendix in <15s.

### M5 — Workspace + Billing (1.5 wk)
- Workspaces, invites, roles, annotations, comments, Stripe Pro/Team/Enterprise, webhooks.
- **DoD:** a workspace can invite, comment, fork a map, and upgrade to Team via Stripe.

### M6 — Polish + launch (1 wk)
- PostHog funnels, Sentry triage, performance budgets, accessibility pass, SEO (landing + glossary), docs, marketing pages.
- **DoD:** LH ≥90 on landing; a11y issues = 0 critical; SEO: glossary indexed.

**Total v1:** ~9 weeks.

---

## 16. Team & cost (indicative)

- 1 × full-stack eng (lead)
- 0.5 × product designer
- 0.25 × editorial (content for components/stages/glossary)
- Infra: ~$120/mo (Vercel Pro + Neon + R2 + Fly worker + Resend + Sentry + PostHog starter)

---

## 17. Pre-dev checklist (unblockers)

Before kicking off M0 I need from you:
1. ✅/❌ **Product name**: "Qinsurance Atlas" OK, or a different name?
2. ✅/❌ **Primary purple shade** (`#7C3AED`) OK as the button color — or brighter/lighter?
3. ✅/❌ **Scope** at launch = full 11-component + 8-stage + reinsurance + insurtech + export, or cut any of these?
4. ✅/❌ **Persona list** (9 above) complete — add/remove any?
5. ✅/❌ **Domain** — use what domain? (atlas.qinsurance.co? qinsurance.quantana.com.au?)
6. ✅/❌ **Auth providers** — email+OTP only at launch, or add Google + LinkedIn from day one?
7. ✅/❌ **Billing at launch** (M5) — free-only beta first, or Stripe from day one?
8. ✅/❌ **Timeline** — 9 weeks acceptable, or compress (fewer features at launch)?

Once you reply ✅ to all 8, I'll start M0 immediately.
