import express from "express";
import { authenticate, requirePerm } from "../middleware/auth.js";
import PriceLog from "../models/PriceLog.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = express.Router();

router.get("/", authenticate, requirePerm("limits"), asyncHandler(async (req, res) => {
    // Only fetch logs for the requested product (optional) or all
    const { product } = req.query;
    const filter = product ? { product } : {};

    // Sort by date/createdAt descending
    const logs = await PriceLog.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json({ logs });
}));

export default router;
