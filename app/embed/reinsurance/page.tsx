"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CessionSimulator } from "@/components/reinsurance/CessionSimulator";
import { EmbedShell } from "@/components/embed/EmbedShell";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}

function Inner() {
  const params = useSearchParams();
  const tab = params.get("tab") ?? "simulator";

  return (
    <EmbedShell title="Cession simulator" deepLink={`/reinsurance?tab=${tab}`}>
      <div className="p-4 md:p-5 max-w-5xl mx-auto">
        <CessionSimulator />
      </div>
    </EmbedShell>
  );
}
