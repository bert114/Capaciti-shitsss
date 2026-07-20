import { query } from "../config/db.js";
import {
  createDefaultEnergyFluxState,
  transformInteractionRowsToFlux,
} from "../services/energyFlux.js";

const fetchDailyInteractionAggregates = async (userId) => {
  const textSql = `
    SELECT 
      relationship_category,
      -- Calculate the average daily impact instead of an unbounded sum
      ROUND(AVG(5 - drain_score), 1) as total_score
      FROM social_interactions 
      WHERE user_id = $1 AND date = CURRENT_DATE
      GROUP BY relationship_category;
  `;

  const result = await query(textSql, [userId]);

  return result.rows;
};

export const getEnergyFlux = async (req, res) => {
  try {
    const userId = req.user.clerkId;

    // 1. Convert the 1-10 scale to a bidirectional scale (-4.5 to +4.5 per entry)
    // 10 becomes +4.5 (Good) | 1 becomes -4.5 (Drain)
    const result = await query(
      `SELECT 
          relationship_category, 
          SUM(drain_score - 5.5) as net_impact_score 
       FROM social_interactions 
       WHERE user_id = $1 AND DATE(date) = CURRENT_DATE
       GROUP BY relationship_category`,
      [userId],
    );

    const energyFlux = {
      workMeetings: { score: 0, tag: "Neutral" },
      friends: { score: 0, tag: "Neutral" },
      family: { score: 0, tag: "Neutral" },
      partner: { score: 0, tag: "Neutral" },
    };

    // Helper function to assign tags based on aggregate score thresholds
    const getTag = (score) => {
      if (score <= -4) return "High Drain";
      if (score >= 4) return "Life-Giving";
      return "Neutral";
    };

    // 3. Loop through database results and populate the object dynamically
    result.rows.forEach((row) => {
      // Round to whole numbers so your frontend gets exact integers like -4 or 4
      const score = Math.round(parseFloat(row.net_impact_score)) || 0;
      const tag = getTag(score);

      if (row.relationship_category === "Work") {
        energyFlux.workMeetings = { score, tag };
      } else if (row.relationship_category === "Friends") {
        energyFlux.friends = { score, tag };
      } else if (row.relationship_category === "Family") {
        energyFlux.family = { score, tag };
      } else if (row.relationship_category === "Partner") {
        energyFlux.partner = { score, tag };
      }
    });

    return res.status(200).json({ energyFlux });
  } catch (error) {
    console.log("Error calculating energy flux:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
