import React, { useMemo, useEffect } from "react";
import {
  normalizeToPercentage,
  convertToDisplayScore,
  formatPercentageSign,
  getMoodConfigByScore,
} from "../utils/moodUtils.js";
import useDashboard from "../hooks/useDashboard.jsx";

export default function MoodTrend() {
  // 1. Pull live data and the refresh handler from your hook
  const { getWeeklyMood, weeklyMood } = useDashboard();

  // 2. Fetch the data from the database on mount
  useEffect(() => {
    getWeeklyMood();
  }, [getWeeklyMood]);

  // Keep your baseline context clean and static
  const baselineComparison = 22;

  // 3. Drive chart and header intelligence dynamically from your database records
  const todayData = useMemo(() => {
    if (!weeklyMood || !weeklyMood.length) return null;
    // Find the record marked as TODAY, fallback to the last logged day if missing
    return (
      weeklyMood.find((day) => day.isToday) || weeklyMood[weeklyMood.length - 1]
    );
  }, [weeklyMood]);

  const currentMoodConfig = useMemo(() => {
    const currentScore = todayData?.moodScore ?? 0;
    return getMoodConfigByScore(currentScore);
  }, [todayData]);

  // Guard Clause: Prevent layout breakages if the API is loading or empty
  if (!weeklyMood || weeklyMood.length === 0) {
    return (
      <section className="mood-card min-h-[300px] flex items-center justify-center">
        <p className="text-muted-foreground animate-pulse">
          Loading mood trends...
        </p>
      </section>
    );
  }

  return (
    <section className="mood-card">
      {/* Header Section */}
      <div className="mood-card-header">
        <div>
          <h3 className="mood-card-title">Mood Trend</h3>
          <p className="mood-card-subtitle">
            <span>Current: </span>
            <span>{currentMoodConfig.emoji} </span>
            <span className="font-bold">
              {currentMoodConfig.label} (
              {convertToDisplayScore(todayData?.moodScore || 0)})
            </span>
          </p>
        </div>
        <div className="mood-baseline-container">
          <p className="mood-baseline-value">
            {formatPercentageSign(baselineComparison)}
          </p>
          <p className="mood-baseline-label">VS BASELINE</p>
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
            <span className="mood-chart-label">{day.day}</span>
          </div>
        ))}
      </div>

      {/* Insight Section */}
      <div className="mood-insight-box">
        <span
          className="material-symbols-outlined insight-icon"
          aria-hidden="true"
        >
          psychology
        </span>
        <p className="insight-text">
          "Your mood is{" "}
          <span className="font-bold">{baselineComparison}% higher</span> when
          your energy exceeds 70%."
        </p>
      </div>
    </section>
  );
}
