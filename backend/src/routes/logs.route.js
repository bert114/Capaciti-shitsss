import { Router } from "express";
import {
  createLog,
  getAllLogs,
  getLogById,
  updateLog,
  deleteLog,
} from "../controllers/daily_log/logs.js";
import { validateLogInput } from "../middleware/validateInput.js";
import { clerkMiddleware } from "@clerk/express";
import { verigySigniture } from "../middleware/verifySigniture.js";

const router = Router();

router.use(clerkMiddleware());
router.use(verigySigniture);

router.route("/").post(validateLogInput, createLog).get(getAllLogs);

router.route("/:id").get(getLogById).put(updateLog).delete(deleteLog);

export default router;
