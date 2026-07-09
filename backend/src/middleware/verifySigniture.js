import { clerkClient } from "@clerk/express";
import { getUserAccount } from "../utils/clerk.js";

export async function verigySigniture(req, res, next) {
  const auth = await req.auth(req);

  if (!auth || !auth.userId) {
    return res
      .status(401)
      .json({ error: "Unauthorized: No active Clerk session found." });
  }

  const userAccountFromClerk = await getUserAccount({ userId: auth.userId });

  // 3. Attach the clean output to the request
  req.user = userAccountFromClerk;

  console.log("taninga", userAccountFromClerk);

  next();
}
