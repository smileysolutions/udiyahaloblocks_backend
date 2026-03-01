import mongoose from "mongoose";

const traderSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    contact: { type: String, default: "N/A" },
    address: { type: String, default: "" },
    gstin: { type: String, default: "" },
    type: { type: String, enum: ["Customer", "Dealer"], default: "Customer" },
  },
  { timestamps: true }
);

export default mongoose.model("Trader", traderSchema);
