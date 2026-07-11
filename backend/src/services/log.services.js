import { query } from "../config/db.js";

export const createLogService = async (userId, obj) => {
  const { relationship_category, drain_score, duration_minutes, custom_name } =
    obj;

  const text = `
    INSERT INTO interaction_log (user_id, relationship_category, custom_name, duration_minutes, drain_score)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
  `;
  const result = await query(text, [
    userId,
    relationship_category,
    custom_name,
    duration_minutes,
    drain_score,
  ]);
  return result.rows[0];
};

export const getAllLogsService = async () => {
  const text = "SELECT * FROM interaction_log";
  const result = await query(text);
  return {
    rows: result.rows,
    count: result.rowCount,
  };
};

export const getLogByIdService = async (id) => {
  const text = "SELECT * FROM logs WHERE id = $1;";
  const result = await query(text, [id]);
  return result.rows[0] || null;
};

export const updateLogService = async (id, obj) => {
  console.log(id);
  const { relationship_category, drain_score, duration_minutes, custom_name } =
    obj;

  const text = `
    UPDATE interaction_log 
    SET relationship_category = $1 ,drain_score = $2, duration_minutes = $3, custom_name = $4
    WHERE id = $5
    RETURNING *;
  `;

  const result = await query(text, [
    relationship_category,
    drain_score,
    duration_minutes,
    custom_name,
    id,
  ]);

  console.log("resule", result.rows[0]);
  return result.rows[0] || null;
};

export const deleteLogService = async (id) => {
  const text = "DELETE FROM interaction_log WHERE id = $1 RETURNING *;";
  const result = await query(text, [id]);
  return result.rowCount > 0;
};
