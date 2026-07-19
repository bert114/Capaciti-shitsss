import React from "react";
import { Heart, ShieldCheck } from "lucide-react";
import { useEnergyStore } from "../store/useEnergyStore.js";
import useDashboardStore from "../store/useDashboardStore.js";

// --- SUB-COMPONENTS ---

const EnergyDisplay = ({ batteryPercentage }) => (
  <div className="battery-card__display">
    <h1 className="battery-card__value" id="dash-battery-val">
      {batteryPercentage}%
    </h1>
    <span className="battery-card__label">energy budget remaining</span>
  </div>
);

const EnergyProgressBar = ({ batteryPercentage }) => (
  <div className="battery-card__progress-container">
    <div
      className="battery-card__progress-bar"
      role="progressbar"
      aria-label="Energy level bar"
      style={{ width: `${batteryPercentage}%` }}
    />
  </div>
);

const MetricBadge = ({ icon: Icon, modifierClass, label, value }) => (
  <span className="battery-card__badge">
    <span className={`battery-card__badge-icon ${modifierClass}`}>
      <Icon size={16} aria-hidden="true" />
    </span>
    {label}: <strong className="battery-card__badge-value">{value}</strong>
  </span>
);

// --- MAIN COMPONENT ---
export default function BatteryStatus() {
  const battery = useDashboardStore((state) => state.energy.current_battery);
  const mood = useEnergyStore((state) => state.mood);
  const burnoutRisk = useEnergyStore((state) => state.burnoutRisk);

  return (
    <section className="battery-card">
      <h2 className="battery-card__title">Your Primary Balance Status</h2>

      <EnergyDisplay batteryPercentage={battery} />

      <EnergyProgressBar batteryPercentage={battery} />

      <div className="battery-card__badge-container">
        <MetricBadge
          icon={Heart}
          modifierClass="battery-card__badge-icon--warning"
          label="State of Mind"
          value={mood}
        />
        <MetricBadge
          icon={ShieldCheck}
          modifierClass="battery-card__badge-icon--success"
          label="Vulnerability Index"
          value={`${burnoutRisk}%`}
        />
      </div>
    </section>
  );
}
