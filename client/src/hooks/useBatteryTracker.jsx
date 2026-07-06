// src/hooks/useBatteryTracker.js
import { useState, useCallback } from "react";
import { useBatteryTrackerStore } from "../store/useBatteryTrackerStore.js";

/**
 * Custom operational hook encapsulating validation, calculation, and store synchronization.
 * Keeps presentational components pure and focused exclusively on UI layouts.
 */
export const useBatteryTracker = () => {
  // Fine-grained subscriptions acting as implicit shallow selectors
  const batteryLogs = useBatteryTrackerStore((state) => state.batteryLogs);
  const currentBatteryLevel = useBatteryTrackerStore(
    (state) => state.currentBatteryLevel,
  );
  const isDeviceCharging = useBatteryTrackerStore(
    (state) => state.isDeviceCharging,
  );
  const addBatteryLog = useBatteryTrackerStore((state) => state.addBatteryLog);

  const [validationError, setValidationError] = useState("");

  /**
   * Processes, validates, and dispatches a user-submitted battery log.
   * Uses guard clauses to ensure data integrity.
   */
  const handleLogSubmission = useCallback(
    (rawLevel, status, rawNotes = "") => {
      setValidationError("");

      const parsedLevel = parseInt(rawLevel, 10);

      // Business Logic Guard Clauses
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

      // Standardized Telemetry Model Definition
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
