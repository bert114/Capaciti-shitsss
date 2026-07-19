import { query } from "../config/db.js";
import { validateEnergyLog } from "../helper/energy.js";
import { getLocalYYYYMMDD } from "../utils/socialMood.js";

// @desc    Create or Update (Upsert) Daily Log
// @route   POST /api/v1/logs/energy
export const upsertEnergyLog = async (req, res, next) => {
  const userId = req.user.clerkId;
  const { current_battery, mood_score, log_date } = req.body;

  // Default to today's date if not provided (YYYY-MM-DD format)
  const targetDate = log_date || getLocalYYYYMMDD();

  const validation = validateEnergyLog(current_battery, mood_score);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.message });
  }

  try {
    const queryText = `
            INSERT INTO energy_logs (user_id, log_date, current_battery, mood_score)
            VALUES ($1, $2, $3, $4)
            ON CONFLICT (user_id, log_date) 
            DO UPDATE SET current_battery = EXCLUDED.current_battery, mood_score = EXCLUDED.mood_score
            RETURNING *;
        `;
    const values = [
      userId,
      targetDate,
      validation.batteryNum,
      validation.moodNum,
    ];

    const result = await query(queryText, values);
    return res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.log(error.message);
    next(error);
  }
};

// @desc    Get All Logs for Authenticated User
// @route   GET /api/v1/logs/energy
export const getAllEnergyLogs = async (req, res, next) => {
  const userId = req.user.id;

  try {
    const queryText = `
            SELECT id, log_date, current_battery, mood_score 
            FROM energy_logs 
            WHERE user_id = $1 
            ORDER BY log_date DESC;
        `;
    const values = [userId];

    const result = await query(queryText, values);
    return res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Single Log By Date
// @route   GET /api/v1/logs/energy/:date
export const getEnergyLogByDate = async (req, res, next) => {
  const userId = req.user.clerkId;
  const { date } = req.params; // Expects 'YYYY-MM-DD'

  try {
    const queryText = `
            SELECT id, log_date, current_battery, mood_score 
            FROM energy_logs 
            WHERE user_id = $1 AND log_date = $2;
        `;
    const values = [userId, date];

    const result = await query(queryText, values);

    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ error: `Log entry not found for date: ${date}` });
    }

    return res.status(200).json({ success: true, result: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

// @desc    Patch Single Metric
// @route   PATCH /api/v1/logs/energy/:date
export const patchEnergyLog = async (req, res, next) => {
  const userId = req.user.id;
  const { date } = req.params;
  const { current_battery, mood_score } = req.body;

  if (current_battery === undefined && mood_score === undefined) {
    return res.status(400).json({
      error: "Provide either current_battery or mood_score to update.",
    });
  }

  try {
    // Build dynamic patch query safely
    let counter = 3;
    const updates = [];
    const values = [userId, date];

    if (current_battery !== undefined) {
      const batteryNum = parseInt(current_battery, 10);
      if (isNaN(batteryNum) || batteryNum < 0 || batteryNum > 100) {
        return res
          .status(400)
          .json({ error: "Battery must be between 0 and 100." });
      }
      updates.push(`current_battery = $${counter++}`);
      values.push(batteryNum);
    }

    if (mood_score !== undefined) {
      const moodNum = parseInt(mood_score, 10);
      if (isNaN(moodNum) || moodNum < 1 || moodNum > 10) {
        return res
          .status(400)
          .json({ error: "Mood score must be between 1 and 10." });
      }
      updates.push(`mood_score = $${counter++}`);
      values.push(moodNum);
    }

    const queryText = `
            UPDATE energy_logs 
            SET ${updates.join(", ")} 
            WHERE user_id = $1 AND log_date = $2 
            RETURNING *;
        `;

    const result = await query(queryText, values);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Log entry not found to update." });
    }

    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove Log Entry
// @route   DELETE /api/v1/logs/energy/:date
export const deleteEnergyLog = async (req, res, next) => {
  const userId = req.user.id;
  const { date } = req.params;

  try {
    const queryText = `
            DELETE FROM energy_logs 
            WHERE user_id = $1 AND log_date = $2 
            RETURNING id;
        `;
    const values = [userId, date];

    const result = await query(queryText, values);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Log entry not found to delete." });
    }

    return res.status(200).json({
      success: true,
      message: `Log entry for ${date} successfully deleted.`,
    });
  } catch (error) {
    next(error);
  }
};
