import { query } from "../../../config/db.js";
import {
  calculateClampedBattery,
  calculateImpactPoints,
} from "../../../helper/energy.js";
import { sendSuccess } from "../../../utils/response.js";
import { getLast7Dates } from "../../../utils/socialMood.js";
import {
  checkDrainScore,
  fetchCurrentBattery,
  logSocialInteraction,
  updateUserBattery,
} from "./service.js";

// // ==========================================
// export const inserInteraction = async (req, res) => {
//   try {
//     const clerkId =
//       "user_3FtWQ8YmqSNlhmtiEhzlRn8BUC4" ||
//       req.user?.clerkId ||
//       req.auth?.userId;
//     const {
//       duration_minutes,
//       relationship_category,
//       custom_name,
//       drain_score,
//     } = req.body;

//     const sql = `
//       INSERT INTO social_interactions (user_id, duration_minutes, relationship_category, custom_name, drain_score, Date)
//       VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP)
//       RETURNING *;
//     `;
//     const result = await query(sql, [
//       clerkId,
//       duration_minutes,
//       relationship_category,
//       custom_name,
//       drain_score,
//     ]);

//     console.log(result.rows);

//     sendSuccess({
//       message: "added a new interaction",
//       res,
//       result: result.rows[0],
//       statusCode: 201,
//       success: true,
//     });
//   } catch (error) {
//     console.log(error.message);
//     return res
//       .status(500)
//       .json({ error: "Failed to log interaction.", message: error.message });
//   }
// };

export const inserInteraction = async (req, res) => {
  try {
    const userId = req.user?.clerkId || req.auth?.userId;
    
    const {
      duration_minutes: durationMinutes,
      relationship_category: relationshipCategory,
      custom_name: customName,
      drain_score: drainScore,
    } = req.body;
    
    
    const result = await checkDrainScore(userId);
    
    console.log("check", result);
    











    const impactPoints = calculateImpactPoints(drainScore, durationMinutes);

    await logSocialInteraction({
      userId,
      durationMinutes,
      category: relationshipCategory,
      customName,
      drainScore,
    });

    const currentBattery = await fetchCurrentBattery(userId);
    const updatedBattery = calculateClampedBattery(
      currentBattery,
      impactPoints,
    );

    await updateUserBattery(userId, updatedBattery);

    return sendSuccess({
      res,
      statusCode: 201,
      success: true,
      message: "Interaction logged and battery updated successfully",
      result: {
        newBattery: updatedBattery,
        impactPoints,
      },
    });
  } catch (error) {
    console.log("Error logging interaction:", error.message);

    return res.status(500).json({
      success: false,
      error: "Failed to log interaction and update battery.",
      message: error.message,
    });
  }
};

// ==========================================
// READ: Get all interactions for the user
// ==========================================
export const getAllInteractions = async (req, res) => {
  const clerkId =
    "user_3FtWQ8YmqSNlhmtiEhzlRn8BUC4" ||
    req.user?.clerkId ||
    req.auth?.userId ||
    req.headers["x-user-id"];

  try {
    const sql = `
      SELECT * FROM social_interactions 
      WHERE user_id = $1 
      ORDER BY interaction_timestamp DESC;
    `;
    const result = await query(sql, [clerkId]);

    sendSuccess({
      message: "Retrieved all interactions successfully",
      res,
      result: result.rows,
      statusCode: 200,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to retrieve interactions.",
      message: error.message,
    });
  }
};

// ==========================================
// READ: Get a single interaction by ID
// ==========================================
export const getInteractionById = async (req, res) => {
  const clerkId =
    req.user?.clerkId || req.auth?.userId || req.headers["x-user-id"];
  const { id } = req.params;

  try {
    const sql = `
      SELECT * FROM social_interactions 
      WHERE id = $1 AND user_id = $2;
    `;
    const result = await query(sql, [id, clerkId]);

    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ error: "Interaction not found or unauthorized." });
    }

    sendSuccess({
      message: "Retrieved interaction successfully",
      res,
      result: result.rows[0],
      statusCode: 200,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to retrieve interaction.",
      message: error.message,
    });
  }
};

// ==========================================
// UPDATE: Edit/Patch an existing interaction
// ==========================================
export const updateInteraction = async (req, res) => {
  const clerkId =
    req.user?.clerkId || req.auth?.userId || req.headers["x-user-id"];
  const { id } = req.params;
  const { duration_minutes, relationship_category, custom_name, drain_score } =
    req.body;

  try {
    // Dynamically build the update query based on provided fields
    let counter = 3;
    const updates = [];
    const values = [id, clerkId];

    if (duration_minutes !== undefined) {
      updates.push(`duration_minutes = $${counter++}`);
      values.push(duration_minutes);
    }
    if (relationship_category !== undefined) {
      updates.push(`relationship_category = $${counter++}`);
      values.push(relationship_category);
    }
    if (custom_name !== undefined) {
      updates.push(`custom_name = $${counter++}`);
      values.push(custom_name);
    }
    if (drain_score !== undefined) {
      updates.push(`drain_score = $${counter++}`);
      values.push(drain_score);
    }

    if (updates.length === 0) {
      return res
        .status(400)
        .json({ error: "Provide at least one field to update." });
    }

    const sql = `
      UPDATE social_interactions 
      SET ${updates.join(", ")} 
      WHERE id = $1 AND user_id = $2 
      RETURNING *;
    `;

    const result = await query(sql, values);

    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ error: "Interaction not found or unauthorized to update." });
    }

    sendSuccess({
      message: "Updated interaction successfully",
      res,
      result: result.rows[0],
      statusCode: 200,
      success: true,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ error: "Failed to update interaction.", message: error.message });
  }
};

// ==========================================
// DELETE: Remove an interaction
// ==========================================
export const deleteInteraction = async (req, res) => {
  const clerkId = req.user?.clerkId || req.auth?.userId;
  const { id } = req.params;

  try {
    const sql = `DELETE FROM social_interactions WHERE id = $1 AND user_id = $2 RETURNING *;`;
    const result = await query(sql, [id, clerkId]);

    if (result.rowCount === 0) {
      return res
        .status(404)
        .json({ error: "Interaction not found or unauthorized." });
    }

    res.json({ success: true, deleted: result.rows[0] });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to delete interaction.", message: err.message });
  }
};
