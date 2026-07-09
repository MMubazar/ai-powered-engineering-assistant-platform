"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Logo } from "@/components/logo";
import { Badge } from "@/components/ui/badge";
import { DASHBOARD_NAV } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/10 bg-card/40 backdrop-blur-xl lg:flex">
      <div className="flex h-16 items-center border-b border-white/10 px-6">
        <Link href="/">
          <Logo />
        </Link>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
        {DASHBOARD_NAV.map((group) => (
          <div key={group.group}>
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
              {group.group}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                      active ? "text-white" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="sidebar-active"
                        className="absolute inset-0 -z-10 rounded-lg border border-white/10 bg-white/[0.06]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <item.icon className={cn("h-4.5 w-4.5 transition-colors", active && "text-brand-400")} />
                    <span className="font-medium">{item.label}</span>
                    {item.badge && (
                      <Badge className="ml-auto px-1.5 py-0 text-[10px]">{item.badge}</Badge>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Upgrade card */}
      <div className="p-4">
        <div className="border-gradient relative overflow-hidden rounded-xl p-4">
          <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-brand-500/30 blur-2xl" />
          <Sparkles className="h-5 w-5 text-brand-400" />
          <p className="mt-2 text-sm font-semibold">Upgrade to Pro</p>
          <p className="mt-1 text-xs text-muted-foreground">Unlimited analyses & all 6 AI tools.</p>
          <Link
            href="/#pricing"
            className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-brand-gradient py-2 text-xs font-semibold text-white shadow-glow transition hover:brightness-110"
          >
            Upgrade now
          </Link>
        </div>
      </div>
    </aside>
  );
}
