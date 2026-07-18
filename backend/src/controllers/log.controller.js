import { query } from "../config/db.js";

export const insertEnergy = async (req, res) => {
  const clerkId = req.user?.clerkId || req.user?.userId;
  const { current_battery, mood_score } = req.body;

  try {
    const sql = `
      INSERT INTO energy_logs (user_id, log_date, current_battery, mood_score)
      VALUES ($1, CURRENT_DATE, $2, $3)
      ON CONFLICT (user_id, log_date)
      DO UPDATE SET current_battery = EXCLUDED.current_battery, mood_score = EXCLUDED.mood_score
      RETURNING *;
    `;

    const result = await query(sql, [clerkId, current_battery, mood_score]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save energy log." });
  }
};

export const getLogs = async (req, res) => {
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
