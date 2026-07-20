
import { useState, useCallback } from "react";
import { useBatteryTrackerStore } from "../store/useBatteryTrackerStore.js";





export const useBatteryTracker = () => {
  
  const batteryLogs = useBatteryTrackerStore((state) => state.batteryLogs);
  const currentBatteryLevel = useBatteryTrackerStore(
    (state) => state.currentBatteryLevel,
  );
  const isDeviceCharging = useBatteryTrackerStore(
    (state) => state.isDeviceCharging,
  );
  const addBatteryLog = useBatteryTrackerStore((state) => state.addBatteryLog);

  const [validationError, setValidationError] = useState("");

  



  const handleLogSubmission = useCallback(
    (rawLevel, status, rawNotes = "") => {
      setValidationError("");

      const parsedLevel = parseInt(rawLevel, 10);

      
      if (isNaN(parsedLevel)) {
        setValidationError("Battery percentage level is required.");
        return false;
      }

      if (parsedLevel < 0 || parsedLevel > 100) {
        setValidationError(
          "Battery percentage must be a valid number between 0 and 100.",
        );
        return false;
      }

      const validStatuses = ["discharging", "charging", "full"];
      if (!validStatuses.includes(status)) {
        setValidationError(
          "An invalid battery state configuration was selected.",
        );
        return false;
      }

      
      const telemetryPayload = {
        id: crypto.randomUUID(),
        level: parsedLevel,
        status,
        notes: rawNotes.trim(),
        timestamp: new Date().toISOString(),
      };

      addBatteryLog(telemetryPayload);
      return true;
    },
    [addBatteryLog],
  );

  return {
    batteryLogs,
    currentBatteryLevel,
    isDeviceCharging,
    validationError,
    logBatteryStatus: handleLogSubmission,
  };
};
