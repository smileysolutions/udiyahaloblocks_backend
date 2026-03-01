import express from "express";
import { authenticate, requireRole } from "../middleware/auth.js";
import { getLogs } from "../controllers/activityController.js";

const router = express.Router();

// Technical Team and Owners can view logs
router.get("/", authenticate, requireRole(["Technical Team", "Owner"]), getLogs);

export default router;
