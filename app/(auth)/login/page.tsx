"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SocialButtons } from "@/components/auth/SocialButtons";
import { useSession } from "@/lib/session";
import { seedDemoAccount } from "@/lib/demo-seed";

export default function LoginPage() {
  const router = useRouter();
  const setUser = useSession((s) => s.setUser);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    // M0: mocked auth — persist session client-side, route to dashboard
    setTimeout(() => {
      setUser({ email, name: email.split("@")[0] });
      router.push("/dashboard");
    }, 450);
  }

  function useDemo() {
    seedDemoAccount();
    router.push("/dashboard");
  }

  return (
    <div className="animate-fade-up">
      <h1 className="text-3xl font-bold tracking-tight text-ink">Welcome back</h1>
      <p className="mt-1.5 text-ink-soft">Sign in to your Qinsurance account to continue.</p>

      <button
        type="button"
        onClick={useDemo}
        className="mt-6 w-full group rounded-card border border-brand-200 bg-gradient-to-r from-brand-50 via-white to-pink-50/60 p-4 flex items-center gap-3 hover:border-brand-400 hover:shadow-card transition text-left"
      >
        <span
          className="w-10 h-10 rounded-tile flex items-center justify-center text-white shrink-0"
          style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
        >
          <Sparkles className="w-5 h-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-ink">Try the demo account</div>
          <div className="text-xs text-ink-soft">One click — Pinnacle P&amp;C · Carrier Strategy view · Policy PC-2026-0482 pre-loaded.</div>
        </div>
        <span className="text-brand-700 font-semibold text-sm group-hover:translate-x-0.5 transition">→</span>
      </button>

      <form onSubmit={submit} className="mt-6 space-y-4">
        <div>
          <label className="qi-label">Email address</label>
          <Input
            type="email"
            placeholder="you@example.com"
            icon={<Mail className="w-4 h-4" />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoFocus
            required
          />
        </div>

        <div>
          <label className="qi-label">Password</label>
          <Input
            type={showPw ? "text" : "password"}
            placeholder="••••••••••"
            icon={<Lock className="w-4 h-4" />}
            trailing={
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? "Hide password" : "Show password"}
                className="hover:text-brand-700"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            }
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="inline-flex items-center gap-2 text-sm text-ink-soft cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-ink-line accent-brand-600"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Remember me
          </label>
          <Link href="/forgot" className="qi-link text-sm">Forgot password?</Link>
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Signing in…" : "Login"}
        </Button>

        <p className="text-sm text-center text-ink-soft">
          Don&apos;t have an account? <Link href="/signup" className="qi-link">Sign up</Link>
        </p>

        <Divider label="OR WITH EMAIL" />

        <SocialButtons />

        <div className="pt-2 text-center text-[11px] text-ink-mute inline-flex items-center gap-1.5 justify-center w-full">
          <Shield className="w-3.5 h-3.5" /> Your data is encrypted and secure
        </div>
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
