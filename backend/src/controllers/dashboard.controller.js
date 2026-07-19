import { query } from "../config/db.js";
import { getWeeklySocialMoodData } from "../services/socialMood.js";
import { formatWeeklyMood } from "../utils/socialMood.js";

export const getUserLogs = async (req, res) => {
  const clerkId = req.user.clerkId;

  try {
    // Fetch high-level summary for today
    const energyQuery = `
      SELECT id, current_battery, mood_score, log_date 
      FROM energy_logs 
      WHERE user_id = $1 AND log_date = CURRENT_DATE;
    `;
    const energyResult = await query(energyQuery, [clerkId]);

    // Fetch detailed interactions for today
    const interactionQuery = `
      SELECT id, duration_minutes, relationship_category, custom_name, drain_score, interaction_timestamp
      FROM social_interactions
      WHERE user_id = $1 AND interaction_timestamp::date = CURRENT_DATE
      ORDER BY interaction_timestamp DESC;
    `;
    const interactionResult = await query(interactionQuery, [clerkId]);

    res.json({
      energyLog: energyResult.rows[0] || null,
      interactions: interactionResult.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch logs." });
  }
};

export const getDashboard = async (req, res) => {
  const clerkId = req.user.clerkId;

  try {
    const energySql = `
      SELECT log_date, current_battery, mood_score 
      FROM energy_logs 
      WHERE user_id = $1 
      ORDER BY log_date DESC;
    `;

    const socialSql = `
      SELECT id, interaction_timestamp, duration_minutes, relationship_category, custom_name, drain_score 
      FROM social_interactions 
      WHERE user_id = $1 
      ORDER BY interaction_timestamp DESC;
    `;

    const [energyResult, socialResult] = await Promise.all([
      query(energySql, [clerkId]),
      query(socialSql, [clerkId]),
    ]);

    return res.status(200).json({
      success: true,
      energyLogs: energyResult.rows,
      socialInteractions: socialResult.rows,
    });
  } catch (error) {
    console.error("Failed to fetch user data:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getWeeklySocialMood = async (req, res) => {
  try {
    const userId = req.user.clerkId;

    const weeklyChartData = await getWeeklySocialMoodData(userId);
    const formatedWeek = formatWeeklyMood(weeklyChartData.data);

    return res.status(200).json(formatedWeek);
  } catch (error) {
    console.error("Error fetching weekly social mood metrics:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};
