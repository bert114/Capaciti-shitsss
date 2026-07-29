const RECENT_INTERACTIONS_QUERY = `
  SELECT *
  FROM social_interactions
  WHERE user_id = $1
    AND interaction_timestamp >= CURRENT_TIMESTAMP - $2::interval
  ORDER BY interaction_timestamp DESC
`;

export { RECENT_INTERACTIONS_QUERY };
