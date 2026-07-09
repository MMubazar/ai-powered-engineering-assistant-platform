"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

/** Polls the NestJS API health endpoint; drives the live status dot in the topbar. */
export function useApiHealth() {
  return useQuery({
    queryKey: ["api-health"],
    queryFn: api.health,
    refetchInterval: 30_000,
    retry: 0,
  });
}
