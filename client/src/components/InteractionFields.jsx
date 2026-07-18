import React, { useState } from "react";
import {
  validateFields,
  getEnergyAnalysisMetadata,
  RELATIONSHIP_OPTIONS,
  HISTORIC_NAMES_SUGGESTIONS,
} from "../utils/dashboard";
import { useEffect } from "react";
import useInteractionHooks from "../hooks/useInteractionHooks.jsx";

const InteractionFields = () => {
  const {
    errors,
    payload,
    getEnergyAnalysisMetadata,
    errorschangeValue,
    currentEnergyMeta,
    changeValue,
    handleFormSubmission,
  } = useInteractionHooks();
  return (
    <form className="quick-log-container" onSubmit={handleFormSubmission}>
      <div>
        <h3 className="quick-log-title">Quick Log Interaction</h3>
        <p className="quick-log-subtitle">
          Record real-time social metrics instantly.
        </p>
      </div>

      {/* 1. Who was it with (relationship_category) */}
      <div className="field-group">
        <label className="field-label">Who was it with? *</label>
        <div className="category-grid">
          {RELATIONSHIP_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`category-btn ${payload.relationship_category === option.value ? "selected" : ""}`}
              onClick={() => {
                changeValue(option.value, "relationship_category");
                if (errors.relationshipCategory)
                  setErrors((p) => ({ ...p, relationshipCategory: "" }));
              }}
            >
              <span>{option.emoji}</span> {option.label}
            </button>
          ))}
        </div>
        {errors.relationshipCategory && (
          <span className="error-hint">{errors.relationshipCategory}</span>
        )}
      </div>

      {/* 2. Specifically who? & 3. How long did it last? */}
      <div className="inline-row">
        <div className="field-group">
          <label className="field-label" htmlFor="custom_name">
            Specifically who?
          </label>
          <input
            id="custom_name"
            type="text"
            list="historic-names"
            className="text-input"
            placeholder="e.g. Manager, John"
            value={payload.custom_name ?? ""}
            onChange={(e) => changeValue(e, "custom_name")}
          />
          {/* Native browser auto-suggest provider populated from database arrays */}
          <datalist id="historic-names">
            {HISTORIC_NAMES_SUGGESTIONS.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="duration_minutes">
            Duration (mins) *
          </label>
          <input
            id="duration_minutes"
            type="number"
            min="1"
            className="text-input"
            placeholder="e.g. 45"
            value={payload.duration_minutes || ""}
            onChange={(e) => {
              changeValue(e, "duration_minutes");
              if (errors.durationMinutes)
                setErrors((p) => ({ ...p, durationMinutes: "" }));
            }}
          />
          {errors.durationMinutes && (
            <span className="error-hint">{errors.durationMinutes}</span>
          )}
        </div>
      </div>

      {/* 4. How did it affect their energy? (1-10 Scale) */}
      <div className="field-group">
        <div className="slider-header">
          <label className="field-label" htmlFor="drain_score">
            How did it affect your energy? *
          </label>
          <span className={currentEnergyMeta.class}>
            {currentEnergyMeta.text}
          </span>
        </div>
        <input
          id="drain_score"
          type="range"
          min="1"
          max="10"
          step="1"
          className="range-slider"
          value={payload.drain_score ?? ""}
          onChange={(e) => changeValue(e, "drain_score")}
        />
        <div className="slider-axis">
          <span>Drained (1)</span>
          <span>Neutral (5)</span>
          <span>Energized (10)</span>
        </div>
      </div>

      <button type="submit" className="submit-action-btn">
        Save Log
      </button>
    </form>
  );
};

export default InteractionFields;
