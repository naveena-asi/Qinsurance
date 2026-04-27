# Qinsurance Atlas — Product Requirements Document

**Tagline:** *The visual operating picture for the US insurance industry.*
**Version:** 0.1 (Draft for approval)
**Owner:** Quantana
**Last updated:** 2026-04-24

---

## 1. Overview

Qinsurance Atlas is a web portal that turns the US insurance industry into an **interactive, navigable map**. Users pick their persona (carrier, agent, broker, MGA, reinsurer, consultant, student, regulator), and are dropped into a visual explorer that spans:

- The **11-component KPMG value chain** (Market Research → Performance Management)
- **Sub-sector breakdown** (Commercial P&C, Personal P&C, Life & Health, Specialty)
- The **policy lifecycle data flow** (Acquire → Underwrite → Issue → Bill → Claims → Payments → Renew → Reinsurance)
- A **Reinsurance module** with a ceded-risk simulator
- An **Insurtech overlay** showing where AI, telematics, digital distribution, and claims automation plug into the chain
- **Animation mode** (auto-play or step-by-step) and **export/share** (PNG, GIF, PDF, embed)

It is *not* a policy-admin system or a rating engine. It is the **single best visual explanation** of how US insurance works, tuned per persona, backed by authoritative data and deep-links to operational systems (Guidewire, Duck Creek, Majesco, etc.).

---

## 2. Problem & opportunity

- **New joiners & consultants** lose weeks learning the chain from dense decks and KPMG/McKinsey PDFs.
- **Carriers & MGAs** lack a shared visual vocabulary across distribution, underwriting, and claims teams.
- **Insurtechs** struggle to position their product against the 11-component chain for buyers.
- **Students / b-school** have no canonical interactive reference.

The opportunity: one portal that is the **industry's living map** — with an AI overlay and persona-aware views, sold as both B2B SaaS (teams) and individual Pro (consultants, analysts).

---

## 3. Goals & non-goals

### Goals
- G1. Ship a visual, animated 11-component value chain that any insurance professional recognises in <10 seconds.
- G2. Provide persona-tuned views (carrier vs. agent vs. MGA) without rebuilding the underlying data model.
- G3. Make every stage **data-rich**: inputs, outputs, KPIs, tools, data points, insurtech examples.
- G4. Support export (PNG, PDF, GIF) and embed (iframe) for presentations/decks.
- G5. Monetise via team workspaces with comments, annotations, and private forks of the map.

### Non-goals (v1)
- Real policy administration / binding / rating.
- Integrations with live Guidewire/Duck Creek (we *reference* them, we do not *integrate*).
- Mobile-native apps (responsive web only).
- Non-US markets (post-v1 roadmap).

---

## 4. Target personas

Nine primary personas. Each has: **Job-to-be-done**, **Pains**, **Goals in Atlas**, **Default landing view**.

### P1. Carrier Strategy / Ops Executive
- **JTBD:** align leadership and cross-functional teams on the end-to-end value chain and where the next bet (AI underwriting, digital distribution) pays off.
- **Pains:** siloed views across UW/claims/distribution; slide decks that go stale.
- **Goals:** shared map of the chain, drill into KPIs per stage, show insurtech overlay to the board.
- **Default view:** Value Chain + Insurtech overlay ON.

### P2. Underwriter
- **JTBD:** understand upstream (acquire/quote) and downstream (claims feedback) signals into UW decisions.
- **Pains:** can't see how portfolio data flows into reinsurance cessions.
- **Goals:** inspect Underwrite stage, jump to Reinsurance simulator.
- **Default view:** Data Flow zoomed to Underwrite.

### P3. Claims Manager / Adjuster
- **JTBD:** explain FNOL → adjudicate → pay → subrogate to ops and new hires.
- **Pains:** fragmented tools (Guidewire Claim Center, custom fraud tools).
- **Goals:** step-through animation of claims, fraud flags overlay.
- **Default view:** Data Flow zoomed to Claims, animation auto-play.

