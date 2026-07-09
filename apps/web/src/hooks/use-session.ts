"use client";

import { useEffect, useRef } from "react";
import { api, setApiToken } from "@/lib/api";
import { useAuthStore } from "@/store/auth-store";

/**
 * Ensures an authenticated session exists. If the API is reachable but the user
 * isn't signed in, it provisions an instant "demo" account so the product is
 * fully usable with zero friction. Mounted once via <SessionGate> in the
 * dashboard layout; pages read `status`/`user` from the auth store.
 */
export function useSession() {
  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    (async () => {
      const store = useAuthStore.getState();
      try {
        await api.health();
      } catch {
        store.setStatus("offline");
        return;
      }

      const existing = useAuthStore.getState().token;
      if (existing) {
        setApiToken(existing);
        try {
          await api.me();
          useAuthStore.getState().setStatus("ready");
          return;
        } catch {
          /* stale token — provision a fresh demo session */
        }
      }

      try {
        const res = await api.register({
          email: `demo-${Date.now()}-${Math.floor(Math.random() * 1e4)}@devpilot.ai`,
          password: "demo-password-123",
          name: "Demo User",
        });
        useAuthStore.getState().setSession(res.accessToken, res.user);
      } catch {
        useAuthStore.getState().setStatus("offline");
      }
    })();
  }, []);

  return { status, isReady: status === "ready", isOffline: status === "offline", user };
}
