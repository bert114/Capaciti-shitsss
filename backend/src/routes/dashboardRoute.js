import { Router } from "express";
import {
  getDashboard,
  getUserLogs,
  getWeeklySocialMood,
} from "../controllers/dashboard.controller.js";
import { clerkMiddleware } from "@clerk/express";
import { injectUser } from "../middleware/inject.js";

const router = Router();
router.use(clerkMiddleware());
router.use(injectUser);

router.get("/", injectUser, getUserLogs);
router.get("/dashboard", getDashboard);
router.get("/weeklyMood", getWeeklySocialMood);

export default router;