### P4. Independent / Captive Agent
- **JTBD:** position their role to prospects and carriers.
- **Pains:** explaining the difference between carrier, MGA, wholesaler, and agent.
- **Goals:** persona lens on distribution, compensation models.
- **Default view:** Marketing & Distribution component expanded.

### P5. Retail / Wholesale Broker
- **JTBD:** client-ready explanation of where broker value lives in Commercial/Specialty.
- **Pains:** hard to show reinsurance + specialty lines cleanly.
- **Goals:** Sub-sector (Commercial + Specialty) + Reinsurance module.
- **Default view:** Sub-sector Explorer, Commercial tab.

### P6. MGA / Program Administrator
- **JTBD:** show carriers how the MGA compresses underwriting + binding.
- **Pains:** explaining MGA authority vs. carrier retention.
- **Goals:** annotate UW + Issue stages with MGA-specific authority notes; fork the map.
- **Default view:** Value Chain with MGA annotation layer.

### P7. Reinsurer / Retrocession analyst
- **JTBD:** teach cedents/brokers about treaty vs. facultative vs. flow.
- **Pains:** no visual tool that ties cession to balance sheet.
- **Goals:** Reinsurance simulator, adjust ceded %, see net retained loss.
- **Default view:** Reinsurance Module.

### P8. Insurtech Founder / Product Analyst
- **JTBD:** position the product on the chain; identify white space.
- **Pains:** manually redrawing chain slides.
- **Goals:** Insurtech overlay ON, export chain with their logo pinned on their stage.
- **Default view:** Value Chain + Insurtech overlay + Edit pins.

### P9. Student / Consultant / Regulator
- **JTBD:** learn the industry structure end-to-end.
- **Pains:** textbooks are static, decks are siloed.
- **Goals:** guided animation mode, glossary, export PDF.
- **Default view:** Animation mode (auto-play), glossary sidebar open.

---

## 5. Feature inventory

| # | Feature | Personas | Priority |
|---|---------|----------|----------|
| F1 | Auth (email/password, OTP, Google, LinkedIn) | All | P0 |
| F2 | Persona selection + company/role onboarding | All | P0 |
| F3 | Workspace / team (invite, roles) | P1, P5, P6, P7, P8 | P1 |
| F4 | Value Chain explorer (11 components, color-coded, hover + expand) | All | P0 |
| F5 | Sub-sector explorer (Commercial, Personal, L&H, Specialty) + compare mode | All | P0 |
| F6 | Data Flow visualisation (8 stages, animated, expandable) | All | P0 |
| F7 | Reinsurance module + ceded-% simulator | P1, P5, P7 | P0 |
| F8 | Insurtech overlay toggle + logo pins | P1, P8 | P0 |
| F9 | Animation mode (auto-play, step-by-step, scrub) | All | P0 |
| F10 | Export (PNG of view, full infographic PNG, GIF, PDF report) | All | P0 |
| F11 | Share (public link, embed iframe, team-only link) | P1–P8 | P1 |
| F12 | Annotations & comments on stages/components | P1, P6 | P1 |
| F13 | Glossary sidebar (300+ terms, deep-linkable) | P9 | P0 |
| F14 | Search (commands: "go to claims", "show reinsurance", "explain MGA") | All | P1 |
| F15 | Admin content editor (update components, KPIs, tools) | Internal | P0 |
| F16 | Analytics dashboard (views per stage, export count, persona mix) | Internal | P1 |
| F17 | Billing (Individual Pro, Team, Enterprise) via Stripe | All | P2 |

---

## 6. Core features — detailed

### 6.1 Value Chain explorer (F4)

**Layout:** one horizontal row of 11 cards (scroll on mobile, fit on desktop).

**The 11 components and their color bands:**

