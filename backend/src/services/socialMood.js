import { query } from "../config/db.js";
import { buildChartDayMetric, getLast7Dates } from "../utils/socialMood.js";

const FETCH_WEEKLY_SOCIAL_MOODS_SQL = `
  SELECT 
    TO_CHAR(interaction_timestamp, 'FMDY') AS day_name,
    AVG(((drain_score + 5) / 10.0) * 9.0 + 1.0) AS normalized_score
  FROM social_interactions
  WHERE user_id = $1 
    AND interaction_timestamp >= CURRENT_DATE - INTERVAL '6 days'
  GROUP BY TO_CHAR(interaction_timestamp, 'FMDY');
`;

export const getWeeklySocialMoodData = async (userId) => {
  const { rows: interactionRecords } = await query(
    FETCH_WEEKLY_SOCIAL_MOODS_SQL,
    [userId],
  );

  const weeklyChartData = getLast7Dates().map((date) =>
    buildChartDayMetric(date, interactionRecords),
  );

  console.log(weeklyChartData);

  return weeklyChartData;
};
