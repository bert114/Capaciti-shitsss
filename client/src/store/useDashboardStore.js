import { create } from "zustand";
import axios from "axios";
import { useUi } from "./uiStore.js";

const useDashboardStore = create((set, get) => ({
  // Data State
  energy: {},
  energyFlux: {},
  energyLogs: {},
  socialInteractions: [],
  fetchStatus: null,
  errorReason: null,
  battery: 100,
  weeklyMood: [],

  // Actions
  fetchDashboardData: async (getToken) => {
    set({ fetchStatus: "loading", errorReason: null });

    try {
      const token = await getToken();

      // Hits your endpoint with the Clerk Auth header
      const response = await axios.get(
        `http://localhost:3000/api/v1/analytics/dashboard`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      // Destructures the separate arrays from your backend JSON response
      const { energyLog, socialInteractions } = response.data;

      console.log(response.data);

      set({
        energyLogs: energyLog || [],
        battery: energyLog.current_battery || 0,
        socialInteractions: socialInteractions || [],
        fetchStatus: "success",
      });

      useUi.getState().showToast("dashboard loaded");
    } catch (error) {
      console.error("Dashboard data fetch failed:", error);

      const errorMessage =
        error.response?.data?.error || "Failed to load dashboard data.";

      useUi.getState().showToast("dashboard loaded", "failed");

      set({
        fetchStatus: "failed",
        errorReason: errorMessage,
      });
    }
  },

  setEnergy: (energy) => {
    set({ energy: { ...energy } });

    console.log(get().energy);
  },

  setFlux: (obj) => set({ energyFlux: obj }),

  setMood: (mood) => {
    set({ weeklyMood: mood });
  },

  setBattery: (battery) => set({ battery }),

  // Clear data state on logout
  resetDashboard: () =>
    set({
      energyLogs: [],
      socialInteractions: [],
      fetchStatus: "idle",
      errorReason: null,
    }),
}));

export default useDashboardStore;
