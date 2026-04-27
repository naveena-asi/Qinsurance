"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound, Webhook, Plus, Copy, AlertTriangle, Activity } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { API_KEYS, WEBHOOKS } from "@/lib/content/round6-data";
import { cn } from "@/lib/cn";

export default function Page() {
  const [showCreate, setShowCreate] = useState(false);
  const [created, setCreated] = useState<string | null>(null);

  function fakeCreate() {
    const k = `qi_live_NEW_${Math.random().toString(36).slice(2, 8)}`;
    setCreated(k);
    setShowCreate(false);
  }

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto space-y-6">
      <Link href="/settings" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Settings
      </Link>

      <div>
        <div className="qi-chip mb-3">Settings · API &amp; webhooks</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">API keys &amp; webhooks</h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          Issue keys to integrations, scope them to specific resources, and route real-time events to your endpoints.
        </p>
      </div>

      {created && (
        <Card className="p-4 border-emerald-200 bg-emerald-50/40">
          <div className="text-sm font-bold text-emerald-900 inline-flex items-center gap-2">
            <KeyRound className="w-4 h-4" /> New key created
          </div>
          <div className="mt-2 text-[11px] text-emerald-900">
            Copy this now — we won't show it again.
          </div>
          <div className="mt-3 flex items-center gap-2">
            <code className="flex-1 font-mono text-[12px] bg-white border border-emerald-200 rounded-lg px-3 py-2">{created}</code>
            <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]" onClick={() => navigator.clipboard?.writeText(created)}>
              <Copy className="w-3.5 h-3.5" /> Copy
            </Button>
          </div>
        </Card>
      )}

      {/* API keys */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
            <KeyRound className="w-3.5 h-3.5" /> API keys
          </div>
          <Button variant={showCreate ? "secondary" : "primary"} onClick={() => setShowCreate((s) => !s)}>
            <Plus className="w-4 h-4" /> {showCreate ? "Cancel" : "New API key"}
          </Button>
        </div>

        {showCreate && (
          <Card className="p-4 mb-3 border-brand-200">
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block">
                <div className="qi-label">Name</div>
                <Input placeholder="e.g. Snapsheet integration" />
              </label>
              <label className="block">
                <div className="qi-label">Scope</div>
                <select className="qi-input">
                  <option>read:policies</option>
                  <option>read:claims</option>
                  <option>read:bordereaux</option>
                  <option>write:claims</option>
                  <option>write:quotes</option>
                </select>
              </label>
            </div>
            <div className="mt-3 flex items-center justify-end gap-2">
              <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
              <Button onClick={fakeCreate}>Generate</Button>
            </div>
          </Card>
        )}

        <div className="space-y-2">
          {API_KEYS.map((k) => (
            <div key={k.id} className={cn("qi-card p-4 flex items-center gap-3", !k.active && "opacity-70")}>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="text-sm font-bold text-ink">{k.name}</div>
                  <span className={cn(
                    "inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold",
                    k.active ? "bg-emerald-100 text-emerald-700" : "bg-ink-line/40 text-ink-soft",
                  )}>
                    {k.active ? "Active" : "Revoked"}
                  </span>
                </div>
                <div className="mt-1 font-mono text-[11px] text-ink-soft">{k.prefix}<span className="text-ink-mute">····················</span></div>
                <div className="mt-1 flex items-center gap-1 flex-wrap">
                  {k.scope.map((s) => <span key={s} className="qi-chip !h-5 !px-2 !text-[10px]">{s}</span>)}
                </div>
                <div className="mt-1 text-[10px] text-ink-mute">
                  Created {new Date(k.createdAt).toLocaleDateString()} · last used {new Date(k.lastUsedAt).toLocaleString()}
                </div>
              </div>
              <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]" disabled={!k.active}>{k.active ? "Revoke" : "Revoked"}</Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Webhooks */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
            <Webhook className="w-3.5 h-3.5" /> Webhooks
          </div>
          <Button variant="secondary"><Plus className="w-4 h-4" /> New webhook</Button>
        </div>

        <div className="space-y-2">
          {WEBHOOKS.map((w) => (
            <div key={w.id} className={cn("qi-card p-4 flex items-start gap-3 flex-wrap", !w.active && "opacity-70")}>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <code className="font-mono text-[12px] text-ink truncate">{w.url}</code>
                  <span className={cn(
                    "inline-flex items-center h-5 px-2 rounded-full text-[10px] font-bold",
                    w.active ? "bg-emerald-100 text-emerald-700" : "bg-ink-line/40 text-ink-soft",
                  )}>
                    {w.active ? "Active" : "Disabled"}
                  </span>
                  {w.failureRate > 5 && (
                    <span className="inline-flex items-center gap-1 h-5 px-2 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                      <AlertTriangle className="w-3 h-3" /> {w.failureRate}% failure
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-1 flex-wrap">
                  {w.events.map((e) => <span key={e} className="qi-chip !h-5 !px-2 !text-[10px]">{e}</span>)}
                </div>
                <div className="mt-1 text-[10px] text-ink-mute inline-flex items-center gap-1">
                  <Activity className="w-3 h-3" /> Last delivery {new Date(w.lastDelivery).toLocaleString()} · failure rate (30d) {w.failureRate}%
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]">Test</Button>
                <Button variant="secondary" size="md" className="!h-8 !px-2.5 !text-[11px]">{w.active ? "Disable" : "Enable"}</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
