import { create } from "zustand";
import axios from "axios";
import { useUi } from "./uiStore";
import useDashboardStore from "./useDashboardStore";

const BASE_API_URL = "http://localhost:3000/api/v1";




const getAuthConfig = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const useLogStore = create((set, get) => ({
  
  energyLog: null,
  interactions: [],
  isLoading: false,
  error: null,

  

  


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
