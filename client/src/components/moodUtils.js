const MAX_MOOD_SCORE = 10;

const MOOD_THRESHOLDS = [
  {
    minScore: 9,
    emoji: "🤩",
    label: "Excellent",
    bgModifierClass: "bar-excellent",
  },
  { minScore: 7, emoji: "😊", label: "Great", bgModifierClass: "bar-great" },
  { minScore: 5, emoji: "😐", label: "Good", bgModifierClass: "bar-good" },
  { minScore: 0, emoji: "😔", label: "Low", bgModifierClass: "bar-low" },
];

export const normalizeToPercentage = (score) => (score / MAX_MOOD_SCORE) * 100;
export const convertToDisplayScore = (score) => score * 10;
export const formatPercentageSign = (value) =>
  value >= 0 ? `+${value}%` : `${value}%`;

export const getMoodConfigByScore = (score) => {
  return (
    MOOD_THRESHOLDS.find((t) => score >= t.minScore) ||
    MOOD_THRESHOLDS[MOOD_THRESHOLDS.length - 1]
  );
};
