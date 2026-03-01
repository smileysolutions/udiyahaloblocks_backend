import mongoose from "mongoose";

const activityLogSchema = new mongoose.Schema({
    user: {
        type: String, // Username or "System"
        required: true,
    },
    role: {
        type: String,
        required: true,
    },
    action: {
        type: String,
        required: true,
    },
    details: {
        type: mongoose.Schema.Types.Mixed, // Flexible for different event types
        default: {},
    },
    ip: {
        type: String,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
});

const ActivityLog = mongoose.model("ActivityLog", activityLogSchema);

export default ActivityLog;
