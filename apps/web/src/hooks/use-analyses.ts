"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { api, type CreateAnalysisInput } from "@/lib/api";

export function useCreateAnalysis() {
  return useMutation({
    mutationFn: (input: CreateAnalysisInput) => api.createAnalysis(input),
  });
}

/** Polls a single analysis until it reaches a terminal state. */
export function useAnalysis(id?: string) {
  return useQuery({
    queryKey: ["analysis", id],
    queryFn: () => api.getAnalysis(id as string),
    enabled: Boolean(id),
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status === "completed" || status === "failed" ? false : 800;
    },
  });
}
