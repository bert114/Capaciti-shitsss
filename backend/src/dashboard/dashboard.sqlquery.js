export const SQL_GET_WEEKLY_MOOD_LOGS = `
  SELECT
    log_date,
    mood_score
  FROM energy_logs
  WHERE user_id = $1
    AND log_date >= CURRENT_DATE - INTERVAL '7 days'
  ORDER BY log_date ASC;
`;

export const SQL_GET_DAILY_SOCIAL_DRAIN = `
  SELECT
    relationship_category,
    SUM(drain_score) AS score
  FROM social_interactions
  WHERE user_id = $1
    AND DATE = CURRENT_DATE
  GROUP BY relationship_category
  ORDER BY relationship_category;
`;
