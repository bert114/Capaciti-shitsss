import React, { useEffect, useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { useLogForm } from "../hooks/useLogForm.jsx";

export default function InteractionTracker() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    energyLog,
    interactions,
    batteryInput,
    moodInput,
    category,
    customName,
    duration,
    drainScore,
    setBatteryInput,
    setMoodInput,
    setCategory,
    setCustomName,
    setDuration,
    setDrainScore,
    handleSaveBaseline,
    handleAddInteraction,
    handleDeleteInteraction,
  } = useLogForm();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    if (isModalOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  // Mapping configurations for step values
  const batteryOptions = [25, 50, 75, 100];
  const moodOptions = [
    { value: 2, label: "Very Low" },
    { value: 4, label: "Low" },
    { value: 6, label: "Balanced" },
    { value: 8, label: "Good" },
    { value: 10, label: "Vibrant" },
  ];
  const categoryOptions = [
    "Work",
    "Family",
    "Friends",
    "Romantic",
    "Public/Strangers",
  ];
  const durationPresets = [15, 30, 60, 120];

  // Derive binary layout state from current unified underlying drain score
  const isCurrentlyCharge = drainScore >= 0;
  const activeIntensityValue = Math.abs(drainScore) || 1;

  const handleImpactDirectionToggle = (direction) => {
    if (direction === "drain") {
      setDrainScore(-activeIntensityValue);
    } else {
      setDrainScore(activeIntensityValue);
    }
  };

  const handleIntensityChange = (level) => {
    setDrainScore(isCurrentlyCharge ? level : -level);
  };

  const interceptFormSubmit = (e) => {
    handleAddInteraction(e);
    setIsModalOpen(false); // Cleanly close the modal automatically on a successful log entry
  };

  return (
    <div className="tracker-dashboard">
      {/* LEFT COLUMN PANEL: BASELINE CONFIGS */}
      <div className="tracker-dashboard__sidebar">
        <section className="tracker-section">
          <h3 className="tracker-section__title">Today's Baseline Metric</h3>
          <form onSubmit={handleSaveBaseline} className="tracker-form">
            <div className="tracker-form__group">
              <span className="tracker-form__label">Starting Battery</span>
              <div className="tile-grid">
                {batteryOptions.map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    className={`tile-btn ${batteryInput === pct ? "tile-btn--active" : ""}`}
                    onClick={() => setBatteryInput(pct)}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            <div className="tracker-form__group">
              <span className="tracker-form__label">Current Mood</span>
              <div className="tile-grid tile-grid--five">
                {moodOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`tile-btn ${moodInput === opt.value ? "tile-btn--active" : ""}`}
                    onClick={() => setMoodInput(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="submit-action-btn">
              {energyLog ? "Update Daily Log" : "Create Daily Log"}
            </button>
          </form>
          <button
            className="trigger-modal-btn"
            onClick={() => setIsModalOpen(true)}
          >
            {/* TRIGGER BUTTON: Clicking this displays the clean interaction popup modal */}
            <Plus size={18} /> Log Social Interaction
          </button>
        </section>
      </div>

      {/* RIGHT COLUMN PANEL: LIVE INTERACTION STREAM TIMELINE */}
      <section className="tracker-section tracker-dashboard__stream-panel">
        <h3 className="tracker-section__title">Today's Interaction Stream</h3>
        {interactions.length === 0 ? (
          <p className="tracker-stream__empty">
            No interactions logged yet today.
          </p>
        ) : (
          <div className="activity-thread">
            {interactions.map((item) => {
              const isDraining = item.drain_score < 0;
              return (
                <div key={item.id} className="thread-item">
                  <div
                    className={`thread-item__node ${isDraining ? "thread-item__node--drain" : "thread-item__node--charge"}`}
                  />
                  <div className="thread-item__content">
                    <div className="thread-item__header">
                      <div className="thread-item__title-group">
                        <span className="thread-item__meta">
                          {item.relationship_category}
                        </span>
                        <h4 className="thread-item__title">
                          {item.custom_name || "Unnamed Engagement"}
                        </h4>
                      </div>
                    </div>
                    <div className="thread-item__metrics">
                      <span className="thread-item__duration">
                        {item.duration_minutes >= 60
                          ? `${Math.floor(item.duration_minutes / 60)}h ${item.duration_minutes % 60}m`
                          : `${item.duration_minutes}m`}
                      </span>
                      <span
                        className={`thread-item__impact ${isDraining ? "thread-item__impact--drain" : "thread-item__impact--charge"}`}
                      >
                        {isDraining ? "⚡ Drained" : "🔋 Charged"} (
                        {Math.abs(item.drain_score)})
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeleteInteraction(item.id)}
                      className="thread-item__clear-btn"
                      aria-label="Clear entry"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* --- POPUP OVERLAY DIALOG (THE MODAL) --- */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <div className="modal-window__header">
              <h3 className="modal-window__title">Log Social Interaction</h3>
              <button
                className="modal-window__close"
                onClick={() => setIsModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={interceptFormSubmit} className="tracker-form">
              <div className="tracker-form__group">
                <span className="tracker-form__label">Relationship Group</span>
                <div className="pill-pool">
                  {categoryOptions.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`pill-btn ${category === cat ? "pill-btn--active" : ""}`}
                      onClick={() => setCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="tracker-form__group">
                <label className="tracker-form__label">
                  Custom Name / Note (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Sync Meeting"
                  className="tracker-form__input"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                />
              </div>

              <div className="tracker-form__group">
                <span className="tracker-form__label">Duration</span>
                <div className="tile-grid">
                  {durationPresets.map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      className={`tile-btn ${Number(duration) === mins ? "tile-btn--active" : ""}`}
                      onClick={() => setDuration(mins.toString())}
                    >
                      {mins >= 60 ? `${mins / 60}h` : `${mins}m`}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  required
                  placeholder="Or enter custom minutes manually"
                  className="tracker-form__input"
                  style={{ marginTop: "0.25rem" }}
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>

              <div className="tracker-form__group">
                <span className="tracker-form__label">Energy Impact</span>
                <div
                  className="tile-grid"
                  style={{ gridTemplateColumns: "1fr 1fr" }}
                >
                  <button
                    type="button"
                    className={`tile-btn ${!isCurrentlyCharge ? "tile-btn--active" : ""}`}
                    onClick={() => handleImpactDirectionToggle("drain")}
                  >
                    ⚡ It Drained Me
                  </button>
                  <button
                    type="button"
                    className={`tile-btn ${isCurrentlyCharge ? "tile-btn--active-teal" : ""}`}
                    onClick={() => handleImpactDirectionToggle("charge")}
                  >
                    🔋 It Recharged Me
                  </button>
                </div>

                <span
                  className="tracker-form__label"
                  style={{ fontSize: "0.8rem", marginTop: "0.5rem" }}
                >
                  Intensity Level
                </span>
                <div className="tile-grid tile-grid--five">
                  {[1, 2, 3, 4, 5].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      className={`tile-btn ${activeIntensityValue === lvl ? "tile-btn--active" : ""}`}
                      onClick={() => handleIntensityChange(lvl)}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="submit-action-btn submit-action-btn--modal"
              >
                Save Log Entry
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
