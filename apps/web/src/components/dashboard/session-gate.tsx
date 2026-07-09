"use client";

import { useSession } from "@/hooks/use-session";

/** Bootstraps the session once for the whole dashboard. Renders nothing. */
export function SessionGate() {
  useSession();
  return null;
}
