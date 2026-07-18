import { clerkClient } from "@clerk/express";
import { getUserAccount } from "../utils/clerk.js";

export const injectUser = async (req, res, next) => {
  console.log("na hit");
  try {
    const auth = await req.auth(req);

    console.log(auth);

    console.log(auth);

    if (!auth || !auth.userId) {
      return res
        .status(401)
        .json({ error: "Unauthorized: No active Clerk session found." });
    }

    const userAccountFromClerk = await getUserAccount({ userId: auth.userId });

    req.user = userAccountFromClerk;

    next();
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};
