import { Router } from "express";
import {
  getDashboard,
  getUserLogs,
  getWeeklySocialMood,
} from "../controllers/dashboard.controller.js";
import { clerkMiddleware } from "@clerk/express";
import { injectUser } from "../middleware/inject.js";
import { getEnergyFlux } from "../controllers/analyticsController.js";

const router = Router();
router.use(clerkMiddleware());
router.use(injectUser);

router.get("/", injectUser, getUserLogs);
router.get("/dashboard", getDashboard);
router.get("/weeklyMood", getWeeklySocialMood);
router.get("/energyFlux", getEnergyFlux);

export default router;
