
import User from "../models/User.js";
import SignupRequest from "../models/SignupRequest.js";
import PassRequest from "../models/PassRequest.js";
import { roleDefaults } from "../utils/permissions.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { logActivity } from "../utils/activityLogger.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const signToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            username: user.username,
            role: user.role,
            permissions: user.permissions,
        },
        process.env.JWT_SECRET,
        { expiresIn: "12h" }
    );
};

export const login = asyncHandler(async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: "Invalid credentials" });
    }

    const user = await User.findOne({ username }).select("+passwordHash");
    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    // Ensure permissions are set
    if (!user.permissions || Object.keys(user.permissions).length === 0) {
        user.permissions = roleDefaults(user.role);
        await user.save();
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });

    const token = signToken(user);
    await logActivity(req, "LOGIN_SUCCESS", { userId: user._id });
    return res.json({ token, user: user.toJSON() });
});

export const getMe = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.json({ user });
});

export const requestSignup = asyncHandler(async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: "Invalid request" });

    const existing = await User.findOne({ username });
    if (existing) return res.status(409).json({ error: "User already exists" });

    const pending = await SignupRequest.findOne({ username });
    if (pending) return res.status(409).json({ error: "Request already pending" });

    const passwordHash = await bcrypt.hash(password, 10);
    await SignupRequest.create({ username, passwordHash });
    return res.json({ ok: true });
});

export const getSignupRequests = asyncHandler(async (req, res) => {
    const requests = await SignupRequest.find().sort({ createdAt: -1 });
    return res.json({ requests });
});

export const approveSignup = asyncHandler(async (req, res) => {
    const { username, role, permissions } = req.body;
    const request = await SignupRequest.findOne({ username }).select("+passwordHash");
    if (!request) return res.status(404).json({ error: "Request not found" });

    const newUser = await User.create({
        username,
        passwordHash: request.passwordHash,
        role: role || "Worker",
        permissions: permissions || roleDefaults(role || "Worker"),
    });

    await SignupRequest.deleteOne({ username });
    return res.json({ user: newUser });
});

export const denySignup = asyncHandler(async (req, res) => {
    const { username } = req.body;
    await SignupRequest.deleteOne({ username });
    return res.json({ ok: true });
});

export const requestReset = asyncHandler(async (req, res) => {
    const { username } = req.body;
    if (!username) return res.status(400).json({ error: "Invalid request" });

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: "User not found" });

    const existing = await PassRequest.findOne({ username });
    if (existing) return res.status(409).json({ error: "Request already pending" });

    await PassRequest.create({ username });
    return res.json({ ok: true });
});

export const getPassRequests = asyncHandler(async (req, res) => {
    const requests = await PassRequest.find().sort({ createdAt: -1 });
    return res.json({ requests });
});

export const approveReset = asyncHandler(async (req, res) => {
    const { username } = req.body;
    if (!username) return res.status(400).json({ error: "Invalid request" });

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: "User not found" });

    const newPass = String(Math.floor(1000 + Math.random() * 9000));
    user.passwordHash = await bcrypt.hash(newPass, 10);
    await user.save();
    await PassRequest.deleteOne({ username });

    return res.json({ ok: true, newPass });
});

export const denyReset = asyncHandler(async (req, res) => {
    const { username } = req.body;
    await PassRequest.deleteOne({ username });
    return res.json({ ok: true });
});

export const changeTechPass = asyncHandler(async (req, res) => {
    const { newPassword } = req.body;
    if (!newPassword || newPassword.length < 4) return res.status(400).json({ error: "Invalid password" });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await user.save();
    return res.json({ ok: true });
});
