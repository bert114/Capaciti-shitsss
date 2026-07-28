import React, { useState, useEffect } from "react";
import {
  X,
  Briefcase,
  Users,
  Home,
  Heart,
  User,
  Clock,
  Zap,
  Battery,
  BatteryCharging,
  Save,
} from "lucide-react";
import { useDashboardStore } from "../features/dashboard/dashboard.store";
import DailyCheckInModal from "./UpdateStats";
import { toast } from "../utils/dashboard.js";

// ==========================================
// DEFAULT MOCK DATA WITH LUCIDE ICONS
// ==========================================
const DEFAULT_RELATIONSHIP_OPTIONS = [
  { value: "Work", label: "Work", Icon: Briefcase },
  { value: "Friends", label: "Friends", Icon: Users },
  { value: "Family", label: "Family", Icon: Home },
  { value: "Partner", label: "Partner", Icon: Heart },
];

const DEFAULT_HISTORIC_SUGGESTIONS = [
  "Manager",
  "John Doe",
  "Sarah",
  "Team Sync",
  "Mom",
];

const DEFAULT_INITIAL_PAYLOAD = {
  relationship_category: "Work",
  custom_name: "",
  duration_minutes: 30,
  drain_score: 0, // Starts at Neutral (0)
};

const getEnergyMeta = (score) => {
  const numScore = Number(score);
  if (numScore <= -3) {
    return {
      text: `High Drain (${numScore})`,
      class: "quick-log__badge--drain",
    };
  }
  if (numScore >= 3) {
    return {
      text: `Life-Giving (+${numScore})`,
      class: "quick-log__badge--life",
    };
  }
  return { text: `Neutral (${numScore})`, class: "quick-log__badge--neutral" };
};

