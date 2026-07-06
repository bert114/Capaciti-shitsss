import dotenv from "dotenv";
dotenv.config();

import pkg from "pg";

const { Pool } = pkg;

/**
 * Tests the database connection by running a simple query
 * @returns {Promise<boolean>} True if connected, false otherwise
 */
export const testConnection = async () => {
  try {
    // We request a single client from the pool to test the connection
    const client = await pool.connect();

    // Execute a simple query to ensure the DB is responsive
    const res = await client.query("SELECT NOW()");

    console.log("✅ DB Connection successful! Server time:", res.rows[0].now);

    // Crucial: Release the client back to the pool
    client.release();
    return true;
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    return false;
  }
};

// The pool will automatically use the DATABASE_URL from your environment variables
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Optional: Log when a new client connects to the database
pool.on("connect", () => {
  console.log("🔄 New DB client connected to pool");
});

/**
 * Reusable query helper function
 * @param {string} text - The SQL query string (e.g., 'SELECT * FROM users WHERE id = $1')
 * @param {Array} params - The array of parameters to safely inject into the query
 */
export const query = (text, params) => {
  return pool.query(text, params);
};

export default pool;
