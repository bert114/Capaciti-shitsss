import express from "express";
import { clerkMiddleware } from "@clerk/express";
import { injectUser } from "../middleware/inject.js";
import { validateEnergyInsert } from "../middleware/validateInput.js";
import {
  deleteEnergyLog,
  getAllEnergyLogs,
  getEnergyLogByDate,
  patchEnergyLog,
  upsertEnergyLog,
} from "../controllers/log.controller.js";

const router = express.Router();

// router.use(clerkMiddleware());
// router.use(injectUser);

router.post("/", upsertEnergyLog);
router.get("/", getAllEnergyLogs);
router.get("/:date", getEnergyLogByDate);
router.patch("/:date", patchEnergyLog);
router.delete("/:date", deleteEnergyLog);

export default router;
