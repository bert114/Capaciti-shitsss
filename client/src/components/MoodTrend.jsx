import React, { useMemo, useEffect } from "react";
import {
  normalizeToPercentage,
  convertToDisplayScore,
  formatPercentageSign,
  getMoodConfigByScore,
} from "../utils/moodUtils.js";
import useDashboard from "../hooks/useDashboard.jsx";
export default function MoodTrend() {
  const { getWeeklyMood, weeklyMood } = useDashboard();

  const baselineComparison = 22;

  const todayData = useMemo(() => {
    if (!weeklyMood || !weeklyMood.length) return null;
    return (
      weeklyMood.find((day) => day.isToday) || weeklyMood[weeklyMood.length - 1]
    );
  }, [weeklyMood]);

  const currentMoodConfig = useMemo(() => {
    const currentScore = todayData?.moodScore ?? 0;
    return getMoodConfigByScore(currentScore);
  }, [todayData]);

  if (!weeklyMood || weeklyMood.length === 0) {
    return (
      <section className="glass-card min-h-[350px] justify-center">
        <p className="label-caps animate-pulse">Loading mood trends...</p>
      </section>
    );
  }

  return (
    <section className="glass-card layout-left-align">
      {/* Header Section */}
      <div className="mood-card-header">
        <div className="text-left">
          <h3 className="card-count">Mood Trend</h3>
          <p className="label-caps font-normal normal-case mt-1">
            <span>Current: </span>
            <span>{currentMoodConfig.emoji} </span>
            <span className="font-bold text-gray-900">
              {currentMoodConfig.label} (
              {convertToDisplayScore(todayData?.moodScore || 0)})
            </span>
          </p>
        </div>
        <div className="mood-baseline-container">
          <p className="theme-charge card-count">
            {formatPercentageSign(baselineComparison)}
          </p>
          <p className="label-caps">VS BASELINE</p>
        </div>
      </div>

      {/* Chart Visualization Section */}
      <div className="mood-chart-canvas">
        {weeklyMood.map((day, index) => (
          <div key={index} className="mood-chart-column group">
            {/* Tooltip Badge */}
            <div
              className={`mood-chart-tooltip ${day.isToday ? "tooltip-visible" : ""}`}
            >
              {convertToDisplayScore(day.moodScore)}
            </div>

            {/* Dynamic Chart Bar */}
            <div
              className={`mood-chart-bar ${day.isToday ? currentMoodConfig.bgModifierClass : "bar-inactive"}`}
              style={{ height: `${normalizeToPercentage(day.moodScore)}%` }}
            />

            {/* X-Axis Day Labels */}
            <span className="label-caps mt-2 text-[10px]">{day.day}</span>
          </div>
        ))}
      </div>

      {/* Insight Section */}
      <div className="mood-insight-box bg-charge theme-charge">
        <span
          className="material-symbols-outlined insight-icon"
          aria-hidden="true"
        >
          psychology
        </span>
        <p className="insight-text text-gray-700">
          Your mood is{" "}
          <span className="font-bold">{baselineComparison}% higher</span> when
          your energy exceeds 70%.
        </p>
      </div>
    </section>
  );
}
