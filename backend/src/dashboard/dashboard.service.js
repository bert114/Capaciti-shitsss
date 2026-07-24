import { query } from "../config/db.js";
import { sendError, throwCreateError } from "../utils/response.js";

export const getUserOverview = async id => {
  const userQuery = `
      SELECT 
        u.id, 
        u.clerk_id, 
        u.email, 
        u.created_at,
        e.current_battery,
        e.mood_score,
        e.log_date
      FROM users u
      LEFT JOIN energy_logs e ON u.clerk_id = e.user_id
      WHERE u.clerk_id = $1
      ORDER BY e.log_date DESC 
      LIMIT 1;
    `;

  const userResult = await query(userQuery, [id]);

  if (userResult.rows.length === 0) {
    throwCreateError("User profile not found.", 404);
  }

  const rawUserData = userResult.rows[0];

  const user = {
    id: rawUserData.id,
    id: rawUserData.clerk_id,
    email: rawUserData.email,
    createdAt: rawUserData.created_at,
  };

  const dailyOverview = {
    logDate: rawUserData.log_date || new Date().toISOString().split("T")[0],
    currentBattery: rawUserData.current_battery ?? 100,
    moodScore: rawUserData.mood_score ?? 5,
  };

  return { user, dailyOverview };
};

export const getDailySocialInteractions = async id => {
  const intelligenceQuery = `
      SELECT 
        COUNT(*) as total_interactions,
        COALESCE(SUM(duration_minutes), 0) as total_duration_minutes,
        COALESCE(AVG(drain_score), 0) as avg_drain_score,
        COALESCE(SUM(CASE WHEN drain_score <= -3 THEN 1 ELSE 0 END), 0) as high_drain_count
      FROM social_interactions
      WHERE user_id = $1 
        AND interaction_timestamp >= CURRENT_DATE;
    `;
  const intelligenceResult = await query(intelligenceQuery, [id]);
  const intel = intelligenceResult.rows[0];

  const dailyIntelligence = {
    totalInteractions: parseInt(intel.total_interactions, 10),
    totalDurationMinutes: parseInt(intel.total_duration_minutes, 10),
    avgDrainScore: parseFloat(parseFloat(intel.avg_drain_score).toFixed(2)),
    highDrainEventsCount: parseInt(intel.high_drain_count, 10),
  };

  return { dailyIntelligence };
};

export const getMoodHistory = async id => {
  const trendQuery = `
      SELECT 
        log_date, 
        current_battery, 
        mood_score 
      FROM energy_logs
      WHERE user_id = $1 
        AND log_date >= CURRENT_DATE - INTERVAL '7 days'
      ORDER BY log_date ASC;
    `;
  const trendResult = await query(trendQuery, [id]);
  const trendLogs = trendResult.rows;
};

export const getMoodAndEnergy = async id => {
  const trendQuery = `
      SELECT 
        log_date, 
        current_battery, 
        mood_score 
      FROM energy_logs
      WHERE user_id = $1 
        AND log_date >= CURRENT_DATE - INTERVAL '7 days'
      ORDER BY log_date ASC;
    `;
  const trendResult = await query(trendQuery, [id]);
  const trendLogs = trendResult.rows;

  // Calculate Mood Stability (Average & Standard Deviation proxy)
  let moodStability = {
    avgMood: 0,
    stabilityScore: "Stable", // Stable, Moderate, Volatile
    trend: [],
  };

  // Calculate Energy Flux (Battery Range & Average Drain)
  let energyFlux = {
    avgBattery: 0,
    minBattery: 0,
    maxBattery: 0,
    trend: [],
  };

  if (trendLogs.length > 0) {
    const moodScores = trendLogs.map(l => l.mood_score);
    const batteryScores = trendLogs.map(l => l.current_battery);

    const avgMood = moodScores.reduce((a, b) => a + b, 0) / moodScores.length;
    const avgBattery =
      batteryScores.reduce((a, b) => a + b, 0) / batteryScores.length;

    // Variance check for mood stability
    const moodVariance =
      moodScores.reduce((acc, val) => acc + Math.pow(val - avgMood, 2), 0) /
      moodScores.length;

    let stabilityLabel = "Stable";
    if (moodVariance > 4) stabilityLabel = "Volatile";
    else if (moodVariance > 1.5) stabilityLabel = "Moderate";

    moodStability = {
      avgMood: parseFloat(avgMood.toFixed(1)),
      stabilityScore: stabilityLabel,
      trend: trendLogs.map(l => ({ date: l.log_date, score: l.mood_score })),
    };

    energyFlux = {
      avgBattery: Math.round(avgBattery),
      minBattery: Math.min(...batteryScores),
      maxBattery: Math.max(...batteryScores),
      trend: trendLogs.map(l => ({
        date: l.log_date,
        battery: l.current_battery,
      })),
    };
  }
  return { energyFlux, moodStability };
};

export const checkRecentHighDrain = async (id, dailyOverview) => {
  const recentDrainQuery = `
      SELECT drain_score
      FROM social_interactions
      WHERE user_id = $1
      ORDER BY interaction_timestamp DESC
      LIMIT 5;
    `;
  const recentDrainResult = await query(recentDrainQuery, [id]);
  const recentDrains = recentDrainResult.rows;

  let consecutiveHighDrain = 0;
  for (const item of recentDrains) {
    if (item.drain_score <= -3) {
      consecutiveHighDrain++;
    } else {
      break; // Sequence broken
    }
  }

  // Dynamic Burnout Risk Percentage Calculation
  let riskPercentage = 15; // Base line baseline risk percentage

  // Add risk for consecutive high drains
  riskPercentage += consecutiveHighDrain * 25;

  // Add risk if battery is low
  if (dailyOverview.currentBattery < 30) riskPercentage += 30;
  else if (dailyOverview.currentBattery < 50) riskPercentage += 15;

  // Cap at 0-100%
  riskPercentage = Math.min(Math.max(riskPercentage, 0), 100);

  let riskLevel = "Green";
  if (riskPercentage >= 75) riskLevel = "Red";
  else if (riskPercentage >= 40) riskLevel = "Yellow";

  const burnoutRisk = {
    scorePercentage: riskPercentage,
    status: riskLevel,
    consecutiveHighDrainEvents: consecutiveHighDrain,
  };

  return { burnoutRisk };
};
