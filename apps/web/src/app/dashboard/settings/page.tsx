"use client";

import { useState } from "react";
import { Settings, Cpu, Bell, Github, CreditCard, Check } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useAppStore, type ModelId } from "@/store/app-store";

const MODELS: { id: ModelId; name: string; desc: string; badge: string }[] = [
  { id: "gemini", name: "Gemini 2.0", desc: "Fast, great for large repos", badge: "Default" },
  { id: "openai", name: "GPT-4o", desc: "Balanced reasoning", badge: "Pro" },
  { id: "claude", name: "Claude Opus", desc: "Deepest code understanding", badge: "Pro" },
];

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={cn("relative h-6 w-11 rounded-full transition-colors", on ? "bg-brand-600" : "bg-white/10")}>
      <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all", on ? "left-[22px]" : "left-0.5")} />
    </button>
  );
}

export default function SettingsPage() {
  const model = useAppStore((s) => s.model);
  const setModel = useAppStore((s) => s.setModel);
  const [toggles, setToggles] = useState({ email: true, weekly: true, security: false });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader icon={<Settings className="h-5 w-5 text-white" />} title="Settings" description="Manage your AI providers, integrations & preferences." />

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Cpu className="h-4 w-4 text-brand-400" /> AI Model</CardTitle></CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          {MODELS.map((m) => (
            <button
              key={m.id}
              onClick={() => setModel(m.id)}
              className={cn("rounded-xl border p-4 text-left transition-all", model === m.id ? "border-brand-500/50 bg-brand-500/[0.06]" : "border-white/10 hover:border-white/20")}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">{m.name}</span>
                {model === m.id && <Check className="h-4 w-4 text-brand-400" />}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{m.desc}</p>
              <Badge variant="secondary" className="mt-3">{m.badge}</Badge>
            </button>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Github className="h-4 w-4 text-brand-400" /> Integrations</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {[
            { name: "GitHub", desc: "acme-org · 12 repos", connected: true },
            { name: "GitLab", desc: "Connect to scan GitLab repos", connected: false },
          ].map((int) => (
            <div key={int.name} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div>
                <p className="text-sm font-medium">{int.name}</p>
                <p className="text-xs text-muted-foreground">{int.desc}</p>
              </div>
              <Button variant={int.connected ? "outline" : "secondary"} size="sm">{int.connected ? "Disconnect" : "Connect"}</Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Bell className="h-4 w-4 text-brand-400" /> Notifications</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {[
            { key: "email" as const, label: "Email on analysis complete" },
            { key: "weekly" as const, label: "Weekly quality digest" },
            { key: "security" as const, label: "Critical security alerts only" },
          ].map((t) => (
            <div key={t.key} className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{t.label}</span>
              <Toggle on={toggles[t.key]} onClick={() => setToggles((s) => ({ ...s, [t.key]: !s[t.key] }))} />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><CreditCard className="h-4 w-4 text-brand-400" /> Billing</CardTitle></CardHeader>
        <CardContent className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Pro plan · $24/mo</p>
            <p className="text-xs text-muted-foreground">Renews on the 1st · unlimited analyses</p>
          </div>
          <Button variant="secondary" size="sm">Manage</Button>
        </CardContent>
      </Card>
    </div>
  );
}
