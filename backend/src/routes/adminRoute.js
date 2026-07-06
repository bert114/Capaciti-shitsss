import { Router } from "express";
import { getDashboardMetrics } from "../controllers/admin/admin.controller.js";
import { authorize, injectUserRole } from "../middleware/authMiddleware.js";
import { verifyUser } from "../middleware/user.js";

const router = Router();

router.get(
  "/dashboard",
  injectUserRole,
  authorize("user"),
  getDashboardMetrics,
);

export default router;
