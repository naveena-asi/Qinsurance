import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export const metadata = {
  title: "Terms of Service — Qinsurance",
  description: "The terms governing your use of Qinsurance.",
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

        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Terms of Service</h1>
        <p className="text-ink-mute text-sm mt-2">Last updated: {updated}</p>

        <div className="mt-8 space-y-7 text-ink-soft leading-relaxed">
          <Section title="1. Agreement">
            By creating a Qinsurance account or using the portal you agree to these
            terms. If you are using Qinsurance on behalf of an organisation, you
            confirm you are authorised to bind that organisation.
          </Section>

          <Section title="2. The service">
            Qinsurance is an interactive operating picture for US insurance —
            value chain, policy lifecycle, reinsurance, sub-sectors, directory,
            templates, and an AI copilot. We add and improve features
            continuously; the service you use today may change tomorrow.
          </Section>

          <Section title="3. Your account">
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Keep your credentials safe; you are responsible for activity under your account.</li>
              <li>One person per account; do not share logins.</li>
              <li>Provide accurate information and keep it current.</li>
            </ul>
          </Section>

          <Section title="4. Acceptable use">
            Don't reverse-engineer the service, scrape the directory, upload
            content you don't have rights to, or use Qinsurance to facilitate
            fraud, discrimination, or any unlawful activity. Don't attempt to
            disrupt other users' workspaces.
          </Section>

          <Section title="5. Plans and billing">
            Free for individuals. Paid team plans bill monthly or annually in
            advance; refunds are pro-rated for unused time on annual plans only.
            See <Link href="/pricing" className="qi-link">/pricing</Link> for current
            pricing. We may change pricing with 30 days' notice for existing
            paying customers.
          </Section>

          <Section title="6. Your content">
            You retain ownership of annotations, uploads, and workspace content
            you add. You grant Qinsurance a limited licence to host, display, and
            process that content solely to operate the service for you.
          </Section>

          <Section title="7. AI copilot">
            Copilot answers are generated and may be incorrect. Always verify
            material decisions against authoritative sources. Don't paste
            confidential third-party data you aren't licensed to share.
          </Section>

          <Section title="8. Termination">
            You can cancel at any time from <Link href="/settings/billing" className="qi-link">Settings → Billing</Link>.
            We may suspend or terminate accounts that breach these terms or that
            create a security or legal risk.
          </Section>

          <Section title="9. Disclaimers">
            The service is provided "as is" without warranties. Qinsurance does
            not provide legal, regulatory, actuarial, or investment advice — you
            are responsible for decisions you make using it.
          </Section>

          <Section title="10. Liability">
            To the maximum extent permitted by law, our aggregate liability is
            limited to the amount you paid us in the 12 months preceding the
            claim, or USD 100, whichever is greater.
          </Section>

          <Section title="11. Governing law">
            These terms are governed by the laws of Delaware, USA. Disputes are
            resolved in the state and federal courts of New Castle County.
          </Section>

          <Section title="12. Contact">
            Questions about these terms: <Link href="/contact" className="qi-link">/contact</Link> or
            <span className="font-mono text-ink"> legal@quantana.co</span>.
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
