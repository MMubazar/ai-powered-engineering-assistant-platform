"use client";

import { Search, Bell, Command, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApiHealth } from "@/hooks/use-api-health";
import { useAppStore, MODEL_LABELS } from "@/store/app-store";
import { UserMenu } from "@/components/dashboard/user-menu";
import { cn } from "@/lib/utils";

export function Topbar() {
  const health = useApiHealth();
  const model = useAppStore((s) => s.model);
  const setCommandOpen = useAppStore((s) => s.setCommandOpen);
  const online = health.isSuccess;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/10 bg-background/70 px-5 backdrop-blur-xl lg:px-8">
      {/* Search → opens ⌘K command palette */}
      <button
        onClick={() => setCommandOpen(true)}
        className="flex w-full max-w-sm items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-white/20 hover:text-foreground"
      >
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left text-muted-foreground/60">Search projects, tools…</span>
        <kbd className="hidden items-center gap-0.5 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] sm:flex">
          <Command className="h-2.5 w-2.5" />K
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-2">
        {/* Selected model (Zustand) */}
        <span className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-muted-foreground md:inline-flex">
          <Cpu className="h-3.5 w-3.5 text-brand-400" /> {MODEL_LABELS[model]}
        </span>
        {/* Live API status (React Query) */}
        <span
          className="hidden items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-muted-foreground sm:inline-flex"
          title={online ? "API connected" : "API offline — start apps/api"}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", online ? "animate-pulse bg-emerald-400" : "bg-amber-400")} />
          API
        </span>
        <Button variant="secondary" size="sm" className="hidden sm:inline-flex">
          New Analysis
        </Button>
        <button className="relative grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-muted-foreground transition hover:text-foreground">
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-brand-400" />
        </button>
        <UserMenu />
      </div>
    </header>
  );
}
