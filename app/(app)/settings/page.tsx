"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, User, Bell, Shield, Palette, KeyRound, Trash2, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/cn";

export default function Page() {
  const user = useSession((s) => s.user);
  const setUser = useSession((s) => s.setUser);
  const onboarding = useSession((s) => s.onboarding);
  const patchOnboarding = useSession((s) => s.patchOnboarding);

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [company, setCompany] = useState(onboarding.companyName ?? "");
  const [role, setRole] = useState(onboarding.role ?? "");

  const [notif, setNotif] = useState({
    weeklyDigest: true,
    annotations: true,
    workspaceInvites: true,
    productUpdates: false,
  });

  function saveProfile() {
    if (user) setUser({ ...user, name, email });
    patchOnboarding({ companyName: company, role });
  }

  return (
    <div className="px-6 py-8 max-w-4xl mx-auto space-y-6">
      <div>
        <div className="qi-chip mb-3">Settings</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Settings</h1>
        <p className="text-ink-soft mt-1.5">Profile, notifications, security, appearance.</p>
      </div>

      {/* Profile */}
      <Card className="p-6">
        <SectionHeader icon={<User />} title="Profile" />
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <Field label="Full name"><Input value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <Field label="Email"><Input icon={<Mail className="w-4 h-4" />} type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          <Field label="Company"><Input value={company} onChange={(e) => setCompany(e.target.value)} /></Field>
          <Field label="Role"><Input value={role} onChange={(e) => setRole(e.target.value)} /></Field>
        </div>
        <div className="mt-4 flex items-center justify-end">
          <Button onClick={saveProfile}>Save profile</Button>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="p-6">
        <SectionHeader icon={<Bell />} title="Notifications" />
        <div className="mt-4 space-y-2">
          <Toggle label="Weekly digest"      sub="Mon mornings — summary of your workspace activity." value={notif.weeklyDigest}      onChange={(v) => setNotif((n) => ({ ...n, weeklyDigest: v }))} />
          <Toggle label="Annotations"        sub="When teammates comment on your annotations."        value={notif.annotations}      onChange={(v) => setNotif((n) => ({ ...n, annotations: v }))} />
          <Toggle label="Workspace invites"  sub="When someone invites you to a workspace."           value={notif.workspaceInvites} onChange={(v) => setNotif((n) => ({ ...n, workspaceInvites: v }))} />
          <Toggle label="Product updates"    sub="New features, content drops."                        value={notif.productUpdates}   onChange={(v) => setNotif((n) => ({ ...n, productUpdates: v }))} />
        </div>
      </Card>

      {/* Security */}
      <Card className="p-6">
        <SectionHeader icon={<Shield />} title="Security" />
        <div className="mt-4 space-y-3">
          <Row label="Password" sub="Last updated 14 days ago" cta="Change password" href="/reset" />
          <Row label="Two-factor authentication" sub="SMS or authenticator app" cta="Enable 2FA" disabled />
          <Row label="Active sessions" sub="1 active session — this browser" cta="Revoke all" disabled />
        </div>
      </Card>

      {/* Appearance */}
      <Card className="p-6">
        <SectionHeader icon={<Palette />} title="Appearance" />
        <div className="mt-4 grid md:grid-cols-3 gap-3">
          <ThemeOption label="Light" active />
          <ThemeOption label="Dark" disabled />
          <ThemeOption label="Auto (system)" disabled />
        </div>
      </Card>

      {/* API + integrations */}
      <Card className="p-6">
        <SectionHeader icon={<KeyRound />} title="API &amp; integrations" />
        <div className="mt-4 grid md:grid-cols-3 gap-3">
          <Integration name="Slack" status="Disconnected" />
          <Integration name="Salesforce FSC" status="Disconnected" />
          <Integration name="Guidewire" status="Disconnected" />
        </div>
        <div className="mt-4">
          <Link href="/settings/api">
            <Button variant="secondary"><KeyRound className="w-4 h-4" /> Manage API keys &amp; webhooks</Button>
          </Link>
        </div>
      </Card>

      {/* Billing */}
      <Card className="p-6">
        <SectionHeader icon={<KeyRound />} title="Billing &amp; usage" />
        <div className="mt-4 text-sm text-ink-soft">Invoices, payment method, and usage limits for your workspace.</div>
        <div className="mt-4">
          <Link href="/settings/billing">
            <Button variant="secondary">Open billing</Button>
          </Link>
        </div>
      </Card>

      {/* Danger zone */}
      <Card className="p-6 border-rose-200">
        <SectionHeader icon={<Trash2 />} title="Danger zone" tone="rose" />
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          <Row label="Reset onboarding" sub="Re-run the persona / profile / goals onboarding." cta="Reset" href="/onboarding/persona" />
          <Row label="Delete account" sub="Permanently remove your account and workspaces." cta="Delete" disabled tone="rose" />
        </div>
      </Card>
    </div>
  );
}

