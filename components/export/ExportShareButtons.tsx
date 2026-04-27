"use client";

import { useState } from "react";
import { Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ExportDialog } from "./ExportDialog";
import { ShareDialog } from "./ShareDialog";
import { useSession } from "@/lib/session";

type Props = {
  /** DOM id of the element to capture for "Current view PNG" */
  targetId: string;
  viewLabel: string;
  appPath: string;
  embedPath: string;
  title: string;
  description: string;
};

export function ExportShareButtons({
  targetId, viewLabel, appPath, embedPath, title, description,
}: Props) {
  const [exportOpen, setExportOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const onboarding = useSession((s) => s.onboarding);

  return (
    <>
      <div className="flex items-center gap-2">
        <Button variant="secondary" onClick={() => setShareOpen(true)}>
          <Share2 className="w-4 h-4" /> Share
        </Button>
        <Button variant="secondary" onClick={() => setExportOpen(true)}>
          <Download className="w-4 h-4" /> Export
        </Button>
      </div>

      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        targetId={targetId}
        viewLabel={viewLabel}
        personaId={onboarding.persona}
        companyName={onboarding.companyName}
      />
      <ShareDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        appPath={appPath}
        embedPath={embedPath}
        title={title}
        description={description}
      />
    </>
  );
}
