"use client";

import { useRouter } from "next/navigation";
import { Sparkles, RotateCcw } from "lucide-react";
import { useSession } from "@/lib/session";

export function DemoBanner() {
  const router = useRouter();
  const user = useSession((s) => s.user);
  const signOut = useSession((s) => s.signOut);

  if (user?.email !== "demo@qinsurance.co") return null;

  function reset() {
    signOut();
    router.push("/login");
  }

  return (
    <div className="rounded-card border border-brand-200 bg-gradient-to-r from-brand-50 via-white to-pink-50/60 p-3 pl-4 flex items-center gap-3">
      <span
        className="w-8 h-8 rounded-tile flex items-center justify-center text-white shrink-0"
        style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
      >
        <Sparkles className="w-4 h-4" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold text-ink">You&apos;re in the demo workspace</div>
        <div className="text-xs text-ink-soft">
          Pinnacle P&amp;C · Carrier Strategy view · Policy PC-2026-0482 pre-loaded across the chain.
        </div>
      </div>
      <button
        onClick={reset}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:text-brand-900 transition h-8 px-3 rounded-full bg-white border border-brand-200 hover:border-brand-400"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Reset
      </button>
    </div>
  );
}
