import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: ["sell", "buy"], required: true },
    product: { type: String, required: true, trim: true },
    size: { type: String, required: true, trim: true },
    qty: { type: Number, required: true, min: 0 },
    amount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["purchased", "booked", "returned"],
      default: "purchased",
    },
    paymentMethod: { type: String, default: "Cash" },
    upiId: { type: String, default: "" },
    paidAmount: { type: Number, default: 0 },
    promiseDate: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);
