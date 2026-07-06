import { query } from "../config/db.js";
import { sendSuccess } from "../utils/response.js";

export const sessionManager = {
  invalidateSession: async (sessionToken) => {
    const result = await deleteUserSession();

    if (!result) {
      throw new Error("Session not found or already invalidated.");
    }

    return true;
  },
};

const deleteUserSession = async (id) => {
  console.log(id);
  const sql = `
        DELETE
        FROM sessions
        WHERE user_id = $1;
      `;

  const result = await query(sql, [id]);

  return result.rows[0] || null;
};

const saveToken = async ({ token, user_id, expiredAt }) => {
  const insertUserQuery = `
    INSERT INTO sessions (user_id, token, expires_at)
    VALUES ($1,$2,$3)
    RETURNING *;
    `;

  console.log(user_id);

  const values = [user_id, token, expiredAt];

  const { rows } = await query(insertUserQuery, values);
  return rows[0];
};

export { deleteUserSession, saveToken };
