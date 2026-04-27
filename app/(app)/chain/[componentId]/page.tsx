"use client";

import { Suspense, useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { componentById } from "@/lib/content/components";
import { ComponentDetail } from "@/components/chain/ComponentDetail";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const params = useParams<{ componentId: string }>();
  const component = componentById(params.componentId);
  const [overlay, setOverlay] = useState(false);

  if (!component) return notFound();

  return (
    <div className="px-6 py-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <Link href="/chain" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
          <ArrowLeft className="w-4 h-4" /> All components
        </Link>
        <Button
          variant={overlay ? "primary" : "secondary"}
          onClick={() => setOverlay((o) => !o)}
        >
          <Sparkles className="w-4 h-4" />
          Insurtech overlay {overlay ? "ON" : "OFF"}
        </Button>
      </div>

      <div className="qi-card">
        <ComponentDetail component={component} overlayOn={overlay} />
      </div>
    </div>
  );
}
