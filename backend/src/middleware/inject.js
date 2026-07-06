import { clerkClient } from "@clerk/express";

export const injectUser = async (req, res, next) => {
  const authData = await req.auth(req);
  const user = await clerkClient.users.getUser(authData.userId);

  const { userId, sessionId } = authData;
  const { lastName, emailAddress, id } = user.externalAccounts[0];

  if (!userId) {
    console.log(" No userId found in req.auth");
    return res.status(401).json({
      error: "Unauthorized",
      debug: {
        hasAuth: !!req.auth,
        authKeys: req.auth ? Object.keys(req.auth) : [],
        hasAuthHeader: !!req.headers.authorization,
      },
    });
  }

  req.user = {
    userId,
    emailAddress,
    lastName,
  };

  next();
};
