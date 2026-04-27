import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Layers, Share2, PlayCircle } from "lucide-react";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { BandBadge } from "@/components/ui/BandBadge";
import { VALUE_CHAIN, LIFECYCLE } from "@/lib/valueChain";
import { PERSONAS } from "@/lib/personas";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* Hero */}
      <section className="max-w-6xl mx-auto w-full px-6 pt-20 pb-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <span className="qi-chip mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              For everyone in US insurance
            </span>
            <h1 className="text-[44px] leading-[1.1] md:text-[56px] font-bold tracking-tight text-ink">
              You can name 30 insurtechs.{" "}
              <span className="qi-gradient-text">
                Can you name where they plug in?
              </span>
            </h1>
            <p className="mt-5 text-ink-soft text-lg max-w-xl">
              The US insurance industry is a $1.5T machine almost nobody sees end-to-end.
              Carriers, MGAs, brokers, reinsurers, sub-sectors, and every insurtech —
              mapped to the lifecycle stages and value-chain components they actually
              touch. Pick your role; the portal opens to the view you'll use.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/signup">
                <Button size="lg">
                  Start free — pick your role
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="secondary">
                  <PlayCircle className="w-4 h-4" />
                  Watch a live policy run
                </Button>
              </Link>
            </div>
            <div className="mt-6 flex items-center gap-4 text-xs text-ink-mute">
              <span>No credit card · Free forever for individuals</span>
              <span className="h-1 w-1 bg-ink-mute rounded-full" />
              <span>Team workspaces · Shared exports</span>
            </div>
          </div>

          <div className="relative animate-fade-up">
            <HeroCard />
          </div>
        </div>
      </section>

      {/* Value chain strip */}
      <section id="chain" className="max-w-6xl mx-auto w-full px-6 pt-10 pb-14">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-ink">Most teams know 3 of these well. The other 8 are where margin leaks.</h2>
            <p className="text-ink-soft mt-1.5">
              Marketing through performance management — every component your business runs on,
              with the activities, KPIs, and partner systems that actually do the work.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <BandBadge band="presale" />
            <BandBadge band="risk" />
            <BandBadge band="financial" />
            <BandBadge band="service" />
            <BandBadge band="strategy" />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {VALUE_CHAIN.map((c) => (
            <Card key={c.id} interactive className="p-4">
              <div className="flex items-center gap-2.5">
                <IconTile icon={<c.icon />} band={c.band} size="sm" />
                <span className="text-[10px] font-semibold text-ink-mute">#{c.order}</span>
              </div>
              <div className="mt-3 text-sm font-semibold text-ink leading-tight">{c.name}</div>
              <div className="mt-1 text-xs text-ink-soft leading-snug">{c.blurb}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Lifecycle strip */}
      <section id="flow" className="max-w-6xl mx-auto w-full px-6 py-14">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-ink">Follow one policy through every stage. See where the money actually moves.</h2>
            <p className="text-ink-soft mt-1.5">
              Acquire, Underwrite, Issue, Bill, Claim, Pay, Renew, Cede — eight stages,
              real records at each one, click any node to jump in.
            </p>
          </div>
        </div>
        <Card className="p-6">
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-3">
            {LIFECYCLE.map((s, i) => (
              <div key={s.id} className="flex flex-col items-center text-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{
                    background:
                      i === 0 ? "linear-gradient(135deg,#8633B8,#581585)" : "#EDE9FE",
                    color: i === 0 ? "#fff" : "#581585",
                  }}
                >
                  {s.order}
                </div>
                <div className="mt-2 text-[13px] font-semibold text-ink">{s.name}</div>
                <div className="text-[11px] text-ink-mute">{s.blurb}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 h-px bg-gradient-to-r from-brand-200 via-brand-400 to-pink-300" />
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button variant="secondary">
              <PlayCircle className="w-4 h-4" /> Auto-play
            </Button>
            <Button variant="ghost">Step-by-step</Button>
            <span className="ml-auto text-xs text-ink-mute">Narration, scrub bar, export to GIF — all in-app.</span>
          </div>
        </Card>
      </section>

      {/* Personas */}
      <section id="personas" className="max-w-6xl mx-auto w-full px-6 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-ink">An underwriter and an investor look at insurance differently. So should the portal.</h2>
        <p className="text-ink-soft mt-1.5 mb-6">
          Pick your role at signup — your home screen, the data you see first,
          and the tools you reach for change accordingly. No re-onboarding when you switch.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PERSONAS.map((p) => (
            <Card key={p.id} interactive className="p-5">
              <div className="flex items-start gap-3">
                <IconTile icon={<p.icon />} band="presale" />
                <div className="min-w-0">
                  <div className="font-semibold text-ink">{p.title}</div>
                  <p className="text-sm text-ink-soft mt-1 leading-snug">{p.blurb}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="max-w-6xl mx-auto w-full px-6 py-14 grid md:grid-cols-3 gap-4">
        <Card className="p-6">
          <IconTile icon={<ShieldCheck />} band="risk" size="lg" />
          <h3 className="mt-4 font-semibold text-ink">Treaty math is a black box for most of the org.</h3>
          <p className="text-sm text-ink-soft mt-1.5">
            Treaty, facultative, and flow placements visualized end-to-end.
            Drag the cession % and watch the balance-sheet impact update live.
          </p>
        </Card>
        <Card className="p-6">
          <IconTile icon={<Layers />} band="strategy" size="lg" />
          <h3 className="mt-4 font-semibold text-ink">Insurtech maps go stale the day they ship.</h3>
          <p className="text-sm text-ink-soft mt-1.5">
            Lemonade, Root, Hippo, Tractable, At-Bay — pinned to the exact
            value-chain components they replace or augment, kept current in-app.
          </p>
        </Card>
        <Card className="p-6">
          <IconTile icon={<Share2 />} band="financial" size="lg" />
          <h3 className="mt-4 font-semibold text-ink">You'll need to brief someone on this by Friday.</h3>
          <p className="text-sm text-ink-soft mt-1.5">
            Export a persona-aware PDF, drop a PNG into your deck, or embed the
            live map in Notion or Confluence — no screenshots required.
          </p>
        </Card>
      </section>

      {/* CTA */}
      <section id="pricing" className="max-w-6xl mx-auto w-full px-6 py-14">
        <Card className="p-10 md:p-14 text-center relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{ backgroundImage: "linear-gradient(90deg,#8633B8,#9c4dcc)" }}
          />
          <h2 className="text-3xl md:text-4xl font-bold text-ink">Pick your role. See the version of insurance you actually work in.</h2>
          <p className="text-ink-soft mt-3 max-w-xl mx-auto">
            Sign up in under a minute. Free forever for individuals — team workspaces,
            private annotations, and shared exports on paid plans.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link href="/signup"><Button size="lg">Create your free account <ArrowRight className="w-4 h-4" /></Button></Link>
            <Link href="/login"><Button size="lg" variant="secondary">Sign in</Button></Link>
          </div>
        </Card>
      </section>

      <SiteFooter />
    </div>
  );
}

function HeroCard() {
  return (
    <div className="relative">
      <div
        className="absolute -inset-6 blur-2xl opacity-40 rounded-[32px]"
        style={{ background: "linear-gradient(135deg,#EDE9FE,#FDF4FF)" }}
      />
      <Card className="relative p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="text-[11px] text-ink-mute">atlas.qinsurance.co</div>
        </div>

        <div
          className="mt-5 rounded-card p-5 text-white relative overflow-hidden"
          style={{ background: "linear-gradient(90deg,#8633B8 0%,#9c4dcc 50%,#9c4dcc 100%)" }}
        >
          <div className="text-[11px] tracking-wider opacity-90">COMPLETENESS SCORE</div>
          <div className="mt-1 text-4xl font-extrabold">92/100</div>
          <div className="mt-2 text-[11px] opacity-90">
            Underwriting + reinsurance layers verified · 8 of 8 lifecycle stages covered
          </div>
          <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-5 gap-2">
          {VALUE_CHAIN.slice(0, 5).map((c) => (
            <div key={c.id} className="flex flex-col items-center">
              <IconTile icon={<c.icon />} band={c.band} size="sm" />
              <div className="mt-1.5 text-[10px] text-center text-ink-soft leading-tight">
                {c.name}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 p-3 rounded-xl bg-brand-50/60 border border-brand-100 text-xs text-brand-800 flex items-start gap-2">
          <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>
            <b>AI insight:</b> Toggle the insurtech overlay to pin Lemonade, Root, and Tractable on the chain.
          </span>
        </div>
      </Card>
    </div>
  );
}
