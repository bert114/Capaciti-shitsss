import { deleteUserSession } from "../services/session.js";
import { getUserRoleById } from "../services/user.js";
import { sendSuccess } from "../utils/response.js";
import {
  convertToken,
  findAndValidateSession,
  getToken,
} from "../utils/tokens.js";

const authorize = (requiredRole) => {
  return async (req, res, next) => {
    // Step 27: Retrieve session token from Authorization Header
    const sessionToken = getToken(req);

    console.log(sessionToken);

    // Steps 30-33: Find and validate session active status
    const sessionRecord = findAndValidateSession(
      sessionToken,
      req.user.role,
      requiredRole,
    );

    next();
  };
};

const injectUserRole = async (req, res, next) => {
  const sessionToken = getToken(req);

  const convertedUser = convertToken(sessionToken);

  const role = await getUserRoleById(convertedUser.userId);

  req.user = {
    role,
    token: sessionToken,
  };

  next();
};

const injectUser1 = async (req, res, next) => {
  const user = await convertToken(req.session);

  req.id = user.userId;

  next();
};

export { authorize, injectUserRole, injectUser1 };
