import mongoose from "mongoose";

const appSettingsSchema = new mongoose.Schema(
    {
        companyName: { type: String, default: "Udiya Halblocks (UDH)" },
        address: { type: String, default: "Singampunari" },
        phone: { type: String, default: "+91 96263 13025" },
        gstin: { type: String, default: "" },
        tagline: { type: String, default: "Manufacturers of Quality Blocks" },
        bankDetails: { type: String, default: "" },
    },
    { timestamps: true }
);

export default mongoose.model("AppSettings", appSettingsSchema);
