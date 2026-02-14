
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { roleDefaults } from "../utils/permissions.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { logActivity } from "../utils/activityLogger.js";

export const getUsers = asyncHandler(async (req, res) => {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ users });
});

export const createUser = asyncHandler(async (req, res) => {
    const { username, password, role, permissions } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: "Missing username/password" });
    }

    const existing = await User.findOne({ username });
    if (existing) return res.status(409).json({ error: "User exists" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
        username,
        passwordHash,
        role: role || "Worker",
        permissions: permissions || roleDefaults(role || "Worker"),

    });
    await logActivity(req, "USER_CREATED", { username, role: user.role });
    return res.json({ user });
});

export const updateUser = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { password, role, permissions } = req.body;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ error: "User not found" });

    if (password) user.passwordHash = await bcrypt.hash(password, 10);
    if (role) user.role = role;
    if (permissions) user.permissions = permissions;
    await user.save();
    return res.json({ user });
});

export const deleteUser = asyncHandler(async (req, res) => {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    await logActivity(req, "USER_DELETED", { userId: id });
    return res.json({ ok: true });
});