| # | Component | Band | Color |
|---|-----------|------|-------|
| 1 | Market Research & Analysis | Pre-sale | `#E9D5FF` tile / `#7C3AED` icon |
| 2 | Product Development | Pre-sale | Pre-sale band |
| 3 | Marketing & Distribution | Pre-sale | Pre-sale band |
| 4 | Customer Acquisition | Pre-sale | Pre-sale band |
| 5 | Underwriting | Risk & Policy | `#D1FAE5` tile / `#10B981` icon |
| 6 | Policy Administration | Risk & Policy | Risk & Policy |
| 7 | Billing & Collections | Financial | `#FDE68A` tile / `#D97706` icon |
| 8 | Claims Management | Service | `#FECACA` tile / `#DC2626` icon |
| 9 | Payments | Financial | Financial |
| 10 | Customer Service | Service | Service |
| 11 | Performance Management | Strategy | `#EDE9FE` tile / `#6D28D9` icon |

> *Note:* the "Strategy" band uses a deeper purple than the primary brand purple, so the brand stays readable.

**Interactions:**
- Hover a component card → elevated shadow, short description tooltip.
- Click → right-side **expand panel** slides in with:
  - Activities (bulleted, max 6)
  - KPIs (each with definition, benchmark range, data source)
  - Tools used (Guidewire, Duck Creek, Majesco, Salesforce FSC, Snowflake, etc. — linked)
  - Insurtech examples (only shown when overlay ON)
  - "Deep-link to Data Flow stage" button (maps component → lifecycle stage)
- Right-click / long-press → "Pin annotation" for workspace members.

**Empty/edge states:** component without data yet → grey skeleton with "Editors: add content" CTA for admins.

### 6.2 Sub-sector explorer (F5)

Three primary tabs + one Specialty tab:

- **Commercial Lines (P&C):** Property, General Liability, Workers' Comp, Commercial Auto, Umbrella/Excess, Inland Marine, Professional Liability (E&O), D&O, Cyber.
- **Personal Lines (P&C):** Auto, Homeowners, Renters, Condo, Personal Umbrella, Flood (NFIP / private), Earthquake.
- **Life & Health (L&H):** Term Life, Whole/Universal Life, Variable, Annuities (Fixed/Variable/Indexed), Group Life, Individual Health (ACA), Group Health, Medicare Advantage / Supplement, Dental, Vision, Disability, LTC.
- **Specialty:** Marine, Aviation, Energy, Political Risk, Trade Credit, Bond/Surety, Parametric.

Each sub-sector card shows:
- Product types (pills)
- Typical risk characteristics (3–5 bullets)
- Business model: direct/agency/broker; distribution split; loss ratio band; reinsurance intensity
- Regulatory notes (NAIC, state DOI specifics where relevant)

**Compare mode:** select up to 3 sub-sectors; side-by-side table for loss ratio, combined ratio, distribution mix, reinsurance intensity, growth.

### 6.3 Data Flow visualisation (F6)

Horizontal pipeline of 8 stages.

| Stage | Inputs | Outputs | Systems | KPIs | Data points |
|-------|--------|---------|---------|------|-------------|
| Acquire | Leads, quotes requested, channel | Qualified leads, submitted apps | CRM (Salesforce FSC), quote engines | CAC, quote-to-bind, channel mix | Lead source, ZIP, LoB, contact |
| Underwrite | Application, 3rd-party data (MVR, LexisNexis, CLUE, credit) | Risk score, decline/accept, pricing | UW workbench (Guidewire UW, Duck Creek Policy) | Hit ratio, UW expense ratio, decline rate | Rating factors, risk score |
| Issue & Administer | Bound application, forms, state filings | Policy document, declarations page, endorsements | Policy admin (Guidewire PC, Duck Creek, Majesco) | Policy count, endorsement turnaround | Policy #, effective date, coverage |
| Bill & Collect | Billing schedule, pay method | Invoices, payments, installments | Billing (Guidewire BillingCenter, Oneshield) | DSO, on-time payment rate | Premium, installments, NSF count |
| Claims | FNOL, supporting docs, SIU flags | Reserves, denial, payment | Claims (Guidewire ClaimCenter, Snapsheet) | Cycle time, LAE ratio, severity | Claim #, LoB, loss type, reserves |
| Payments | Approved claim, subrogation, salvage | Indemnity payments, recoveries | Payments rail (ACH, check, digital wallet) | First-contact resolution, payment SLA | Payee, amount, method |
| Renew / Retain | Policy book, loss exp, competitor quotes | Renewal offer, non-renewal | Renewal engine, retention models | Retention rate, renewal price change | Expiring premium, renewed premium |
| Reinsurance | Ceded portfolio, treaties, facultative | Ceded premium, recoveries | Re systems (Sapiens, SAP FS-RI) | Cession %, net retained loss ratio | Treaty ID, quota share, XoL attachment |

