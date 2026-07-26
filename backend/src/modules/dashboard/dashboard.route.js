import { Router } from "express";
import {
  getDashboard,
  getUserLogs,
  getWeeklySocialMood,
} from "../../controllers/dashboard.controller.js";
import { clerkMiddleware } from "@clerk/express";
import { injectUser } from "../../middleware/inject.js";
import { getEnergyFlux } from "../../controllers/analyticsController.js";
import { getDashboardData } from "./dashboard.controller.js";

const router = Router();
// router.use(clerkMiddleware());
// router.use(injectUser);

router.get("/", getDashboardData);

export default router;
