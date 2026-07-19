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
    // Catching PRD boundaries
    return {
      valid: false,
      message: "Mood score must be an integer between 1 and 10.",
    };
  }
  return { valid: true, batteryNum, moodNum };
};

export { validateEnergyLog };
