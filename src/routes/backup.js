import express from "express";
import { authenticate, requirePerm } from "../middleware/auth.js";
import { getBackup, restoreBackup } from "../controllers/backupController.js";

const router = express.Router();

router.get("/", authenticate, requirePerm("backup"), getBackup);
router.post("/", authenticate, requirePerm("backup"), restoreBackup);

export default router;
