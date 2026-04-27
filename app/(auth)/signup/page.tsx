"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock, Mail, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SocialButtons } from "@/components/auth/SocialButtons";
import { useSession } from "@/lib/session";

export default function SignupPage() {
  const router = useRouter();
  const setUser = useSession((s) => s.setUser);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || !password) return;
    setLoading(true);
    // M0: mocked — pretend we sent an OTP and route there
    setTimeout(() => {
      setUser({ email, name });
      router.push(`/verify?email=${encodeURIComponent(email)}`);
    }, 450);
  }

  return (
    <div className="animate-fade-up">
      <h1 className="text-3xl font-bold tracking-tight text-ink">Create your account</h1>
      <p className="mt-1.5 text-ink-soft">
        Free for individuals. Upgrade to Team anytime.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-4">
        <div>
          <label className="qi-label">Full name</label>
          <Input
            type="text"
            placeholder="Jane Doe"
            icon={<User className="w-4 h-4" />}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
            required
          />
        </div>

        <div>
          <label className="qi-label">Work email</label>
          <Input
            type="email"
            placeholder="you@example.com"
            icon={<Mail className="w-4 h-4" />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="qi-label">Password</label>
          <Input
            type="password"
            placeholder="8+ characters"
            icon={<Lock className="w-4 h-4" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />
        </div>

        <p className="text-[11px] text-ink-mute">
          By signing up you agree to our <Link href="/legal/terms" className="qi-link">Terms</Link> and{" "}
          <Link href="/legal/privacy" className="qi-link">Privacy Policy</Link>.
        </p>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
        </Button>

        <p className="text-sm text-center text-ink-soft">
          Already have an account? <Link href="/login" className="qi-link">Sign in</Link>
        </p>

        <Divider label="OR CONTINUE WITH" />
        <SocialButtons />
      </form>
    </div>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 my-2">
      <div className="h-px flex-1 bg-ink-line" />
      <span className="text-[11px] tracking-widest text-ink-mute">{label}</span>
      <div className="h-px flex-1 bg-ink-line" />
    </div>
  );
}
