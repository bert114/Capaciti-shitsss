// src/stores/useBatteryTrackerStore.js
import { create } from "zustand";

/**
 * Unified Zustand store for managing central battery telemetry state.
 * Employs fine-grained state slices to avoid unnecessary re-renders.
 */
export const useBatteryTrackerStore = create((set) => ({
  batteryLogs: [],
  currentBatteryLevel: 100,
  isDeviceCharging: false,

  /**
   * Appends a verified log payload and updates current device telemetry.
   * @param {Object} logPayload
   */
  addBatteryLog: (logPayload) =>
    set((state) => ({
      batteryLogs: [logPayload, ...state.batteryLogs],
      currentBatteryLevel: logPayload.level,
      isDeviceCharging: logPayload.status === "charging",
    })),

  /**
   * Directly syncs or overrides the real-time battery level state.
   * @param {number} level
   */
  setCurrentBatteryLevel: (level) => set({ currentBatteryLevel: level }),

  /**
   * Adjusts the charging status independently.
   * @param {boolean} isCharging
   */
  setIsDeviceCharging: (isCharging) => set({ isDeviceCharging: isCharging }),
}));
