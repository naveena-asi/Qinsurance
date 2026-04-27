"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Mail, MessageSquare, Bug, Building2, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const TOPICS = [
  { id: "sales",      label: "Talk to sales",        icon: Building2,    blurb: "Team plans, pricing, security review, procurement." },
  { id: "support",    label: "Product support",      icon: MessageSquare, blurb: "Stuck on a feature, lost data, billing question." },
  { id: "bug",        label: "Report a bug",         icon: Bug,          blurb: "Something broke or showed wrong data — tell us where." },
  { id: "press",      label: "Press / partnerships", icon: Mail,         blurb: "Media, integrations, insurtech listings." },
] as const;

export default function Page() {
  const [topic, setTopic] = useState<typeof TOPICS[number]["id"]>("support");
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [body, setBody]   = useState("");
  const [sent, setSent]   = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setBody("");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition mb-6">
          <ArrowLeft className="w-4 h-4" /> Home
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
          Talk to us. We answer in one business day.
        </h1>
        <p className="text-ink-soft mt-2 max-w-2xl">
          Pick the topic, tell us what's going on. For account-specific issues,
          including the workspace name in the message gets you a faster route.
        </p>

        <div className="mt-8 grid lg:grid-cols-[1.4fr_1fr] gap-6">
          <Card className="p-6">
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="qi-label">Topic</label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {TOPICS.map((t) => {
                    const active = topic === t.id;
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTopic(t.id)}
                        className={`text-left p-3 rounded-btn border transition ${
                          active
                            ? "border-brand-400 bg-brand-50/60"
                            : "border-ink-line hover:border-brand-300"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className={`w-4 h-4 ${active ? "text-brand-700" : "text-ink-mute"}`} />
                          <span className={`text-sm font-semibold ${active ? "text-ink" : "text-ink-soft"}`}>
                            {t.label}
                          </span>
                        </div>
                        <p className="text-[11px] text-ink-mute mt-1 leading-snug">{t.blurb}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="qi-label">Your name</label>
                  <input className="qi-input" required value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                  <label className="qi-label">Email</label>
                  <input className="qi-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>

              <div>
                <label className="qi-label">Message</label>
                <textarea
                  className="qi-input min-h-[120px] py-2"
                  required
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Workspace name, what you tried, what you expected, what happened…"
                />
              </div>

              <Button type="submit" className="w-full">
                {sent ? <><CheckCircle2 className="w-4 h-4" /> Sent — we'll reply within 1 business day</> : "Send message"}
              </Button>
            </form>
          </Card>

          <div className="space-y-4">
            <Card className="p-5">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2">Direct email</div>
              <ul className="text-sm space-y-1.5">
                <li><span className="text-ink-mute w-20 inline-block">Sales</span><span className="font-mono text-ink">sales@quantana.co</span></li>
                <li><span className="text-ink-mute w-20 inline-block">Support</span><span className="font-mono text-ink">support@quantana.co</span></li>
                <li><span className="text-ink-mute w-20 inline-block">Privacy</span><span className="font-mono text-ink">privacy@quantana.co</span></li>
                <li><span className="text-ink-mute w-20 inline-block">Legal</span><span className="font-mono text-ink">legal@quantana.co</span></li>
              </ul>
            </Card>

            <Card className="p-5">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2">Office</div>
              <p className="text-sm text-ink-soft leading-relaxed">
                Quantana, Inc.<br />
                254 Chapman Rd, Ste 208<br />
                Newark, DE 19702 · USA
              </p>
            </Card>

            <Card className="p-5">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-2">Already a customer?</div>
              <p className="text-sm text-ink-soft mb-3">
                Use the in-app help. Faster routing because we already know your workspace.
              </p>
              <Link href="/login">
                <Button variant="secondary" className="w-full">Open the app</Button>
              </Link>
            </Card>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
