import { query } from "../../../config/db.js";

export const logSocialInteraction = async ({
  userId,
  durationMinutes,
  category,
  customName,
  drainScore,
}) => {
  const insertSql = `
    INSERT INTO social_interactions (
      user_id, 
      duration_minutes, 
      relationship_category, 
      custom_name, 
      drain_score, 
      Date
    )
    VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP)
    RETURNING *;
  `;

  const duration = Number(durationMinutes) || DEFAULT_DURATION_MINUTES;
  const score = Number(drainScore) || 0;

  return query(insertSql, [userId, duration, category, customName, score]);
};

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

export const updateUserBattery = async (userId, newBattery) => {
  const updateSql = `
    UPDATE energy_logs 
    SET current_battery = $1 
    WHERE user_id = $2
  `;

  return query(updateSql, [newBattery, userId]);
};



export const checkDrainScore = async (userId) => {
  const sqlText = `
  SELECT *
FROM social_interactions
WHERE user_id = $1
  AND interaction_timestamp >= CURRENT_TIMESTAMP - INTERVAL '7 days'
ORDER BY interaction_timestamp DESC
`;

  const values = [userId];

const result = await query(sqlText, values);


return result.rows;

};
