import express from "express";
import { getLogs, insertEnergy } from "../controllers/log.controller.js";
import { clerkMiddleware } from "@clerk/express";
import { injectUser } from "../middleware/inject.js";
import { validateEnergyInsert } from "../middleware/validateInput.js";

const router = express.Router();

router.use(clerkMiddleware());
router.use(injectUser);

// 2. CREATE / UPDATE: Entire Daily Energy Log (Upsert)
router.post("/", validateEnergyInsert, insertEnergy);

export default router;