export default function InteractionForm({
  energyLoading,
  loading,
  modal = "interaction",
  isOpen = false,
  onClose = () => {},
  closeModal,
  activeModal,

  upsertLog,
  insertInteraction,
  onSubmitSuccess = (data) => console.log("Form Saved:", data),
}) {
  const [payload, setPayload] = useState(DEFAULT_INITIAL_PAYLOAD);
  const [errors, setErrors] = useState({});
  const setModal = useDashboardStore((state) => state.modal?.setModal);
  const getModal = useDashboardStore((state) => state.modal?.getModal);

  useEffect(() => {
    if (closeModal) {
      setPayload(DEFAULT_INITIAL_PAYLOAD);
      setErrors({});
    }
  }, []);

  useEffect(() => {
    console.log(activeModal);
  }, [activeModal]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && closeModal) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeModal, onClose]);

  const handleChange = (value, field) => {
    setPayload((prev) => ({ ...prev, [field]: value }));
  };

  const handleFormSubmission = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!payload.relationship_category) {
      newErrors.relationshipCategory = "Please select a category";
    }
    if (!payload.duration_minutes || payload.duration_minutes <= 0) {
      newErrors.durationMinutes = "Enter a valid duration";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const res = await insertInteraction(payload);
    toast(res);
    closeModal();
  };

  const currentEnergyMeta = getEnergyMeta(payload.drain_score);

  if (activeModal === "chat") {
    return (
      <div className="quick-log-modal" role="dialog" aria-modal="true">
        {/* Backdrop */}
        <div
          className="quick-log-modal__backdrop"
          onClick={closeModal}
          aria-hidden="true"
        />

        {/* Modal Container */}
        <div className="quick-log-modal__container">
          {/* Dismiss Button */}
          <button
            type="button"
            className="quick-log-modal__close-btn"
            onClick={closeModal}
            aria-label="Close Modal"
          >
            <X size={18} />
          </button>

          {/* Form Body */}
          <form className="quick-log" onSubmit={handleFormSubmission}>
            {/* Header */}
            <div className="quick-log__header">
              <h3 className="quick-log__title">Quick Log Interaction</h3>
              <p className="quick-log__subtitle">
                Record real-time social metrics instantly.
              </p>
            </div>

            {/* Relationship Category Grid */}
            <div className="quick-log__field">
              <label className="quick-log__label">Who was it with? *</label>
              <div className="quick-log__category-grid">
                {DEFAULT_RELATIONSHIP_OPTIONS.map(({ value, label, Icon }) => (
                  <button
                    key={value}
                    type="button"
                    className={`quick-log__cat-btn ${
                      payload.relationship_category === value
                        ? "quick-log__cat-btn--selected"
                        : ""
                    }`}
                    onClick={() => {
                      handleChange(value, "relationship_category");
                      if (errors.relationshipCategory) {
                        setErrors((p) => ({ ...p, relationshipCategory: "" }));
                      }
                    }}
                  >
                    <Icon size={20} className="quick-log__cat-icon" />
                    <span className="quick-log__cat-text">{label}</span>
                  </button>
                ))}
              </div>
              {errors.relationshipCategory && (
                <span className="quick-log__error">
                  {errors.relationshipCategory}
                </span>
              )}
            </div>

            {/* Inline Inputs: Custom Name & Duration */}
            <div className="quick-log__row">
              <div className="quick-log__field">
                <label className="quick-log__label" htmlFor="custom_name">
                  <User size={14} className="quick-log__label-icon" />{" "}
                  Specifically who?
                </label>
                <input
                  id="custom_name"
                  type="text"
                  list="historic-names"
                  className="quick-log__input"
                  placeholder="e.g. Manager, John"
                  value={payload.custom_name}
                  onChange={(e) => handleChange(e.target.value, "custom_name")}
                />
                <datalist id="historic-names">
                  {DEFAULT_HISTORIC_SUGGESTIONS.map((name) => (
                    <option key={name} value={name} />
                  ))}
                </datalist>
              </div>

              <div className="quick-log__field">
                <label className="quick-log__label" htmlFor="duration_minutes">
                  <Clock size={14} className="quick-log__label-icon" /> Duration
                  (mins) *
                </label>
                <input
                  id="duration_minutes"
                  type="number"
                  min="1"
                  className={`quick-log__input ${
                    errors.durationMinutes ? "quick-log__input--error" : ""
                  }`}
                  placeholder="e.g. 45"
                  value={payload.duration_minutes}
                  onChange={(e) => {
                    handleChange(e.target.value, "duration_minutes");
                    if (errors.durationMinutes) {
                      setErrors((p) => ({ ...p, durationMinutes: "" }));
                    }
                  }}
                />
                {errors.durationMinutes && (
                  <span className="quick-log__error">
                    {errors.durationMinutes}
                  </span>
                )}
              </div>
            </div>

            {/* Energy Impact Slider (-5 to +5) */}
            <div className="quick-log__field">
              <div className="quick-log__slider-header">
                <label className="quick-log__label" htmlFor="drain_score">
                  <Zap size={14} className="quick-log__label-icon" /> How did it
                  affect your energy? *
                </label>
                <span className={`quick-log__badge ${currentEnergyMeta.class}`}>
                  {currentEnergyMeta.text}
                </span>
              </div>

              <input
                id="drain_score"
                type="range"
                min="-5"
                max="5"
                step="1"
                className="quick-log__slider"
                value={payload.drain_score}
                onChange={(e) =>
                  handleChange(Number(e.target.value), "drain_score")
                }
              />

              <div className="quick-log__slider-axis">
                <span>
                  <Battery size={12} /> Drained (-5)
                </span>
                <span>Neutral (0)</span>
                <span>
                  <BatteryCharging size={12} /> Energized (+5)
                </span>
              </div>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              className="quick-log__submit-btn btn-submit"
              disabled={loading}
            >
              <Save size={18} /> Save Log
            </button>
          </form>
        </div>
      </div>
    );
  }
  if (activeModal === "mood") {
    return (
      <DailyCheckInModal
        energyLoading={energyLoading}
        closeModal={closeModal}
        upsertLog={upsertLog}
      />
    );
  }
}
