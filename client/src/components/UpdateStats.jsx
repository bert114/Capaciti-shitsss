import React, { useState } from "react";
import { X } from "lucide-react";
import { dispatchModalTrigger, toast } from "../utils/dashboard";
import { useEnergyLog } from "../hooks/useEnergyLog";
import { useEffect } from "react";
import useDashboard from "../hooks/useDashboard";
import { useDashboardStore } from "../features/dashboard/dashboard.store";

const getMoodDescriptor = (score) => {
  if (score <= 2) return "Struggling";
  if (score <= 4) return "Down";
  if (score <= 6) return "Okay";
  if (score <= 8) return "Good";
  return "Excellent";
};

const getCurrentLocalDateString = () => {
  return new Date().toISOString().split("T")[0];
};

const DailyCheckInModal = ({ closeModal, upsertLog, energyLoading }) => {
  const { refreshData } = useDashboardStore();
  const [energyPercentage, setEnergyPercentage] = useState(50);
  const [moodScore, setMoodScore] = useState(5);
  const { getWeeklyMood } = useDashboard();
  const { submitLog, loading, currentLog, error } = useEnergyLog();

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    const checkInPayload = {
      current_battery: parseInt(energyPercentage, 10),
      mood_score: parseInt(moodScore, 10),
      log_date: getCurrentLocalDateString(),
    };

    const res = await upsertLog(checkInPayload);

    toast(res);
    closeModal();

    //(checkInPayload, getWeeklyMood);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        {}
        <div className="modal-header">
          <h2 className="modal-title">Daily Energy & Mood Check-in</h2>
          <button
            onClick={closeModal}
            className="modal-close-btn"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {}
        <form onSubmit={handleFormSubmit} className="modal-form">
          {}
          <div className="slider-section">
            <div className="slider-header">
              <label htmlFor="energy-slider" className="slider-label">
                Current Battery
              </label>
              <span className="counter-large">
                {energyPercentage}%{" "}
                <span className="counter-label-small">Energy</span>
              </span>
            </div>
            <input
              id="energy-slider"
              type="range"
              min="0"
              max="100"
              step="1"
              value={energyPercentage}
              onChange={(e) => setEnergyPercentage(e.target.value)}
              className="slider-input"
            />
          </div>

          {}
          <div className="slider-section">
            <div className="slider-header">
              <label htmlFor="mood-slider" className="slider-label">
                Mood Rating
              </label>
              <span className="counter-large">
                {moodScore}/10
                <span className="counter-mood-text">
                  {getMoodDescriptor(moodScore)}
                </span>
              </span>
            </div>
            <input
              id="mood-slider"
              type="range"
              min="1"
              max="10"
              step="1"
              value={moodScore}
              onChange={(e) => setMoodScore(e.target.value)}
              className="slider-input"
            />
            <div className="slider-ticks">
              <span>1</span>
              <span>3</span>
              <span>5</span>
              <span>7</span>
              <span>9</span>
              <span>10</span>
            </div>
          </div>

          {}
          <div className="modal-footer">
            <button type="button" onClick={closeModal} className="btn-cancel">
              Cancel
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={energyLoading}
            >
              Log Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DailyCheckInModal;
