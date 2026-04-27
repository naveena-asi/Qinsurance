"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Mail, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { OnboardingSteps } from "@/components/onboarding/OnboardingSteps";
import { useSession } from "@/lib/session";

export default function InvitePage() {
  const router = useRouter();
  const patch = useSession((s) => s.patchOnboarding);
  const complete = useSession((s) => s.completeOnboarding);
  const saved = useSession((s) => s.onboarding.invitedEmails) ?? [];

  const [emails, setEmails] = useState<string[]>(saved);
  const [draft, setDraft] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function addEmail() {
    const v = draft.trim();
    if (!v) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return;
    if (emails.includes(v)) return;
    setEmails((e) => [...e, v]);
    setDraft("");
  }

  function remove(e: string) {
    setEmails((list) => list.filter((x) => x !== e));
  }

  function finish(skip: boolean) {
    setSubmitting(true);
    patch({ invitedEmails: skip ? [] : emails });
    complete();
    setTimeout(() => router.push("/dashboard"), 250);
  }

  return (
    <div className="animate-fade-up space-y-10">
      <OnboardingSteps currentId="invite" />

      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Invite your team</h1>
        <p className="mt-2 text-ink-soft">
          Workspace-ready. Invite teammates to share annotations, comments, and private forks.
        </p>
      </div>

      <Card className="p-6 md:p-8 space-y-5">
        <div>
          <label className="qi-label">Add teammates by email</label>
          <div className="flex gap-2">
            <Input
              type="email"
              icon={<Mail className="w-4 h-4" />}
              placeholder="teammate@example.com"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") { e.preventDefault(); addEmail(); }
              }}
            />
            <Button type="button" variant="secondary" onClick={addEmail}>
              <Plus className="w-4 h-4" /> Add
            </Button>
          </div>
          <p className="text-xs text-ink-mute mt-1.5">Press Enter to add.</p>
        </div>

        {emails.length > 0 && (
          <div>
            <div className="text-xs font-semibold text-ink-soft mb-2">Pending invites</div>
            <div className="flex flex-wrap gap-2">
              {emails.map((e) => (
                <span key={e} className="qi-chip gap-1.5 !h-8 !px-3">
                  {e}
                  <button
                    type="button"
                    onClick={() => remove(e)}
                    aria-label={`Remove ${e}`}
                    className="hover:text-brand-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="text-xs text-ink-mute">
          We&apos;ll email invites after you finish. You can always invite more from workspace settings.
        </div>
      </Card>

      <div className="flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={() => router.back()}>Back</Button>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => finish(true)} disabled={submitting}>
            Skip for now
          </Button>
          <Button onClick={() => finish(false)} disabled={submitting}>
            Finish <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
