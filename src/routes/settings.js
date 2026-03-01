import express from "express";
import { authenticate } from "../middleware/auth.js";
import AppSettings from "../models/AppSettings.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = express.Router();

router.get("/", authenticate, asyncHandler(async (req, res) => {
    let settings = await AppSettings.findOne();
    if (!settings) {
        settings = await AppSettings.create({});
    }
    res.json({ settings });
}));

router.put("/", authenticate, asyncHandler(async (req, res) => {
    let settings = await AppSettings.findOne();
    if (!settings) {
        settings = await AppSettings.create(req.body);
    } else {
        settings = await AppSettings.findByIdAndUpdate(settings._id, req.body, { new: true });
    }
    res.json({ settings });
}));

export default router;
