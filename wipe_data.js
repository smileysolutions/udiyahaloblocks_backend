import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

async function wipeDatabase() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/udh_stock_manager");
        console.log("Connected to MongoDB. Wiping launch collections...");

        const collections = await mongoose.connection.db.collections();

        for (const col of collections) {
            const name = col.collectionName;
            // Only wipe business data, preserve users and settings
            if (['transactions', 'traders', 'catalogitems', 'pricelog', 'activitylogs', 'catalogs', 'pricelogries'].some(t => name.includes(t))) {
                const count = await col.countDocuments();
                await col.deleteMany({});
                console.log(`Wiped ${count} documents from ${name}`);
            }
        }

    } catch (err) {
        console.error("Error wiping database:", err);
    } finally {
        await mongoose.disconnect();
        console.log("Finished wipe script.");
    }
}

wipeDatabase();
