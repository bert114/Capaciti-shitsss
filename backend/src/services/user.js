import { query } from "../config/db.js";
/**
 * Checks if a given email address already exists in the users database.
 * @param {string} email - The email address to check.
 * @returns {Promise<boolean>} True if the email exists, false otherwise.
 */

/**
 * Inserts a new user record into the database.
 * @param {Object} userDetails - The user details object.
 * @param {string} userDetails.email - The user's normalized email address.
 * @param {string} userDetails.hashedPassword - The securely hashed password.
 * @param {string} userDetails.role - The user's role (e.g., 'user', 'admin').
 * @returns {Promise<Object>} The newly created user record (excluding password is recommended in actual usage).
 */
export const createUserRecord = async ({ email, hashedPassword, role }) => {
  const insertUserQuery = `
    INSERT INTO users (email, password, role)
    VALUES ($1, $2, $3)
    RETURNING id, email, role;
  `;

  const values = [email.trim().toLowerCase(), hashedPassword, role];

  const { rows } = await query(insertUserQuery, values);
  return rows[0];
};

export const isEmailRegistered = async (email) => {
  if (!email || typeof email !== "string") {
    return false;
  }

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
    SELECT id, email, password 
    FROM users 
    WHERE email = $1;
  `;

  console.log(email);

  const result = await query(sql, [email.toLowerCase().trim()]);

  // If no user is found, rows array will be empty; return null instead of undefined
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
