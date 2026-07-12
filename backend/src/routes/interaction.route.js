import express from "express";
import { getLogs, insertEnergy } from "../controllers/log.controller.js";
import { clerkMiddleware } from "@clerk/express";
import { injectUser } from "../middleware/inject.js";
import {
  deleteInteraction,
  inserInteraction,
} from "../controllers/interaction.controller.js";

const router = express.Router();

router.use(clerkMiddleware());
router.use(injectUser);

router.post("/", inserInteraction);
router.delete("/:id", deleteInteraction);

export default router;
