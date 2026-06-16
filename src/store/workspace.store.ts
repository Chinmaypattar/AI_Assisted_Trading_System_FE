import { create } from "zustand";

type WorkspaceState = {
  symbol: string;
  timeframe: string;

  setSymbol: (symbol: string) => void;
  setTimeframe: (timeframe: string) => void;
};

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  symbol: "EUR/USD",
  timeframe: "15min",

  setSymbol: (symbol) => set({ symbol }),
  setTimeframe: (timeframe) => set({ timeframe }),
}));