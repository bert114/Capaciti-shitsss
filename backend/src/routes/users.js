import { Router } from "express";
import { verifyUser } from "../middleware/user.js";
import { ensureUserSynced } from "../controllers/registerUser.js";
import { getToken } from "../utils/tokens.js";
import { insertToken } from "../middleware/token.js";
import { injectUser1 } from "../middleware/authMiddleware.js";
import { injectUser } from "../middleware/inject.js";
import { clerkMiddleware } from "@clerk/express";

const app = Router();

app.use(clerkMiddleware());

app.post("/", ensureUserSynced);

export default app;
