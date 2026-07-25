import React, { useEffect } from "react";
import { Heart, ShieldCheck } from "lucide-react";
import { useEnergyStore } from "../store/useEnergyStore.js";
import { useDashboardStore } from "../features/dashboard/dashboard.store.js";

const DEFAULT_BATTERY = 68;
const DEFAULT_MOOD = "Focused";
const DEFAULT_BURNOUT_RISK = 12;

// Helper to determine status text and modifier class based on percentage
const getBatteryState = (percentage) => {
  const safeVal = Number(percentage) || 0;
  if (safeVal >= 75)
    return { statusText: "Optimal", modifierClass: "battery-card--teal" };
  if (safeVal >= 40)
    return { statusText: "Good", modifierClass: "battery-card--seafoam" };
  if (safeVal >= 20)
    return { statusText: "Moderate", modifierClass: "battery-card--amber" };
  return { statusText: "Low Energy", modifierClass: "battery-card--red" };
};

// SVG Circular Progress Gauge
const CircularGauge = ({
  percentage = DEFAULT_BATTERY,
  statusText = "Good",
}) => {
  const safeVal = Math.min(100, Math.max(0, Number(percentage) || 0));

  // Circle Dimensions
  const size = 180;
  const strokeWidth = 12;
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;

  // Calculate offset for smooth dynamic filling
  const strokeDashoffset = circumference - (safeVal / 100) * circumference;

  return (
    <div className="battery-card__gauge-wrapper">
      <svg
        className="battery-card__svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        {/* Background Track Circle */}
        <circle
          className="battery-card__gauge-track"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
        />
        {/* Animated Progress Circle */}
        <circle
          className="battery-card__gauge-progress"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
        />
      </svg>

      {/* Centered Display Info */}
      <div className="battery-card__gauge-content">
        <span className="battery-card__value">{safeVal}%</span>
        <span className="battery-card__status-text">{statusText}</span>
      </div>
    </div>
  );
};

// Reusable Metric Badge
const MetricBadge = ({ icon: Icon, modifierClass, label, value }) => (
  <div className="battery-card__badge">
    <span className={`battery-card__badge-icon ${modifierClass}`}>
      <Icon size={16} aria-hidden="true" />
    </span>
    <span className="battery-card__badge-text">
      <span className="battery-card__badge-label">{label}</span>
      <strong className="battery-card__badge-value">{value}</strong>
    </span>
  </div>
);

// MAIN COMPONENT
export default function BatteryStatus() {
  const battery =
    useDashboardStore((state) => state.data.dailyOverview?.currentBattery) ||
    DEFAULT_BATTERY;

  const mood = useEnergyStore((state) => state?.mood) ?? DEFAULT_MOOD;

  const burnoutRisk =
    useEnergyStore((state) => state?.burnoutRisk) ?? DEFAULT_BURNOUT_RISK;

  const { statusText, modifierClass } = getBatteryState(battery);

  useEffect(() => {
    //console.log(battery);
  }, [battery]);

  return (
    <section className={`battery-card ${modifierClass}`}>
      {/* CIRCULAR GAUGE */}
      <CircularGauge percentage={battery} statusText={statusText} />

      {/* CARD SUBTITLE */}
      <h2 className="battery-card__title">Energy Level</h2>

      {/* BOTTOM BADGES */}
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
          label="Vulnerability"
          value={`${burnoutRisk}%`}
        />
      </div>
    </section>
  );
}