function SectionHeader({ icon, title, tone }: { icon: React.ReactNode; title: string; tone?: "rose" }) {
  return (
    <div className="flex items-center gap-2">
      <span className={cn(
        "w-8 h-8 rounded-lg flex items-center justify-center",
        tone === "rose" ? "bg-rose-50 text-rose-700" : "bg-brand-50 text-brand-700",
      )}>
        {icon}
      </span>
      <div className="text-base font-bold text-ink">{title}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="qi-label">{label}</div>
      {children}
    </label>
  );
}

function Toggle({ label, sub, value, onChange }: { label: string; sub: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div>
        <div className="text-sm font-semibold text-ink">{label}</div>
        <div className="text-[11px] text-ink-soft">{sub}</div>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={cn("relative w-10 h-5 rounded-full transition", value ? "bg-brand-600" : "bg-ink-line")}
        aria-pressed={value}
      >
        <span className={cn("absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition", value && "translate-x-5")} />
      </button>
    </div>
  );
}

function Row({ label, sub, cta, href, disabled, tone }: { label: string; sub: string; cta: string; href?: string; disabled?: boolean; tone?: "rose" }) {
  const inner = (
    <div className="flex items-center justify-between gap-3">
      <div>
        <div className="text-sm font-semibold text-ink">{label}</div>
        <div className="text-[11px] text-ink-soft">{sub}</div>
      </div>
      <span className={cn(
        "inline-flex items-center gap-1 text-xs font-semibold transition",
        disabled ? "text-ink-mute" : tone === "rose" ? "text-rose-700 hover:text-rose-900" : "text-brand-700 hover:text-brand-900",
      )}>
        {cta} {!disabled && <ArrowRight className="w-3 h-3" />}
      </span>
    </div>
  );
  return href && !disabled
    ? <Link href={href} className="block qi-card p-4 hover:shadow-cardHover hover:-translate-y-0.5 transition">{inner}</Link>
    : <div className={cn("qi-card p-4", disabled && "opacity-70")}>{inner}</div>;
}

function ThemeOption({ label, active, disabled }: { label: string; active?: boolean; disabled?: boolean }) {
  return (
    <div className={cn(
      "qi-card p-4 text-center",
      active && "ring-2 ring-brand-300 border-brand-300",
      disabled && "opacity-60",
    )}>
      <div className="text-sm font-semibold text-ink">{label}</div>
      {active && <div className="mt-1 text-[10px] font-semibold text-brand-700">Current</div>}
      {disabled && <div className="mt-1 text-[10px] text-ink-mute">Coming soon</div>}
    </div>
  );
}

function Integration({ name, status }: { name: string; status: string }) {
  return (
    <div className="qi-card p-4 flex items-center justify-between">
      <div className="text-sm font-semibold text-ink">{name}</div>
      <span className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold bg-ink-line/40 text-ink-soft">{status}</span>
    </div>
  );
}
