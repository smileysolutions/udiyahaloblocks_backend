import ActivityLog from "../models/ActivityLog.js";

export const logActivity = async (req, action, details = {}) => {
    try {
        const user = req.user ? req.user.username : "Anonymous";
        const role = req.user ? req.user.role : "Guest";
        const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;

        await ActivityLog.create({
            user,
            role,
            action,
            details,
            ip,
        });
    } catch (error) {
        console.error("Failed to log activity:", error);
        // Don't throw, we don't want to break the main flow if logging fails
    }
};
