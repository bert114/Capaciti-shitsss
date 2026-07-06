// src/components/battery-tracker/BatteryLogForm.jsx
import React, { useState } from "react";

/**
 * Isolated log input module featuring encapsulated visual UI feedback loops.
 */
export const BatteryLogForm = ({ onLogSubmit, errorMessage }) => {
  const [level, setLevel] = useState("");
  const [status, setStatus] = useState("discharging");
  const [notes, setNotes] = useState("");

  const handleSubmitAction = (event) => {
    event.preventDefault();

    const executionSuccess = onLogSubmit(level, status, notes);
    if (!executionSuccess) return;

    // Reset Form on successful transaction execution
    setLevel("");
    setNotes("");
  };

  return (
    <form onSubmit={handleSubmitAction} className="log-form">
      <div>
        <h3 className="form-title">Telemetry Logger</h3>
        <p className="form-subtitle">
          Commit snapshots to project "Aura" global timeline.
        </p>
      </div>

      {errorMessage && <div className="error-banner">{errorMessage}</div>}

      <div className="input-group">
        <label className="input-label">Charge Capacity (%)</label>
        <input
          type="number"
          min="0"
          max="100"
          placeholder="e.g. 74"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="form-input"
        />
      </div>
    </form>
  );
};
