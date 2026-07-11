import { create } from "zustand";
import apiClient from "../api/axiosClient.js";
import handleAsyncAction from "../utils/asyncFunction.js";
import { getLogs, insertLogs, updateLogs } from "../services/logs.js";

const getErrorMessage = (error) =>
  error.response.data.error || error.message || "An error occurred";

export const useLogStore = create((set, get) => ({
  log: {},

  logs: [],
  currentLog: null,
  isLoading: false,
  error: null,
  toastMessage: null,

  setCurrentLog: (log) => set({ currentLog: log }),
  clearError: () => set({ error: null }),

  fetchLogs: async () => {
    try {
      const logs = await getLogs();

      set({ logs, toastMessage: "data loaded" });

      console.log(logs);
    } catch (error) {
      const message = error.response.message || error.message;
      console.log(message);
    }
  },

  createLog: async (logData) => {
    set({ isLoading: true, error: null });
    try {
      const logs = get().logs;
      const log = await insertLogs(logData);

      set({ log: log.data, isLoading: false, logs: [log, ...logs] });
    } catch (error) {
      console.log(error.response.data.error);
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },

  updateLog: async (id, logData) => {
    set({ isLoading: true, error: null });
    try {
      const data = await updateLogs(`/api/logs/${id}`, logData);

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
      await apiClient.delete(`/api/logs/${id}`);
      set(({ logs }) => ({
        logs: logs.filter((log) => log.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },
}));
