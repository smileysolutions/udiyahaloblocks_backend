import mongoose from "mongoose";
import dotenv from "dotenv";
import Transaction from "./src/models/Transaction.js";
import Trader from "./src/models/Trader.js";
import CatalogItem from "./src/models/CatalogItem.js";
import User from "./src/models/User.js";

dotenv.config();

const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/udh_stock_manager";

async function check() {
    try {
        await mongoose.connect(mongoUri);
        const counts = {
            transactions: await Transaction.countDocuments(),
            traders: await Trader.countDocuments(),
            catalog: await CatalogItem.countDocuments(),
            users: await User.countDocuments()
        };
        console.log("Database Stats:", JSON.stringify(counts, null, 2));
        await mongoose.disconnect();
    } catch (err) {
        console.error("Check failed:", err);
    }
}

check();
