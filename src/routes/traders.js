import express from "express";
import { authenticate, requirePerm } from "../middleware/auth.js";
import {
  getTraders,
  createTrader,
  updateTrader,
  deleteTrader,
  renameTrader,
} from "../controllers/traderController.js";

const router = express.Router();

router.get("/", authenticate, getTraders);
router.post("/", authenticate, requirePerm("add"), createTrader);
router.put("/:id", authenticate, requirePerm("edit"), updateTrader);
router.delete("/:id", authenticate, requirePerm("delete"), deleteTrader);
router.post("/rename", authenticate, requirePerm("edit"), renameTrader);

export default router;
