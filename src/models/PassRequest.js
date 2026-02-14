import mongoose from "mongoose";

const passRequestSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    requestedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("PassRequest", passRequestSchema);
