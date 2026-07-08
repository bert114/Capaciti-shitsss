import { create } from "zustand";
import apiClient from "../api/axiosClient.js";
import handleAsyncAction from "../utils/asyncFunction.js";

const getErrorMessage = (error) =>
  error.response?.data?.message || error.message || "An error occurred";

export const useLogStore = create((set) => ({
  logs: {},
  currentLog: null,
  isLoading: false,
  error: null,

  setCurrentLog: (log) => set({ currentLog: log }),
  clearError: () => set({ error: null }),

  fetchLogs: async () => {
    await handleAsyncAction(set, insertLogs(get().logs));
  },

  createLog: async (logData) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await apiClient.post("/user/logs", logData);
      set({ logs: data, isLoading: false });
    } catch (error) {
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },

  updateLog: async (id, logData) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await apiClient.put(`/${id}`, logData);
      set(({ logs }) => ({
        logs: logs.map((log) => (log.id === id ? data : log)),
        currentLog: null,
        isLoading: false,
      }));
    } catch (error) {
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },

  deleteLog: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await apiClient.delete(`/${id}`);
      set(({ logs }) => ({
        logs: logs.filter((log) => log.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },
}));