**Animation behavior:** dotted line pulses left-to-right; each stage node glows when active; right-side detail card cross-fades to the active stage's content.

### 6.4 Reinsurance module (F7)

**Tabs:**
- Treaty (Quota Share, Surplus, Excess of Loss — with attachment point / limit diagram)
- Facultative (per-risk, for non-standard)
- Flow (highlighted card — this is the book of business approach)

**Simulator:**
- Slider 0–100% **ceded**
- Live bar chart: Gross Premium Written → Ceded Premium → Net Retained
- Live bar chart: Gross Loss → Ceded Loss → Net Loss
- Balance-sheet impact card: surplus relief, RBC impact (rough), combined ratio shift
- Presets: "Small carrier", "Regional mutual", "Specialty MGA with fronting".

### 6.5 Insurtech overlay (F8)

Toggle in the top-right. When ON:
- Overlay pins appear on the Value Chain and Data Flow
- Each pin: logo + one-line description + link to company
- Examples: Lemonade (claims automation), Root (telematics), Hippo (home IoT), At-Bay (cyber UW), Next (SMB distribution), Tractable (AI claims triage), Snapsheet (claims), Socotra (core), Duck Creek (core), Guidewire (core)
- Insurtech Founders can **add their own pin** to their workspace (not public)

### 6.6 Animation mode (F9)

**Modes:**
- **Auto-play** — GIF-like, 30s loop across the 8 stages.
- **Step-by-step** — manual "Next/Back" with narrator captions.
- **Scrub** — timeline scrub bar (video-style).

**Narration:** short text captions per stage; optional voice-over post-v1.

### 6.7 Export & share (F10, F11)

**Export:**
- PNG (current viewport)
- PNG (full infographic — entire chain + data flow stacked)
- Animated GIF (from animation mode) — server-side render
- PDF report (persona-aware: Carrier Exec report ≠ Student report); cover page + chain + stage details + glossary

**Share:**
- Public link (read-only)
- Team link (requires workspace membership)
- Embed iframe (3 sizes: 16:9, 4:3, card)
- Copy-to-clipboard for Slack/Notion link previews (OG tags)

### 6.8 Annotations & comments (F12)

- Annotation pin on any component/stage.
- Threaded comments.
- @-mention teammates.
- Resolve / reopen.
- Email + in-app notifications.

### 6.9 Glossary (F13)

300+ terms (CAC, Loss Ratio, Combined Ratio, LAE, ULAE, IBNR, RBC, Quota Share, XoL, FNOL, E&O, D&O, MGA, TPA, Surplus Lines, Non-admitted, Admitted, NAIC, etc.). Each term is deep-linkable, has a definition, and links back to the stage/component where it appears.

### 6.10 Admin content editor (F15)

Internal tool to update: components, activities, KPIs (with benchmarks + sources), tools, sub-sectors, insurtech examples, glossary. Versioned, draft-then-publish.

---

## 7. User flows

### 7.1 First-time visitor → free account
Landing → Sign up (email) → Verify OTP → Select persona → Select primary line of business → Select goals (learn / present / fork) → Default dashboard for persona.

### 7.2 Value Chain exploration
Dashboard → Value Chain tab → Hover components → Click "Underwriting" → Expand panel → Toggle Insurtech overlay → Pin a comment → Export PNG.

### 7.3 Reinsurance presentation
Login → Reinsurance module → Select "Regional mutual" preset → Adjust slider to 40% ceded → Export PDF with cover "Acme Re — April 2026 board deck".

