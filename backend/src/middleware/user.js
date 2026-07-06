import { createUserRecord, fetchUserByEmail } from "../services/user.js";
import { verifyPassword } from "../utils/hashPasswords.js";
import { throwCreateError } from "../utils/response.js";

export const verifyUser = async (req, res, next) => {
  const { userId, emailAddress } = req.user;

  let dbUser;

  dbUser = await fetchUserByEmail(emailAddress);

  if (!dbUser) {
    dbUser = await createUserRecord({
      email: emailAddress,
      user_id: userId,
      role: "user",
    });
  }

  req.dbUser = dbUser;

  next();
};
