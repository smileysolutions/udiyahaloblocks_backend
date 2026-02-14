import express from "express";
import { authenticate, requireRole } from "../middleware/auth.js";
import { getLogs } from "../controllers/activityController.js";

const router = express.Router();

// Only Technical Team (Developer) can view logs
router.get("/", authenticate, requireRole(["Technical Team"]), getLogs);

export default router;
