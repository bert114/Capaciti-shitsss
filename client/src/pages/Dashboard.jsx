import React from "react";
import { useBatteryTracker } from "../hooks/useBatteryTracker.jsx";
import { BatteryStatusCard } from "../components/battery-tracker/BatteryStatusCard.jsx";
import { BatteryLogForm } from "../components/battery-tracker/BatteryForm.jsx";

/**
 * Root Orchestrator layout for the feature namespace. Consumes custom business logic
 * via hook extraction layer and distributes data flows unidirectional down to atoms.
 */
export const BatteryTrackerDashboard = () => {
  const {
    batteryLogs,
    currentBatteryLevel,
    isDeviceCharging,
    validationError,
    logBatteryStatus,
  } = useBatteryTracker();

  return (
    <div className="dashboard-container">
      <div className="dashboard-layout">
        {/* Module Header Elements */}
        <header className="dashboard-header">
          <h1 className="dashboard-title">Aura // Battery Metrics Dashboard</h1>
          <p className="dashboard-subtitle">
            Isolated visual management layer providing unified reactive
            telemetry logging and system status monitoring.
          </p>
        </header>

        {/* Responsive Grid Matrix Layout */}
        <div className="dashboard-grid">
          <div className="dashboard-sidebar">
            <BatteryStatusCard
              currentLevel={currentBatteryLevel}
              isCharging={isDeviceCharging}
            />

            <BatteryLogForm
              onLogSubmit={logBatteryStatus}
              errorMessage={validationError}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
