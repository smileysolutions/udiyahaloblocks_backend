import mongoose from "mongoose";

const catalogItemSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["sales", "buy"], required: true },
    product: { type: String, required: true, trim: true },
    size: { type: String, required: true, trim: true },
    price: { type: Number, default: 0 },
    limit: { type: Number, default: null },
  },
  { timestamps: true }
);

catalogItemSchema.index({ type: 1, product: 1, size: 1 }, { unique: true });

export default mongoose.model("CatalogItem", catalogItemSchema);
