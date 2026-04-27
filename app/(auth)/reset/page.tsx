"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { BackLink } from "@/components/ui/BackLink";

export default function ResetPage() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 8) { setError("Password must be at least 8 characters."); return; }
    if (pw !== confirm) { setError("Passwords don't match."); return; }
    setError(null);
    setLoading(true);
    setTimeout(() => router.push("/login"), 400);
  }

  return (
    <div className="animate-fade-up">
      <BackLink href="/login" />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">Set a new password</h1>
      <p className="mt-1.5 text-ink-soft">Use at least 8 characters.</p>

      <form onSubmit={submit} className="mt-8 space-y-4">
        <div>
          <label className="qi-label">New password</label>
          <Input type="password" icon={<Lock className="w-4 h-4" />} value={pw} onChange={(e) => setPw(e.target.value)} required />
        </div>
        <div>
          <label className="qi-label">Confirm password</label>
          <Input type="password" icon={<Lock className="w-4 h-4" />} value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Updating…" : "Update password"}
        </Button>
        <p className="text-sm text-center text-ink-soft">
          Remember it? <Link href="/login" className="qi-link">Sign in</Link>
        </p>
      </form>
    </div>
  );
}
