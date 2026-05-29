import { create } from "zustand";
import type { CommandFilters, CommandRisk, OperatingSystem } from "@/lib/commands";
import { defaultFilters, parseRiskParam, parseSystemParam } from "@/lib/commands";

interface CommandStore {
  filters: CommandFilters;
  setQuery: (query: string) => void;
  setSystem: (system: OperatingSystem | "all") => void;
  setCategory: (category: string) => void;
  setRisk: (risk: CommandRisk | "all") => void;
  resetFilters: () => void;
  hydrateFromSearchParams: (params: URLSearchParams) => void;
}

export const useCommandStore = create<CommandStore>((set) => ({
  filters: defaultFilters,
  setQuery: (query) => set((state) => ({ filters: { ...state.filters, query } })),
  setSystem: (system) => set((state) => ({ filters: { ...state.filters, system } })),
  setCategory: (category) => set((state) => ({ filters: { ...state.filters, category } })),
  setRisk: (risk) => set((state) => ({ filters: { ...state.filters, risk } })),
  resetFilters: () => set({ filters: defaultFilters }),
  hydrateFromSearchParams: (params) =>
    set(() => ({
      filters: {
        query: params.get("q") ?? "",
        system: parseSystemParam(params.get("system")),
        category: params.get("category") ?? "全部",
        risk: parseRiskParam(params.get("risk")),
      },
    })),
}));
