const DEFAULT_BATTERY_LEVEL = 100;
const DEFAULT_DURATION_MINUTES = 30;
const MIN_BATTERY_LEVEL = 0;
const MAX_BATTERY_LEVEL = 100;

const validateEnergyLog = (battery, mood) => {
  if (battery === undefined || mood === undefined) {
    return { valid: false, message: "Missing current_battery or mood_score." };
  }
  const batteryNum = parseInt(battery, 10);
  const moodNum = parseInt(mood, 10);

  if (isNaN(batteryNum) || batteryNum < 0 || batteryNum > 100) {
    return {
      valid: false,
      message: "Battery must be an integer between 0 and 100.",
    };
  }
  if (isNaN(moodNum) || moodNum < 1 || moodNum > 100) {
    return {
      valid: false,
      message: "Mood score must be an integer between 1 and 10.",
    };
  }
  return { valid: true, batteryNum, moodNum };
};

export const calculateImpactPoints = (drainScore, durationMinutes) => {
  const score = Number(drainScore) || 0;
  const duration = Number(durationMinutes) || DEFAULT_DURATION_MINUTES;

  return Math.round(score * (duration / DEFAULT_DURATION_MINUTES));
};

export const calculateClampedBattery = (currentBattery, impactPoints) => {
  const parsedBattery = Number(currentBattery);
  const validBattery = Number.isNaN(parsedBattery)
    ? DEFAULT_BATTERY_LEVEL
    : parsedBattery;

  return Math.min(
    MAX_BATTERY_LEVEL,
    Math.max(MIN_BATTERY_LEVEL, validBattery + impactPoints),
  );
};

export { validateEnergyLog };
