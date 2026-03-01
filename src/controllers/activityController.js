import ActivityLog from "../models/ActivityLog.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

export const getLogs = asyncHandler(async (req, res) => {
    const logs = await ActivityLog.find().sort({ timestamp: -1 }).limit(100);
    res.json({ logs });
});
