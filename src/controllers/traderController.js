import Trader from "../models/Trader.js";
import Transaction from "../models/Transaction.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { z } from "zod";

const traderSchema = z.object({
    name: z.string().min(1),
    contact: z.string().optional(),
    address: z.string().optional(),
    gstin: z.string().optional(),
    type: z.enum(["Customer", "Dealer"]).optional(),
});

export const getTraders = asyncHandler(async (req, res) => {
    const traders = await Trader.find().sort({ name: 1 });
    res.json({ traders });
});

export const createTrader = asyncHandler(async (req, res) => {
    const parsed = traderSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid trader" });
    const trader = await Trader.create(parsed.data);
    res.json({ trader });
});

export const updateTrader = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const parsed = traderSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid trader" });
    const trader = await Trader.findByIdAndUpdate(id, parsed.data, { new: true });
    if (!trader) return res.status(404).json({ error: "Not found" });
    res.json({ trader });
});

export const deleteTrader = asyncHandler(async (req, res) => {
    const { id } = req.params;
    await Trader.findByIdAndDelete(id);
    res.json({ ok: true });
});

export const renameTrader = asyncHandler(async (req, res) => {
    const renameSchema = z.object({
        oldName: z.string().min(1),
        newName: z.string().min(1),
        contact: z.string().optional(),
        type: z.enum(["Customer", "Dealer"]).optional(),
    });
    const parsed = renameSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid rename request" });
    const { oldName, newName, contact, type } = parsed.data;

    const trader = await Trader.findOneAndUpdate(
        { name: oldName },
        { name: newName, contact, type },
        { new: true }
    );

    await Transaction.updateMany({ name: oldName }, { name: newName });
    res.json({ trader });
});
