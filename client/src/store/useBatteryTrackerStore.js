
import { create } from "zustand";





export const useBatteryTrackerStore = create((set) => ({
  batteryLogs: [],
  currentBatteryLevel: 100,
  isDeviceCharging: false,

  



  addBatteryLog: (logPayload) =>
    set((state) => ({
      batteryLogs: [logPayload, ...state.batteryLogs],
      currentBatteryLevel: logPayload.level,
      isDeviceCharging: logPayload.status === "charging",
    })),

  



  setCurrentBatteryLevel: (level) => set({ currentBatteryLevel: level }),

  



  setIsDeviceCharging: (isCharging) => set({ isDeviceCharging: isCharging }),
}));
