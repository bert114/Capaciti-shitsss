import { clerkClient } from "@clerk/express";
import { getUserAccount } from "../utils/clerk.js";

export async function verigySigniture(req, res, next) {
  const authData = await req.auth(req);
  const userAccountFromClerk = await getUserAccount(authData);

  if (!userAccountFromClerk) {
    return res
      .status(401)
      .json({ error: "Unauthorized: No active Clerk session found." });
  }

  req.user = userAccountFromClerk;

  next();
}
