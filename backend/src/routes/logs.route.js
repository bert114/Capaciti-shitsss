import { Router } from "express";
import {
  createLog,
  getAllLogs,
  getLogById,
  updateLog,
  deleteLog,
} from "../controllers/daily_log/logs.js";
import { validateLogInput } from "../middleware/validateInput.js";

const router = Router();

router.use(validateLogInput);
router.route("/").post(createLog).get(getAllLogs);

router.route("/:id").get(getLogById).put(updateLog).delete(deleteLog);

export default router;
