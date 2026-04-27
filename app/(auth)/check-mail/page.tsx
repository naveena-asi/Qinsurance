"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { BackLink } from "@/components/ui/BackLink";

export default function CheckMailPage() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const params = useSearchParams();
  const email = params.get("email") ?? "your inbox";
  return (
    <div className="animate-fade-up">
      <BackLink href="/forgot" />
      <div className="mt-6 flex flex-col items-center text-center gap-4">
        <IconTile icon={<Mail />} band="presale" size="lg" />
        <h1 className="text-3xl font-bold tracking-tight text-ink">Check your email</h1>
        <p className="text-ink-soft max-w-sm">
          We sent a password-reset link to <span className="font-semibold text-ink">{email}</span>.
          It expires in 30 minutes.
        </p>
        <div className="w-full space-y-3 pt-2">
          <Link href="/login">
            <Button className="w-full">Back to sign in</Button>
          </Link>
          <Link href="/forgot" className="qi-link block text-sm">Send to a different address</Link>
        </div>
      </div>
    </div>
  );
}
