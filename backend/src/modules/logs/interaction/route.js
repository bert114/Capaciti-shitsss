import express from "express";
import {
  inserInteraction,
  getAllInteractions,
  getInteractionById,
  updateInteraction,
  deleteInteraction,
} from "./controller.js";
import { clerkMiddleware } from "@clerk/express";
import { injectUser } from "../../../middleware/inject.js";

const router = express.Router();

router.use(clerkMiddleware());
router.use(injectUser);

router.post("/", inserInteraction); // Create
router.get("/", getAllInteractions); // Read All
router.get("/:id", getInteractionById); // Read One
router.patch("/:id", updateInteraction); // Update
router.delete("/:id", deleteInteraction); // Delete

export default router;
