"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CessionSimulator } from "@/components/reinsurance/CessionSimulator";

export default function Page() {
  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/reinsurance" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
          <ArrowLeft className="w-4 h-4" /> Reinsurance overview
        </Link>
        <div className="text-xs text-ink-mute">Shareable simulator URL</div>
      </div>

      <div>
        <div className="qi-chip mb-3">M3 · Cession simulator</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
          Cession simulator
        </h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          A scratchpad for board-deck intuition. Move the ceded slider, switch presets, edit the
          inputs — see the book respond in real time.
        </p>
      </div>

      <CessionSimulator />
    </div>
  );
}
