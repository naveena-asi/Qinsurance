"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BackLink } from "@/components/ui/BackLink";

export default function VerifyPage() {
  return (
    <Suspense fallback={null}>
      <VerifyInner />
    </Suspense>
  );
}

function VerifyInner() {
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email") ?? "your inbox";

  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const [resendIn, setResendIn] = useState(30);
  const [loading, setLoading] = useState(false);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  function setDigit(i: number, v: string) {
    const cleaned = v.replace(/\D/g, "").slice(0, 1);
    const next = [...digits];
    next[i] = cleaned;
    setDigits(next);
    if (cleaned && i < 5) inputs.current[i + 1]?.focus();
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = pasted.split("").concat(Array(6 - pasted.length).fill(""));
    setDigits(next.slice(0, 6));
    inputs.current[Math.min(pasted.length, 5)]?.focus();
  }

  function keyDown(e: React.KeyboardEvent<HTMLInputElement>, i: number) {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      inputs.current[i - 1]?.focus();
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const code = digits.join("");
    if (code.length !== 6) {
      setError("Enter all 6 digits.");
      return;
    }
    setError(null);
    setLoading(true);
    // M0: any 6 digits works
    setTimeout(() => router.push("/onboarding/persona"), 400);
  }

  return (
    <div className="animate-fade-up">
      <BackLink href="/signup" />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">Verify your email</h1>
      <p className="mt-1.5 text-ink-soft">
        We sent a 6-digit code to <span className="font-semibold text-ink">{email}</span>.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-5">
        <div className="flex items-center justify-between gap-2">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { inputs.current[i] = el; }}
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => keyDown(e, i)}
              onPaste={i === 0 ? handlePaste : undefined}
              className="w-11 h-12 text-center text-xl font-bold rounded-btn border border-ink-line bg-white text-ink outline-none focus:border-brand-500 focus:shadow-ring transition"
            />
          ))}
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Verifying…" : "Verify & continue"}
        </Button>

        <div className="text-sm text-center text-ink-soft">
          Didn&apos;t get it?{" "}
          {resendIn > 0 ? (
            <span className="text-ink-mute">Resend in {resendIn}s</span>
          ) : (
            <button
              type="button"
              onClick={() => setResendIn(30)}
              className="qi-link"
            >
              Resend code
            </button>
          )}
        </div>

        <p className="text-center text-xs text-ink-mute">
          Wrong address? <Link href="/signup" className="qi-link">Sign up again</Link>
        </p>
      </form>
    </div>
  );
}
