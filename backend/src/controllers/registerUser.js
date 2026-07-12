import { query } from "../config/db.js";
import { createUserRecord, isEmailRegistered } from "../services/user.js";
import catchAsync from "../utils/asyncFunction.js";
import { sendSuccess, throwCreateError } from "../utils/response.js";

export const ensureUserSynced = async (req, res, next) => {
  try {
    const { clerkId, email } = req.body;

    await query(
      `
      INSERT INTO users (clerk_id, email, updated_at)
      VALUES ($1, $2, NOW())
      ON CONFLICT (clerk_id) DO UPDATE SET updated_at = NOW();
    `,
      [clerkId, email],
    );

    return res.status(200).json("succ");
  } catch (error) {
    console.log(error.message);
    res
      .status(500)
      .json({ error: "Failed to automatically sync user profile" });
  }
};
