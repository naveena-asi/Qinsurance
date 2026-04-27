"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { BackLink } from "@/components/ui/BackLink";

export default function ForgotPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => router.push(`/check-mail?email=${encodeURIComponent(email)}`), 400);
  }

  return (
    <div className="animate-fade-up">
      <BackLink href="/login" />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">Forgot password?</h1>
      <p className="mt-1.5 text-ink-soft">
        Enter your email and we&apos;ll send you a reset link.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-4">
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
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Sending…" : "Send reset link"}
        </Button>
        <p className="text-sm text-center text-ink-soft">
          Remember it? <Link href="/login" className="qi-link">Sign in</Link>
        </p>
      </form>
    </div>
  );
}
