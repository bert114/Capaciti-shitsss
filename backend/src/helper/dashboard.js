import { formatMoodTrend } from "../utils/dashboard.utils.js";

const getStabilityLabel = (variance) => {
  if (variance > 4) return "Volatile";
  if (variance > 1.5) return "Moderate";
  return "Stable";
};

const getEnergyTag = (score) => {
  if (score >= 5) return "Life-Giving";
  if (score <= -5) return "High Drain";
  return "Neutral";
};

export const calculateMoodStability = (trendLogs) => {
  if (!trendLogs || trendLogs.length === 0) {
    return {
      avgMood: 0,
      stabilityScore: "Stable",
      trend: [],
    };
  }

  const moodScores = trendLogs.map((log) => log.mood_score);
  const totalScore = moodScores.reduce((sum, score) => sum + score, 0);
  const avgMood = totalScore / moodScores.length;

  const totalVariance = moodScores.reduce(
    (acc, score) => acc + Math.pow(score - avgMood, 2),
    0,
  );
  const moodVariance = totalVariance / moodScores.length;

  return {
    avgMood: Number(avgMood.toFixed(1)),
    stabilityScore: getStabilityLabel(moodVariance),
    trend: formatMoodTrend(trendLogs),
  };
};

export const transformEnergyFlux = (socialRows = []) => {
  const trend = socialRows.map((row) => {
    const score = Number(row.score);

    // Explicitly add '+' if it's positive, or leave it alone if it's negative/zero
    const formattedScore = score > 0 ? `+${score}` : `${score}`;

    return {
      relationship: row.relationship_category,
      score, // Keep the raw number here if you need it for calculations or color coding
      displayScore: formattedScore, // Use this string for your UI text!
      tag: getEnergyTag(score),
    };
  });

  console.log(trend);

  if (!trend.length > 0) return false;

  return { trend };
};
