import { query } from "../config/db.js";
import { buildChartDayMetric, getLast7Dates } from "../utils/socialMood.js";

export const getWeeklySocialMoodData = async (userId) => {
  const queryText = `
    SELECT 
      el.log_date AS date,
      el.mood_score,
      el.current_battery,
      COALESCE(AVG(si.drain_score), 0)::NUMERIC(3,2) AS avg_social_drain
    FROM energy_logs el
    LEFT JOIN social_interactions si ON 
      el.user_id = si.user_id 
      AND el.log_date = si.interaction_timestamp::DATE
    WHERE el.user_id = $1
      AND el.log_date >= CURRENT_DATE - INTERVAL '7 days'
    GROUP BY el.log_date, el.mood_score, el.current_battery
    ORDER BY el.log_date ASC;
  `;

  const values = [userId];
  const result = await query(queryText, values);

  return {
    success: true,
    data: result.rows,
  };
};
