import { create } from "zustand";
import axios from "axios";
import { useUi } from "./uiStore";
import useDashboardStore from "./useDashboardStore";

const BASE_API_URL = "http://localhost:3000/api/v1";

/**
 * Helper to generate standardized authorization header configuration objects.
 */
const getAuthConfig = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const useLogStore = create((set, get) => ({
  // --- STATE ---
  energyLog: null,
  interactions: [],
  isLoading: false,
  error: null,

  // --- ACTIONS ---

  /**
   * Loads both baseline energy logs and interactions for the active day.
   */
  fetchDailyLogs: async (getToken) => {
    set({ isLoading: true, error: null });
    try {
      const token = await getToken();

      const response = await axios.get(
        `${BASE_API_URL}/analytics/dashboard`,
        getAuthConfig(token),
      );

      set({
        energyLog: response.data.energyLog,
        interactions: response.data.interactions || [],
        isLoading: false,
      });
    } catch (err) {
      console.error("Error loading daily logs:", err);
      set({ error: "Failed to load log history data.", isLoading: false });
    }
  },

  /**
   * Saves or updates the primary daily baseline energy levels.
   */
  saveBaseline: async (getToken, baselineData) => {
    set({ isLoading: true });
    try {
      const token = await getToken();
      const response = await axios.post(
        `${BASE_API_URL}/logs/energy`,
        baselineData,
        getAuthConfig(token),
      );

      useDashboardStore.getState().setBattery(baselineData.current_battery);
      set({ energyLog: response.data });
      return { success: true };
    } catch (err) {
      console.error("Error saving baseline metrics:", err);
      return { success: false, error: err };
    } finally {
      set({ isLoading: false });
    }
  },

  /**
   * Appends a new social or work activity interaction entry.
   */
  addInteraction: async (getToken, interactionPayload) => {
    try {
      const token = await getToken();
      const response = await axios.post(
        `${BASE_API_URL}/interactions`,
        interactionPayload,
        getAuthConfig(token),
      );

      set((state) => ({
        interactions: [response.data, ...state.interactions],
      }));

      useUi.getState().showToast("added a new interaction");
      return { success: true };
    } catch (err) {
      console.error("Error creating new interaction:", err);
      return { success: false, error: err };
    }
  },

  /**
   * Completely evicts an individual interaction by ID.
   */
  deleteInteraction: async (getToken, interactionId) => {
    try {
      const token = await getToken();
      await axios.delete(
        `${BASE_API_URL}/interactions/${interactionId}`,
        getAuthConfig(token),
      );

      set((state) => ({
        interactions: state.interactions.filter(
          (item) => item.id !== interactionId,
        ),
      }));

      useUi.getState().showToast("successfully deleted");
    } catch (err) {
      useUi.getState().showToast("failed to delete an entry", "failed");
      console.error("Error removing interaction item:", err);
    }
  },
}));