### 7.4 Team workspace
Login → Create workspace "Acme Carrier — UW Team" → Invite 5 members → Fork map → Annotate Underwriting + Claims → Share team link.

### 7.5 Embed in Notion / deck
Login → Open Value Chain → Share → Copy embed iframe (16:9) → Paste into Notion / Google Slides.

---

## 8. Screen inventory (v1)

**Auth & onboarding**
1. Landing (public marketing home)
2. Login
3. Sign up
4. Verify OTP
5. Forgot password
6. Check mail
7. Reset password
8. Persona selection
9. Company / role onboarding (step 1 — basic profile)
10. Focus area & goals (step 2)
11. Invite teammates (step 3, skippable)

**Core explorer**
12. Dashboard (persona-aware)
13. Value Chain — overview
14. Value Chain — component detail drawer (×11 variants)
15. Sub-sector explorer — overview
16. Sub-sector detail (Commercial / Personal / L&H / Specialty)
17. Sub-sector compare mode
18. Data Flow — overview
19. Data Flow — stage detail drawer (×8 variants)
20. Reinsurance module — overview
21. Reinsurance — treaty tab
22. Reinsurance — facultative tab
23. Reinsurance — flow tab
24. Reinsurance — simulator
25. Animation mode — player
26. Insurtech overlay — pins view + insurtech directory

**Collab & export**
27. Annotations / comments panel
28. Share dialog
29. Export dialog
30. Embed preview

**Account & workspace**
31. Profile
32. Settings (notifications, theme)
33. Workspace — members
34. Workspace — billing
35. Workspace — fork/save states

**Search & reference**
36. Global search / command palette
37. Glossary index
38. Glossary term detail

**Admin**
39. Admin — component editor
40. Admin — sub-sector editor
41. Admin — insurtech directory editor
42. Admin — glossary editor
43. Admin — analytics

**System / states**
44. 404
45. 500
46. Empty state (no workspace yet)
47. Loading skeleton

---

## 9. Data model (high-level)

**Entities:**
- `User` — id, email, name, avatar, persona, primaryLoB, createdAt
- `Workspace` — id, name, plan, ownerId, createdAt
- `WorkspaceMember` — userId, workspaceId, role (owner/editor/viewer)
- `Component` — id, order (1–11), name, band (pre-sale/risk/financial/service/strategy), description, activities[], kpis[], tools[]
- `SubSector` — id, parent (Commercial/Personal/L&H/Specialty), name, products[], riskCharacteristics[], businessModel, regulatoryNotes
- `LifecycleStage` — id, order (1–8), name, inputs[], outputs[], systems[], kpis[], dataPoints[]
- `InsurtechCompany` — id, name, logoUrl, description, url, stages[] (mapping to LifecycleStage / Component)
- `GlossaryTerm` — id, term, definition, sources[], relatedComponentIds[], relatedStageIds[]
- `Annotation` — id, workspaceId, authorId, target (component/stage), body, resolved
- `Comment` — id, annotationId, authorId, body, createdAt
- `Export` — id, userId, workspaceId, type (png/pdf/gif), url, createdAt
- `SimulatorRun` — id, userId, preset, cededPct, grossPremium, results JSON
- `Subscription` — id, workspaceId, stripeCustomerId, plan, status

**Key data points captured per component/stage:** see tables in §6.1 and §6.3.

---

## 10. States, edge cases, error handling

- Offline: read-only from service worker cache for the last-viewed chain + data flow.
- Large exports (GIF): job queue + email on completion.
- Embed with auth-required content: fallback to a public preview with "Login to see details" overlay.
- Simulator input boundaries: premium > 0, ceded 0–100%; invalid = red toast.
- Admin edits during live traffic: draft/publish; only publish flips live content.

---

## 11. Design system (purple mapping of Charantra style)

**Primary brand**
- `--brand-50:  #F5F3FF`
- `--brand-100: #EDE9FE`
- `--brand-200: #DDD6FE`
- `--brand-300: #C4B5FD`
- `--brand-400: #A78BFA`
- `--brand-500: #8B5CF6` ← primary
- `--brand-600: #7C3AED`
- `--brand-700: #6D28D9`
- `--brand-800: #5B21B6`
- `--brand-900: #4C1D95`

