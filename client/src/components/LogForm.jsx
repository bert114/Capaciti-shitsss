import React, { useState, useEffect, useMemo } from "react";
import { useLogStore } from "../store/userLogStore.js";
import LogList from "./logs/LogList.jsx";

const INITIAL_FORM_STATE = {
  relationship_category: "",
  custom_name: "",
  duration_minutes: "",
  drain_score: 0, // 0 is perfectly neutral
};

export const LogForm = () => {
  // Assuming 'logs' is available in your store to extract unique past names for auto-suggest
  const {
    currentLog,
    createLog,
    updateLog,
    setCurrentLog,
    isLoading,
    logs = [],
  } = useLogStore();

  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const { relationship_category, custom_name, duration_minutes, drain_score } =
    formData;

  // Sync state for editing mode
  useEffect(() => {
    setFormData(
      currentLog
        ? {
            relationship_category: currentLog.relationship_category || "",
            custom_name: currentLog.custom_name || "",
            duration_minutes: currentLog.duration_minutes || "",
            drain_score: currentLog.drain_score ?? 0,
          }
        : INITIAL_FORM_STATE,
    );
  }, [currentLog]);

  // Extract unique names from previous logs to feed into auto-suggest
  const uniquePastNames = useMemo(() => {
    if (!Array.isArray(logs)) return [];
    const names = logs
      .map((log) => log.custom_name?.trim())
      .filter((name) => name && name.length > 0);
    return [...new Set(names)];
  }, [logs]);

  const handleChange = ({ target: { name, value, type } }) => {
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "number" || name === "drain_score"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  // Explicit handler for the quick-tap category buttons
  const handleCategorySelect = (categoryValue) => {
    setFormData((prev) => ({ ...prev, relationship_category: categoryValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      relationship_category,
      custom_name: custom_name.trim(),
      duration_minutes: Number(duration_minutes),
      drain_score: Number(drain_score),
    };

    if (currentLog) {
      await updateLog(currentLog.id, payload);
    } else {
      await createLog(payload);
    }

    setFormData(INITIAL_FORM_STATE);
  };

  // Helper label to map numerical scores to clear descriptions
  const getEnergyLabel = (score) => {
    if (score === 0) return "Neutral";
    if (score > 0) return `+${score} (Energized / Recharged!)`;
    return `${score} (Drained / Exhausted)`;
  };

  return (
    <>
      <form
        className="log-form"
        onSubmit={handleSubmit}
        aria-labelledby="form-title"
      >
        <h3 id="form-title">
          {currentLog ? "Edit Energy Log" : "Track Energy Dynamic"}
        </h3>

        {/* 1. Who was it with? (Quick-Tap Buttons) */}
        <div className="form-group">
          <label>Who was it with?</label>
          <div
            className="quick-tap-group"
            role="group"
            aria-label="Relationship category selection"
          >
            {[
              { value: "work", label: "🏢 Work" },
              { value: "family", label: "🏠 Family" },
              { value: "friends", label: "👥 Friends" },
              { value: "partner", label: "❤️ Partner" },
            ].map((cat) => (
              <button
                key={cat.value}
                type="button"
                className={`tap-btn ${relationship_category === cat.value ? "active" : ""}`}
                onClick={() => handleCategorySelect(cat.value)}
                disabled={isLoading}
              >
                {cat.label}
              </button>
            ))}
          </div>
          {/* Hidden required field to ensure native validation works */}
          <input
            type="hidden"
            name="relationship_category"
            value={relationship_category}
            required
          />
        </div>

        {/* 2. Specifically who? (With HTML5 Auto-Suggest Datalist) */}
        <div className="form-group">
          <label htmlFor="custom_name">Specifically who?</label>
          <input
            type="text"
            id="custom_name"
            name="custom_name"
            value={custom_name}
            onChange={handleChange}
            list="past-names"
            required
            disabled={isLoading}
            placeholder="e.g., John Doe, Manager, Client Meeting"
            autoComplete="off"
          />
          <datalist id="past-names">
            {uniquePastNames.map((name, index) => (
              <option key={index} value={name} />
            ))}
          </datalist>
        </div>

        {/* 3. How long did it last? */}
        <div className="form-group">
          <label htmlFor="duration_minutes">
            How long did it last? (Minutes)
          </label>
          <input
            type="number"
            id="duration_minutes"
            name="duration_minutes"
            min="1"
            value={duration_minutes}
            onChange={handleChange}
            required
            disabled={isLoading}
            placeholder="e.g., 30, 60, 15"
          />
        </div>

        {/* 4. How did it affect your energy? */}
        <div className="form-group">
          <label htmlFor="drain_score">
            Energy Impact: <strong>{getEnergyLabel(drain_score)}</strong>
          </label>
          <input
            type="range"
            id="drain_score"
            name="drain_score"
            min="-5"
            max="5"
            step="1"
            value={drain_score}
            onChange={handleChange}
            disabled={isLoading}
          />
          <div className="slider-labels">
            <span>-5 (Exhausted)</span>
            <span>0 (Neutral)</span>
            <span>+5 (Amazing)</span>
          </div>
        </div>

        {/* Actions Panel */}
        <div className="form-actions">
          <button
            type="submit"
            disabled={isLoading || !relationship_category}
            aria-busy={isLoading}
          >
            {isLoading
              ? "Saving..."
              : currentLog
                ? "Update Energy Log"
                : "Log Dynamic"}
          </button>

          {currentLog && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setCurrentLog(null)}
              disabled={isLoading}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <LogList />
    </>
  );
};

export default LogForm;
