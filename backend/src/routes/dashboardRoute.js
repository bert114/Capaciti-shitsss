import { Router } from "express";
import {
  getDashboard,
  getUserLogs,
} from "../controllers/dashboard.controller.js";
import { clerkMiddleware } from "@clerk/express";
import { injectUser } from "../middleware/inject.js";

const router = Router();
router.use(clerkMiddleware());

router.get("/", injectUser, getUserLogs);
router.get("/dashboard", getDashboard);

export default router;
