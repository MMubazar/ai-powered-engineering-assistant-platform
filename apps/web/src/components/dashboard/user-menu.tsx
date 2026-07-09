"use client";

import { useRouter } from "next/navigation";
import { LogOut, User, Settings, ChevronsUpDown } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/store/auth-store";

export function UserMenu() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const clear = useAuthStore((s) => s.clear);

  const email = user?.email ?? "guest@devpilot.ai";
  const isDemo = email.startsWith("demo-");
  const display = isDemo ? "Demo User" : email.split("@")[0];
  const initials = (isDemo ? "DU" : email.slice(0, 2)).toUpperCase();

  function logout() {
    clear();
    router.push("/login");
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 rounded-lg border border-white/10 py-1 pl-1 pr-2 transition-colors hover:bg-white/5">
          <div className="grid h-7 w-7 place-items-center rounded-md bg-brand-gradient text-xs font-bold text-white">
            {initials}
          </div>
          <div className="hidden text-left sm:block">
            <p className="max-w-[120px] truncate text-xs font-medium leading-tight">{display}</p>
            <p className="text-[10px] leading-tight text-muted-foreground">{isDemo ? "Demo" : "Pro"}</p>
          </div>
          <ChevronsUpDown className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          <p className="text-sm font-medium">{display}</p>
          <p className="truncate text-xs text-muted-foreground">{email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/dashboard/settings"><User className="h-4 w-4" /> Account</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/dashboard/settings"><Settings className="h-4 w-4" /> Settings</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logout} className="text-red-400 focus:bg-red-500/10">
          <LogOut className="h-4 w-4" /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
