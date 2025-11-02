import { create } from "zustand";

type Level = { type: "continent" | "country" | "city"; value: string | null };

interface FiltersState {
  continent: string | null;
  country: string | null;
  city: string | null;
  yearFrom: number;
  yearTo: number;
  metric: "gdp" | "population" | "qol";
  set: (patch: Partial<FiltersState>) => void;
  resetDrilldown: () => void;
}

export const useFilters = create<FiltersState>((set) => ({
  continent: null,
  country: null,
  city: null,
  yearFrom: 2008,
  yearTo: 2025,
  metric: "gdp",
  set: (patch) => set((s) => ({ ...s, ...patch })),
  resetDrilldown: () =>
    set((s) => ({ ...s, continent: null, country: null, city: null })),
}));
