import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export const metadata = {
  title: "Privacy Policy — Qinsurance",
  description: "How Qinsurance collects, uses, and protects your data.",
};

export default function Page() {
  const updated = "April 25, 2026";
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition mb-6">
          <ArrowLeft className="w-4 h-4" /> Home
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Privacy Policy</h1>
        <p className="text-ink-mute text-sm mt-2">Last updated: {updated}</p>

        <div className="mt-8 space-y-7 text-ink-soft leading-relaxed">
          <Section title="1. What this is">
            Qinsurance is operated by Quantana ("we", "us"). This page explains what
            personal information we collect when you use the portal, why we collect
            it, and the choices you have.
          </Section>

          <Section title="2. What we collect">
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Account data — your name, email, role/persona, and workspace membership.</li>
              <li>Usage data — pages opened, features used, exports generated, queries run against the AI copilot.</li>
              <li>Annotations and uploads — anything you save into a workspace, including company profiles you onboard.</li>
              <li>Device data — IP address, browser, OS, screen size — for security and product analytics.</li>
            </ul>
          </Section>

          <Section title="3. How we use it">
            To run the service, secure your account, debug issues, route you to the
            correct persona view on login, and (with your consent) email product
            updates. We do not sell your personal data.
          </Section>

          <Section title="4. Sharing">
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Other members of your workspace — for shared annotations and exports.</li>
              <li>Sub-processors we rely on for hosting (Vercel), analytics (PostHog), email (Resend), and error reporting (Sentry).</li>
              <li>Authorities, when legally required.</li>
            </ul>
          </Section>

          <Section title="5. Retention">
            Account data is retained for the lifetime of your account plus 90 days.
            Usage logs are retained for 13 months. You may request deletion at any
            time via <Link href="/contact" className="qi-link">Contact</Link>.
          </Section>

          <Section title="6. Your rights">
            Depending on jurisdiction, you may have the right to access, export,
            correct, restrict, or delete your personal data, and to withdraw consent
            for analytics. Email <span className="font-mono text-ink">privacy@quantana.co</span>.
          </Section>

          <Section title="7. Security">
            We use TLS for transit, encryption at rest, role-based access control
            inside the team, and continuous monitoring. No system is perfectly
            secure — please use a strong, unique password.
          </Section>

          <Section title="8. Changes">
            We will post any material change to this page and email account owners
            at least 14 days before it takes effect.
          </Section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-bold text-ink mb-2">{title}</h2>
      <div className="text-sm">{children}</div>
    </section>
  );
}
