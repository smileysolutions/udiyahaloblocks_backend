import Transaction from "../models/Transaction.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { logActivity } from "../utils/activityLogger.js";
import { z } from "zod";

const transactionSchema = z.object({
    date: z.string().min(1),
    name: z.string().min(1),
    type: z.enum(["sell", "buy"]),
    product: z.string().min(1),
    size: z.string().min(1),
    qty: z.number().nonnegative(),
    unitPrice: z.number().nonnegative().optional(),
    discount: z.number().nonnegative().optional(),
    amount: z.number().nonnegative(),
    originalAmount: z.number().nonnegative().optional(),
    taxPercent: z.number().nonnegative().optional(),
    otherCharges: z.number().nonnegative().optional(),
    commission: z.number().nonnegative().optional(),
    status: z.enum(["purchased", "booked", "returned"]),
    paymentMethod: z.string().optional(),
    upiId: z.string().optional(),
    paidAmount: z.number().nonnegative().optional(),
    promiseDate: z.string().optional(),
});

export const getTransactions = asyncHandler(async (req, res) => {
    const { type, date, name, product, size, status } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (date) filter.date = date;
    if (name) filter.name = new RegExp(name, "i");
    if (product) filter.product = product;
    if (size) filter.size = new RegExp(size, "i");
    if (status) filter.status = status;

    const transactions = await Transaction.find(filter).sort({ date: -1, _id: -1 });
    res.json({ transactions });
});

export const createTransaction = asyncHandler(async (req, res) => {
    const parsed = transactionSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid transaction" });
    const tx = await Transaction.create(parsed.data);
    res.json({ transaction: tx });
});

export const updateTransaction = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const parsed = transactionSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid transaction" });
    const tx = await Transaction.findByIdAndUpdate(id, parsed.data, { new: true });
    if (!tx) return res.status(404).json({ error: "Not found" });
    res.json({ transaction: tx });
});

export const deleteTransaction = asyncHandler(async (req, res) => {
    const { id } = req.params;
    await Transaction.findByIdAndDelete(id);
    res.json({ ok: true });
});
