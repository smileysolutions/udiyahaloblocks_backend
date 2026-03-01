import CatalogItem from "../models/CatalogItem.js";
import PriceLog from "../models/PriceLog.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { z } from "zod";

const catalogSchema = z.object({
    type: z.enum(["sales", "buy"]),
    product: z.string().min(1),
    size: z.string().min(1),
    price: z.number().nonnegative().optional(),
    limit: z.number().nonnegative().nullable().optional(),
});
const catalogUpdateSchema = catalogSchema.partial();

export const getCatalog = asyncHandler(async (req, res) => {
    const { type } = req.query;
    const filter = type ? { type } : {};
    const items = await CatalogItem.find(filter).sort({ product: 1, size: 1 });
    res.json({ items });
});

export const createCatalogItem = asyncHandler(async (req, res) => {
    const parsed = catalogSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid catalog item" });
    const item = await CatalogItem.create(parsed.data);

    if (parsed.data.price !== undefined && parsed.data.price > 0) {
        await PriceLog.create({
            catalogId: item._id,
            product: item.product,
            size: item.size,
            oldPrice: 0,
            newPrice: parsed.data.price,
            changedBy: req.user?.username || req.user?.name || "Owner",
            date: new Date().toISOString().split("T")[0],
        });
    }

    res.json({ item });
});

export const updateCatalogItem = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const parsed = catalogUpdateSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid catalog item" });

    const oldItem = await CatalogItem.findById(id);
    if (!oldItem) return res.status(404).json({ error: "Not found" });

    if (parsed.data.price !== undefined && Number(parsed.data.price) !== Number(oldItem.price)) {
        await PriceLog.create({
            catalogId: id,
            product: oldItem.product,
            size: oldItem.size,
            oldPrice: oldItem.price || 0,
            newPrice: parsed.data.price,
            changedBy: req.user?.username || req.user?.name || "Owner",
            date: new Date().toISOString().split("T")[0],
        });
    }

    const item = await CatalogItem.findByIdAndUpdate(id, parsed.data, { new: true });
    res.json({ item });
});

export const deleteCatalogItem = asyncHandler(async (req, res) => {
    const { id } = req.params;
    await CatalogItem.findByIdAndDelete(id);
    res.json({ ok: true });
});
