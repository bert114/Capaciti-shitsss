export const defaultOverview = {
  logDate: new Date().toISOString().split("T")[0],
  currentBattery: 100,
  moodScore: 5,
};

export const defaultIntelligence = {
  totalInteractions: 0,
  totalDurationMinutes: 0,
  avgDrainScore: 0,
  highDrainEventsCount: 0,
};

export const defaultMoodStability = {
  avgMood: 5,
  stabilityScore: "Stable",
  trend: [],
};

export const defaultEnergyFlux = {
  avgBattery: 100,
  minBattery: 100,
  maxBattery: 100,
  trend: [
    {
      workMeetings: { score: 0, tag: "No Data" },
      friends: { score: 0, tag: "No Data" },
      family: { score: 0, tag: "No Data" },
      partner: { score: 0, tag: "No Data" },
    },
  ],
};

export const defaultBurnoutRisk = {
  scorePercentage: 0,
  status: "Green",
  consecutiveHighDrainEvents: 0,
};

export const defaultTip =
  "Welcome to Aura! Start logging your interactions and energy levels to receive personalized insights.";
