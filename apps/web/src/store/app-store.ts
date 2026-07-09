import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ModelId = "gemini" | "openai" | "claude";

interface AppState {
  /** Globally-selected AI model (shared across Settings ↔ Topbar ↔ tools). */
  model: ModelId;
  setModel: (m: ModelId) => void;

  /** Mobile sidebar drawer. */
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;

  /** ⌘K command palette. */
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
}

export const MODEL_LABELS: Record<ModelId, string> = {
  gemini: "Gemini 2.0",
  openai: "GPT-4o",
  claude: "Claude Opus",
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      model: "gemini",
      setModel: (model) => set({ model }),
      sidebarOpen: false,
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      commandOpen: false,
      setCommandOpen: (commandOpen) => set({ commandOpen }),
    }),
    { name: "devpilot-ui", partialize: (s) => ({ model: s.model }) },
  ),
);
