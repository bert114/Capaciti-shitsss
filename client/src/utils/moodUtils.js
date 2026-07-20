









export const normalizeToPercentage = (score) => {
  if (!score || score <= 1) return 0;
  if (score >= 10) return 100;
  return Math.round(((score - 1) / 9) * 100);
};







export const convertToDisplayScore = (score) => {
  if (!score) return "N/A";
  return score;
};







export const formatPercentageSign = (value) => {
  if (value > 0) return `+${value}%`;
  if (value < 0) return `${value}%`;
  return `${value}%`;
};








export const getMoodConfigByScore = (score) => {
  if (score >= 9) {
    return {
      emoji: "🤩",
      label: "Excellent",
      bgModifierClass: "bar-excellent", 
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
