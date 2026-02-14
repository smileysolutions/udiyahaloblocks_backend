import mongoose from "mongoose";

const traderSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    contact: { type: String, default: "N/A" },
    type: { type: String, enum: ["Customer", "Dealer"], default: "Customer" },
  },
  { timestamps: true }
);

export default mongoose.model("Trader", traderSchema);
