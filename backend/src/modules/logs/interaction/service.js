import { query } from "../../../config/db.js";
import {
  calculateClampedBattery,
  calculateImpactPoints,
} from "../../../helper/energy.js";
import {
  getCurrentBurnoutStreak,
  insertInteraction,
  updateBurnoutMetrics,
} from "./models.js";
import { RECENT_INTERACTIONS_QUERY } from "./query.js";

export const fetchCurrentBattery = async (userId) => {
  const fetchSql = `
    SELECT current_battery 
    FROM energy_logs 
    WHERE user_id = $1 
    ORDER BY id DESC 
    LIMIT 1
  `;

  const result = await query(fetchSql, [userId]);

  if (result.rows.length === 0) {
    return DEFAULT_BATTERY_LEVEL;
  }

  return result.rows[0].current_battery;
};

export const insertAndApplyChanges = async (data) => {
  const {
    duration_minutes,
    relationship_category,
    custom_name,
    drain_score,
    userId,
  } = data;

  const result = await insertInteraction({
    userId,
    duration_minutes,
    relationship_category,
    custom_name,
    drain_score,
  });

  const newBattery = await processBattery(
    userId,
    result.drain_score,
    result.duration_minutes,
  );

  const burnoutState = await processBurnout(userId, result.drain_score);

  await updateUserBattery(userId, newBattery);
  await await updateBurnoutMetrics(
    userId,
    burnoutState.streak,
    burnoutState.risk,
  );

  return {
    message: "interaction inserted energy has changes",
    newBattery,
  };
};

export const updateUserBattery = async (userId, newBattery) => {
  const updateSql = `
    UPDATE energy_logs 
    SET current_battery = $1 
    WHERE user_id = $2
  `;

  return query(updateSql, [newBattery, userId]);
};

export const fetchRecentSocialInteractions = async (userId, days = 7) => {
  const queryParams = [userId, `${days} days`];

  const { rows } = await query(RECENT_INTERACTIONS_QUERY, queryParams);

  return rows;
};

export const saveInteraction = async (userId, days = 7) => {
  const queryParams = [userId, `${days} days`];

  const { rows } = await query(RECENT_INTERACTIONS_QUERY, queryParams);

  return rows;
};

// battery
export const processBattery = async (userId, score, min) => {
  const currentBattery = await fetchCurrentBattery(userId);
  const impactPoints = calculateImpactPoints(score, min);

  return calculateClampedBattery(currentBattery, impactPoints);
};

// burnout
export const processBurnout = async (userId, drainScore) => {
  const currentStreak = await getCurrentBurnoutStreak(userId);

  const streak = drainScore <= -3 ? currentStreak + 1 : 0;

  let risk = "LOW";

  if (streak >= 3) {
    risk = "HIGH";
  } else if (streak >= 1) {
    risk = "MEDIUM";
  }

  return {
    streak,
    risk,
    showRecoveryPrompt: drainScore <= -3,
  };
};
