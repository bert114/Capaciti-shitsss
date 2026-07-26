import { create } from "zustand";

export const useDashboardStore = create((set, get) => ({
  data: [],
  modal: "",

  setDashboard: (data) => {
    set({ data });

    console.log(data);
  },

  modal: {
    setModal: (modal) => {
      set({ modal });
    },

    getModal: () => get.modal,
  },

  refreshData: (key, value) => {
    set((state) => ({
      data: {
        ...state.data, // 1. Keep burnoutRisk, dailyIntelligence, user, etc.
        [key]: value, // 2. Overwrite the specific key (e.g., 'dailyOverview')
      },
    }));
  },
}));