**Neutrals**
- Navy headings `#0F172A`
- Body slate `#475569`
- Muted `#94A3B8`
- Card `#FFFFFF`
- Canvas wash: radial-gradient from `#F5F3FF` (top-left) → `#FFFFFF` (center) → `#FDF4FF` (bottom-right). *(Replaces Charantra peach → lilac; stays pastel.)*

**Semantic** (unchanged from Charantra)
- Success `#16A34A` / bg `#DCFCE7`
- Warning `#F59E0B` / bg `#FEF3C7`
- Danger `#EF4444` / bg `#FEE2E2`

**Gradient (hero/score cards)**
`linear-gradient(90deg, #8B5CF6 0%, #A855F7 50%, #EC4899 100%)`

**Components:**
- Card: white, radius 14 px, shadow `0 8px 24px rgba(124,58,237,0.08)`.
- Primary button: solid `#7C3AED`, white text, radius 10 px.
- Secondary button: white + 1 px `#7C3AED` border + purple text.
- Text link: purple + chevron.
- Inputs: white, 1 px `#E2E8F0`, focus ring `#A78BFA`.
- Toggles: purple-on, slate-off.
- Stepper: completed = green check, active = purple filled, upcoming = slate outline.
- Icons: Lucide, 1.75 px stroke, always inside a 44×44 rounded tile tinted 10% of the icon color.

**Typography:** Inter or Plus Jakarta Sans. Title 26/32 semibold, body 14/22 regular.

---

## 12. Analytics & success metrics

**Product KPIs**
- DAU / WAU / MAU
- % of signups that complete onboarding
- Stage views per session
- Exports per user per week
- Embed views per week
- Retention D7 / D30
- Time-to-first-export

**North-star:** *Weekly active explorers who complete ≥1 export or share.*

**Business KPIs**
- Team workspaces created
- Paid conversion (Pro, Team, Enterprise)
- MRR, churn

**Instrumentation:** PostHog (events), Sentry (errors), Stripe (billing).

---

## 13. Risks & open questions

- **Content freshness**: value-chain content must track tooling shifts (Duck Creek vs. Guidewire cloud). → editorial cadence, versioned content.
- **Legal**: using insurtech logos / KPMG framing. → cite source, no endorsement implied; allow companies to request removal.
- **Export fidelity**: PNG/GIF of animations is the hardest eng task. → server-side headless Chrome queue.
- **Persona defaults**: do we auto-route or let user choose? → user chooses on first run, remembered after.
- **Open:** do we support Spanish UI at launch (US bilingual agents)?

---

## 14. Roadmap / milestones

| Milestone | Scope | Duration |
|-----------|-------|----------|
| **M0 — Foundations** | Repo, design tokens, auth, onboarding, persona selection, empty dashboard | 1 week |
| **M1 — Value Chain + Sub-sector** | F4, F5, glossary seed, admin editor v0 | 1.5 weeks |
| **M2 — Data Flow + Animation** | F6, F9, deep-links, command palette | 1.5 weeks |
| **M3 — Reinsurance + Insurtech overlay** | F7, F8, logo directory | 1 week |
| **M4 — Export + Share + Embed** | F10, F11, headless-Chrome render worker | 1 week |
| **M5 — Workspace + Billing** | F3, F12, F17 (Stripe) | 1.5 weeks |
| **M6 — Polish + Analytics + v1 launch** | Sentry, PostHog, perf, a11y, SEO | 1 week |

Total: **~9 weeks** to v1 with one full-stack engineer + a part-time designer.

---

## 15. Approvals

- [ ] Product scope confirmed
- [ ] Persona list confirmed
- [ ] Design direction (purple Charantra-style) confirmed
- [ ] Tech stack confirmed (see IMPLEMENTATION_PLAN.md)
- [ ] Milestones & timeline confirmed

*Once all five boxes are checked, development begins at M0.*
