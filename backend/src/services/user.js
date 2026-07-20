import { query } from "../config/db.js";














export const createUserRecord = async (user) => {
  const { email, clerkId } = user;
  const insertUserQuery = `
    INSERT INTO users (user_id, email, role)
    VALUES ($1, $2, $3)
    RETURNING id, email, role;
  `;

  const values = [clerkId, email, "user"];

  const { rows } = await query(insertUserQuery, values);
  return rows[0];
};

export const isEmailRegistered = async (user) => {
  const { email } = user;

  const checkEmailQuery = `
  SELECT EXISTS (
    SELECT 1 
    FROM users 
    WHERE email = $1
    ) AS "isExisting";
`;

  const normalizedEmail = email.trim().toLowerCase();

  const { rows } = await query(checkEmailQuery, [normalizedEmail]);
  return rows[0]?.isExisting ?? false;
};

export const fetchUserByEmail = async (email) => {
  const sql = `
    SELECT * 
    FROM users 
    WHERE email = $1;
  `;

  console.log(email);

  const result = await query(sql, [email.toLowerCase().trim()]);

  return result.rows[0] || null;
};

export const getUserRoleById = async (id) => {
  const sql = `
    SELECT role 
    FROM users 
    WHERE id = $1;
  `;

  const result = await query(sql, [id]);

  return result.rows[0].role || null;
};
