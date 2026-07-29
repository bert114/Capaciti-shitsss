import { query } from "../../../config/db.js";

export const getRecentInteraction7days = async (userId) => {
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

export const insertInteraction = async ({
  userId,
  duration_minutes,
  relationship_category,
  custom_name,
  drain_score,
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

  const values = [
    userId,
    duration_minutes || 30,
    relationship_category,
    custom_name,
    drain_score || 0,
  ];

  const result = await query(insertSql, values);

  return result.rows[0];
};

export const getCurrentBurnoutStreak = async (userId) => {
  const queryText = `
    SELECT current_burnout_streak
    FROM users
    WHERE clerk_id = $1
  `;

  const { rows } = await query(queryText, [userId]);

  return rows[0]?.current_burnout_streak ?? 0;
};

export const updateBurnoutMetrics = async (userId, streak, risk) => {
  const queryText = `
    UPDATE users
    SET
      current_burnout_streak = $1,
      burnout_risk = $2,
      updated_at = CURRENT_DATE
    WHERE clerk_id = $3
    RETURNING
      current_burnout_streak,
      burnout_risk
  `;

  const values = [streak, risk, userId];

  const { rows } = await query(queryText, values);

  return rows[0];
};
