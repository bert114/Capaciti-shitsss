// moodUtils.js

/**
 * Normalizes a mood score (1 to 10) into a percentage (0% to 100%) for CSS height properties.
 * Formula: ((score - min) / (max - min)) * 100
 * Ensures that a score of 1 doesn't look floating, and 0 maps safely to 0%.
 *
 * @param {number} score - The mood score from 1 to 10.
 * @returns {number} The height percentage.
 */
export const normalizeToPercentage = (score) => {
  if (!score || score <= 1) return 0;
  if (score >= 10) return 100;
  return Math.round(((score - 1) / 9) * 100);
};

/**
 * Formats or converts the raw score value into a user-facing string display.
 *
 * @param {number} score - Raw integer score.
 * @returns {string|number} Formatted output text.
 */
export const convertToDisplayScore = (score) => {
  if (!score) return "N/A";
  return score;
};

/**
 * Formats baseline numbers into strings displaying explicit signs (e.g., +22% or -5%).
 *
 * @param {number} value - The positive or negative percentage difference value.
 * @returns {string} Formatted string with sign.
 */
export const formatPercentageSign = (value) => {
  if (value > 0) return `+${value}%`;
  if (value < 0) return `${value}%`;
  return `${value}%`;
};

/**
 * Configuration mapping profiles that attach human-readable labels, emojis,
 * and background color modifier classes to your chart columns based on the current score.
 *
 * @param {number} score - Current calculated mood score.
 * @returns {Object} Config object containing emoji, label, and tailwind/css utility class.
 */
export const getMoodConfigByScore = (score) => {
  if (score >= 9) {
    return {
      emoji: "🤩",
      label: "Excellent",
      bgModifierClass: "bar-excellent", // Match your Aura Green or vibrant theme classes here
    };
  }
  if (score >= 7) {
    return {
      emoji: "😊",
      label: "Good",
      bgModifierClass: "bar-good",
    };
  }
  if (score >= 5) {
    return {
      emoji: "😐",
      label: "Neutral",
      bgModifierClass: "bar-neutral",
    };
  }
  if (score >= 3) {
    return {
      emoji: "😔",
      label: "Low Energy",
      bgModifierClass: "bar-low",
    };
  }
  return {
    emoji: "😭",
    label: "Drained",
    bgModifierClass: "bar-drained",
  };
};
