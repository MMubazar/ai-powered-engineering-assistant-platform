import { create } from "zustand";
import { persist } from "zustand/middleware";
import { setApiToken } from "@/lib/api";

export interface SessionUser {
  id: string;
  email: string;
}

export type SessionStatus = "connecting" | "ready" | "offline";

interface AuthState {
  token: string | null;
  user: SessionUser | null;
  status: SessionStatus;
  setStatus: (status: SessionStatus) => void;
  setSession: (token: string, user: SessionUser) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      status: "connecting",
      setStatus: (status) => set({ status }),
      setSession: (token, user) => {
        setApiToken(token);
        set({ token, user, status: "ready" });
      },
      clear: () => {
        setApiToken(null);
        set({ token: null, user: null, status: "connecting" });
      },
    }),
    {
      name: "devpilot-auth",
      // Only the credentials are persisted — status is recomputed each load.
      partialize: (s) => ({ token: s.token, user: s.user }),
      onRehydrateStorage: () => (state) => {
        if (state?.token) setApiToken(state.token);
      },
    },
  ),
);
