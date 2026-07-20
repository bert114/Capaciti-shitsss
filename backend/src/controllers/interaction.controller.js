import { query } from "../config/db.js";
import { sendError, sendSuccess } from "../utils/response.js";

export const inserInteraction = async (req, res) => {
  try {
    const clerkId =
      req.user.clerkId || req.auth?.userId || req.headers["x-user-id"];
    const {
      duration_minutes,
      relationship_category,
      custom_name,
      drain_score,
    } = req.body;
    const sql = `
      INSERT INTO social_interactions (user_id, duration_minutes, relationship_category, custom_name, drain_score, date)
      VALUES ($1, $2, $3, $4, $5, CURRENT_DATE)
      RETURNING *;
    `;
    const result = await query(sql, [
      clerkId,
      duration_minutes,
      relationship_category,
      custom_name,
      drain_score,
    ]);

    sendSuccess({
      message: "added a new interaction",
      res,
      result: result.rows[0],
      statusCode: 201,
      success: true,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ error: "Failed to log interaction.", message: error.message });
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
    res.status(500).json({ error: "Failed to delete interaction." });
  }
};
