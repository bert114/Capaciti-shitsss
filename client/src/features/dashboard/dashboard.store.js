import { create } from "zustand";

export const useDashboardStore = create((set, get) => ({
  data: [],

  setDashboard: (data) => {
    set({ data });
  },
}));
