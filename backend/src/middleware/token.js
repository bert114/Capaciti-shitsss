import { throwCreateError } from "../utils/response.js";
import { getToken } from "../utils/tokens.js";

function insertToken(req, res, next) {
  const session = getToken(req);

  !session ? throwCreateError("invalid token", 401) : null;

  req.session = session;

  next();
}

export { insertToken };
