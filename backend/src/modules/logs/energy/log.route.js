import express from "express";
import { clerkMiddleware } from "@clerk/express";

import {
  deleteEnergyLog,
  getAllEnergyLogs,
  getEnergyLogByDate,
  patchEnergyLog,
  upsertEnergyLog,
} from "./log.controller.js";
import { injectUser } from "../../../middleware/inject.js";

const router = express.Router();

router.use(clerkMiddleware());
router.use(injectUser);
router.post("/", upsertEnergyLog);
router.get("/", getAllEnergyLogs);
router.get("/:date", getEnergyLogByDate);
router.patch("/:date", patchEnergyLog);
router.delete("/:date", deleteEnergyLog);

export default router;
