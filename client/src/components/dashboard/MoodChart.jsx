import React from "react";

// DEFAULT MOCK FALLBACK (Used if API payload is undefined or empty)
const DEFAULT_MOOD_DATA = [
  { day: "MON", moodScore: 5, isToday: false },
  { day: "TUE", moodScore: 4, isToday: false },
  { day: "WED", moodScore: 6, isToday: false },
  { day: "THU", moodScore: 7, isToday: false },
  { day: "FRI", moodScore: 6, isToday: false },
  { day: "SAT", moodScore: 8, isToday: false },
  { day: "TODAY", moodScore: 8, isToday: true },
];

// Helper to convert numeric score (1-10) into a text evaluation
const getMoodLabel = score => {
  if (score >= 8) return "GREAT";
  if (score >= 6) return "GOOD";
  if (score >= 4) return "MODERATE";
  if (score > 0) return "LOW";
  return "N/A";
};

export const MoodChart = ({ data = DEFAULT_MOOD_DATA }) => {
  // Safely fallback to default data if empty array or null passed
  const chartData =
    Array.isArray(data) && data.length > 0 ? data : DEFAULT_MOOD_DATA;

  // Identify today's entry (or default to the last item in array)
  const todayEntry =
    chartData.find(item => item.isToday) || chartData[chartData.length - 1];
  const todayScore = todayEntry?.moodScore ?? 0;
  const moodLabel = getMoodLabel(todayScore);

  return (
    <section className="mood-chart-card">
      {/* 1. HEADER WITH DYNAMIC SCORE EVALUATION */}
      <div className="mood-chart-card__header">
        <div className="mood-chart-card__title-group">
          <h3 className="mood-chart-card__title">Weekly Mood Trend</h3>
          <span className="mood-chart-card__subtitle">
            Last 7 recorded logs
          </span>
        </div>

        {/* Text Header Synchronization */}
        <div className="mood-chart-card__score-badge">
          <span className="mood-chart-card__score-val">{todayScore}/10</span>
          <span className="mood-chart-card__score-label">{moodLabel}</span>
        </div>
      </div>

      {/* 2. BAR CHART CANVAS */}
      <div className="mood-chart-card__chart-container">
        {/* Background Y-Axis Grid Lines */}
        <div className="mood-chart-card__grid">
          <span className="mood-chart-card__grid-line" />
          <span className="mood-chart-card__grid-line" />
          <span className="mood-chart-card__grid-line" />
        </div>

        {/* Bars Container */}
        <div className="mood-chart-card__bars">
          {chartData.map((item, index) => {
            const rawScore = Number(item.moodScore) || 0;
            // Clamps score safely between 0% and 100% (Scale 1 to 10)
            const heightPercentage = Math.min(
              100,
              Math.max(0, (rawScore / 10) * 100)
            );

            return (
              <div
                key={item.day || index}
                className={`mood-chart-card__bar-column ${
                  item.isToday ? "mood-chart-card__bar-column--today" : ""
                }`}
              >
                {/* Floating Indicator Badge for TODAY */}
                {item.isToday && (
                  <div className="mood-chart-card__today-badge">{rawScore}</div>
                )}

                {/* Track + Fill Bar */}
                <div className="mood-chart-card__bar-track">
                  <div
                    className="mood-chart-card__bar-fill"
                    style={{ height: `${heightPercentage}%` }}
                    title={`${item.day}: ${rawScore}/10`}
                  />
                </div>

                {/* X-Axis Day Label */}
                <span className="mood-chart-card__day-label">{item.day}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MoodChart;
