import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

/**
 * Hashes a plain text password.
 * @param {string} password - The plain text password to hash.
 * @returns {Promise<string>} The hashed password.
 */

export const hashPassword = async (password) => {
  // OPTIMIZATION: Removed redundant 'await'.
  // Returning the promise directly works flawlessly and keeps it concise.
  return bcrypt.hash(password, SALT_ROUNDS);
};

/**
 * Compares a plain text password with a hashed password.
 * @param {string} password - The plain text password.
 * @param {string} hashedPassword - The stored hashed password.
 * @returns {Promise<boolean>} True if they match, false otherwise.
 */

export const verifyPassword = async (password, hashedPassword) => {
  // OPTIMIZATION: Removed redundant 'await' here as well.
  return bcrypt.compare(password, hashedPassword);
};
