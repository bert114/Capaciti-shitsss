import { query } from "../config/db.js";
import { transformInteractionRowsToFlux } from "../services/energyFlux.js";

const fetchDailyInteractionAggregates = async (userId) => {
  const latestDateQuery = `
    SELECT DATE(interaction_timestamp) as latest_date
    FROM social_interactions
    WHERE user_id = $1
    ORDER BY interaction_timestamp DESC
    LIMIT 1
  `;
  const latestDateResult = await query(latestDateQuery, [userId]);

  // Guard clause: if the user has absolutely zero records, return the empty baseline state
  if (latestDateResult.rows.length === 0) {
    return createDefaultEnergyFluxState();
  }

  const targetDate = latestDateResult.rows[0].latest_date;

  // 2. Aggregate the sums specifically for that target active date
  const textSql = `
    SELECT relationship_category, SUM(drain_score) as total_score 
    FROM social_interactions 
    WHERE user_id = $1 AND DATE(interaction_timestamp) = $2::date
    GROUP BY relationship_category
  `;
  const result = await query(textSql, [userId, targetDate]);

  // 3. Transform database rows directly into the final payload format
  return result.rows;
};

export const getEnergyFlux = async (req, res) => {
  try {
    const userId = req.user?.clerkId;
    if (!userId) {
      return res
        .status(401)
        .json({ error: "Unauthorized: Missing user credentials" });
    }

    const rawRows = await fetchDailyInteractionAggregates(userId);
    const energyFlux = transformInteractionRowsToFlux(rawRows);

    return res.status(200).json({ energyFlux });
  } catch (error) {
    console.log("Failed to compute daily energy flux:", error);
    return res.status(500).json({ error: error });
  }
};
