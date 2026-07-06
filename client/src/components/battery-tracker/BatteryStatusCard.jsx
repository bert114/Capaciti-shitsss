// src/components/battery-tracker/BatteryStatusCard.jsx
import React from "react";

/**
 * Presentation component displaying current battery status color-coded systematically.
 */
export const BatteryStatusCard = ({ currentLevel, isCharging }) => {
  // Deterministic styling evaluation based on status limits
  const getBatteryColorClass = (level) => {
    if (level <= 20) return "low";
    if (level <= 50) return "medium";
    return "high";
  };

  const statusState = getBatteryColorClass(currentLevel);

  return (
    <div className="battery-card">
      <div>
        <h3 className="card-title">Current State</h3>
        <p className="card-subtitle">
          {isCharging ? "Device Status: Charging" : "Device Status: On Battery"}
        </p>
      </div>

      <div className="status-display">
        <span className="percentage-text">{currentLevel}%</span>
        <div
          className={`status-indicator ${isCharging ? "charging" : "discharging"}`}
        />
      </div>

      {/* Visual Capacity Meter Bar */}
      <div className="meter-container">
        <div
          className={`meter-bar ${statusState}`}
          style={{ width: `${currentLevel}%` }}
        />
      </div>
    </div>
  );
};
