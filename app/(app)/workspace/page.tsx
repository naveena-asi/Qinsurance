"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Crown, Mail, Plus, Settings, Shield, Sparkles, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { IconTile } from "@/components/ui/IconTile";
import { useSession } from "@/lib/session";
import { useWorkspace, type Role } from "@/lib/workspace";
import { AnnotationsList } from "@/components/workspace/AnnotationsList";

export default function Page() {
  const user = useSession((s) => s.user);
  const workspaces = useWorkspace((s) => s.workspaces);
  const currentId = useWorkspace((s) => s.currentWorkspaceId);
  const renameWs = useWorkspace((s) => s.renameWorkspace);
  const inviteMember = useWorkspace((s) => s.inviteMember);
  const removeMember = useWorkspace((s) => s.removeMember);
  const updateMemberRole = useWorkspace((s) => s.updateMemberRole);
  const annotations = useWorkspace((s) => s.annotations);

  const current = workspaces.find((w) => w.id === currentId);

  const [name, setName] = useState(current?.name ?? "");
  const [invite, setInvite] = useState("");

  const myAnnotations = useMemo(
    () => annotations.filter((a) => a.workspaceId === currentId),
    [annotations, currentId],
  );

  if (!current) {
    return (
      <div className="px-6 py-8 max-w-3xl mx-auto">
        <Card className="p-8 text-center">
          <div className="text-ink font-semibold">No workspace yet</div>
          <div className="text-sm text-ink-soft mt-1">Pick a workspace from the top nav switcher or create one.</div>
        </Card>
      </div>
    );
  }

  function saveName() {
    if (!name.trim() || !current) return;
    renameWs(current.id, name.trim());
  }

  function addInvite(e: React.FormEvent) {
    e.preventDefault();
    const email = invite.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    inviteMember(current!.id, email);
    setInvite("");
  }

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="qi-chip mb-3">M5 · Workspace</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
            {current.name}
          </h1>
          <p className="text-ink-soft mt-1.5">
            {current.members.length} member{current.members.length === 1 ? "" : "s"} · {planLabel(current.plan)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/pricing"><Button variant="secondary"><Sparkles className="w-4 h-4" />Upgrade plan</Button></Link>
        </div>
      </div>

      {/* Workspace name + plan */}
      <Card className="p-5 md:p-6">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute mb-3 inline-flex items-center gap-1.5">
          <Settings className="w-3.5 h-3.5" /> Workspace settings
        </div>
        <div className="grid md:grid-cols-[1fr_auto] gap-3 items-end">
          <div>
            <label className="qi-label">Name</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <Button onClick={saveName} disabled={name.trim() === current.name || !name.trim()}>Save name</Button>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
          <span className="text-ink-mute">Current plan:</span>
          <span className="qi-chip">{planLabel(current.plan)}</span>
          <Link href="/pricing" className="qi-link text-sm">Compare plans →</Link>
        </div>
      </Card>

      {/* Members */}
      <Card className="p-5 md:p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" /> Members
          </div>
          <span className="text-[11px] text-ink-mute">{current.members.length} total</span>
        </div>

        <form onSubmit={addInvite} className="flex items-center gap-2 mb-4">
          <Input
            type="email"
            placeholder="teammate@example.com"
            icon={<Mail className="w-4 h-4" />}
            value={invite}
            onChange={(e) => setInvite(e.target.value)}
          />
          <Button type="submit" variant="secondary"><Plus className="w-4 h-4" />Invite</Button>
        </form>

        <div className="rounded-card border border-brand-100 divide-y divide-brand-100 overflow-hidden">
          {current.members.map((m) => (
            <div key={m.id} className="flex items-center gap-3 px-4 py-3">
              <span
                className="w-9 h-9 rounded-full text-white font-semibold flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
              >
                {(m.name?.[0] ?? m.email[0]).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-ink">{m.name ?? m.email.split("@")[0]}</div>
                <div className="text-xs text-ink-mute truncate">{m.email}</div>
              </div>
              {m.pending && (
                <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">Pending</span>
              )}
              <select
                value={m.role}
                onChange={(e) => updateMemberRole(current.id, m.id, e.target.value as Role)}
                disabled={m.role === "OWNER"}
                className="text-[11px] font-semibold bg-white border border-ink-line rounded-full px-2.5 py-1 text-ink-soft hover:border-brand-300 disabled:opacity-70"
              >
                <option value="OWNER">Owner</option>
                <option value="EDITOR">Editor</option>
                <option value="VIEWER">Viewer</option>
              </select>
              {m.role !== "OWNER" && (
                <button
                  onClick={() => removeMember(current.id, m.id)}
                  className="text-ink-mute hover:text-red-600 transition"
                  aria-label={`Remove ${m.email}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              {m.role === "OWNER" && <Crown className="w-4 h-4 text-amber-500" />}
            </div>
          ))}
        </div>
      </Card>

      {/* Annotations */}
      <section>
        <div className="flex items-end justify-between mb-3">
          <div>
            <div className="text-lg font-bold text-ink">Annotations</div>
            <div className="text-sm text-ink-soft">
              Pin notes on any component or lifecycle stage. Comments are per-workspace.
            </div>
          </div>
          <div className="text-[11px] text-ink-mute">{myAnnotations.length} total</div>
        </div>

        {myAnnotations.length === 0 ? (
          <Card className="p-8 text-center">
            <div className="text-ink font-semibold">No annotations yet</div>
            <div className="text-sm text-ink-soft mt-1 max-w-md mx-auto">
              Open any value-chain component or lifecycle stage and hit the <b>Annotate</b> button at the top of the drawer.
            </div>
            <div className="mt-4 flex items-center justify-center gap-2">
              <Link href="/chain"><Button variant="secondary">Open Value Chain <ArrowRight className="w-4 h-4" /></Button></Link>
              <Link href="/flow"><Button variant="secondary">Open Lifecycle <ArrowRight className="w-4 h-4" /></Button></Link>
            </div>
          </Card>
        ) : (
          <AnnotationsList workspaceId={current.id} viewerEmail={user?.email ?? ""} />
        )}
      </section>
    </div>
  );
}

function planLabel(p: "FREE" | "TEAM" | "ENTERPRISE") {
  return p === "FREE" ? "Free plan" : p === "TEAM" ? "Team plan" : "Enterprise plan";
}
