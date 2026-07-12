import { query } from "../config/db.js";

export const inserInteraction = async (req, res) => {
  console.log(req.body);
  const clerkId =
    req.user.clerkId || req.auth?.userId || req.headers["x-user-id"];
  const { duration_minutes, relationship_category, custom_name, drain_score } =
    req.body;

  try {
    const sql = `
      INSERT INTO social_interactions (user_id, duration_minutes, relationship_category, custom_name, drain_score)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `;
    const result = await query(sql, [
      clerkId,
      duration_minutes,
      relationship_category,
      custom_name,
      drain_score,
    ]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to log interaction." });
  }
};

export const deleteInteraction = async (req, res) => {
  const clerkId = req.user.clerkId || req.auth?.userId;
  const { id } = req.params;

  try {
    const sql = `DELETE FROM social_interactions WHERE id = $1 AND user_id = $2 RETURNING *;`;
    const result = await query(sql, [id, clerkId]);

    if (result.rowCount === 0) {
      return res
        .status(404)
        .json({ error: "Interaction not found or unauthorized." });
    }

    console.log(result.rows[0]);
    res.json({ success: true, deleted: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete interaction." });
  }
};
