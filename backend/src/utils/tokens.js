import { configDotenv } from "dotenv";
import jwt from "jsonwebtoken";
import { hasRequiredRole } from "./validate.js";
import { throwCreateError } from "./response.js";
import { getUserRoleById } from "../services/user.js";
configDotenv();

function generateAccessToken({ user_id, email }) {
  return jwt.sign({ user_id, email }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "1h",
  });
}

function generateRefreshToken(user) {
  return jwt.sign({ userId: user.id }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });
}

function getToken(req) {
  const authHeader = req.headers["authorization"];
  const sessionToken = authHeader?.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : null;

  if (!sessionToken) {
    return sendError(res, 401, "Unauthorized: No token provided"); 
  }

  return sessionToken;
}

export const convertToken = (token) => {
  const record = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

  return record;
};

function findAndValidateSession(token, userRole, requiredRole = "user") {
  const sessionRecord = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

  if (!sessionRecord) {
    return throwCreateError("Unauthorized: Session Expired / Invalid", 401); 
  }

  
  if (!hasRequiredRole(userRole, requiredRole)) {
    return throwCreateError("Forbidden: Access Denied", 403); 
  }

  return sessionRecord;
}

export {
  getToken,
  generateAccessToken,
  generateRefreshToken,
  findAndValidateSession,
};
