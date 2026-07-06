import { createUserRecord, fetchUserByEmail } from "../services/user.js";
import { verifyPassword } from "../utils/hashPasswords.js";
import { throwCreateError } from "../utils/response.js";

export const verifyUser = async (req, res, next) => {
  const { id, emailAddress } = req.user;

  const user = await fetchUserByEmail(emailAddress);

  if (!user) {
    createUserRecord({
      email: emailAddress,
      hashedPassword: "from clerk",
      role: "user",
    });

    req.user = user;

    next();

    return;
  }

  // if (!(await verifyPassword("sijisjisjij", user.password))) {
  //   throwCreateError("Unauthorized", 401);
  // }

  // if this is from clerk google dont check password

  req.user = user;

  next();
};
