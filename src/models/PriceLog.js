import mongoose from "mongoose";

const priceLogSchema = new mongoose.Schema(
    {
        catalogId: { type: mongoose.Schema.Types.ObjectId, ref: "CatalogItem", required: true },
        product: { type: String, required: true },
        size: { type: String, required: true },
        oldPrice: { type: Number, required: true },
        newPrice: { type: Number, required: true },
        changedBy: { type: String, default: "System" },
        date: { type: String, required: true },
    },
    { timestamps: true }
);

export default mongoose.model("PriceLog", priceLogSchema);
