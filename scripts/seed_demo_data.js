import mongoose from "mongoose";
import dotenv from "dotenv";
import Transaction from "../src/models/Transaction.js";
import Trader from "../src/models/Trader.js";
import CatalogItem from "../src/models/CatalogItem.js";
import ActivityLog from "../src/models/ActivityLog.js";
import AppSettings from "../src/models/AppSettings.js";

dotenv.config();

const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/udh_stock_manager";

async function seed() {
    try {
        console.log("Connecting to:", mongoUri);
        await mongoose.connect(mongoUri);
        console.log("Connected to MongoDB for demo seeding...");

        // 0. Clear old data for a fresh start
        console.log("Cleaning up old transactions and logs...");
        await Transaction.deleteMany({});
        await ActivityLog.deleteMany({});

        // 1. Force update Company Settings
        console.log("Forcing business profile update to Hollow Blocks...");
        await AppSettings.findOneAndUpdate({}, {
            companyName: "Udiya Halblocks (UDH)",
            address: "Singampunari",
            phone: "+91 96263 13025",
            gstin: "URD",
            tagline: "Quality Halblocks & Construction Materials",
            bankDetails: "Owner: RajeeSundar | Bank: [Your Bank], A/c: [Your A/c], IFSC: [IFSC Code]"
        }, { upsert: true, new: true });

        // 2. Create Traders if none exist
        const dealers = ["Vinayaka Bricks", "Global Cements", "Durga Jalli", "Nandi Pipes", "Mega Steel"];
        const customers = ["Rajesh Kumar", "Anitha Devi", "Suresh Raina", "Priya Mani", "Kumar Sangakkara"];

        console.log("Ensuring traders exist...");
        for (const name of dealers) {
            await Trader.findOneAndUpdate({ name }, {
                name,
                contact: "9876543210",
                address: "Industrial Estate, Area B, Coimbatore",
                gstin: "33BBBBB1111B1Z2",
                type: "Dealer"
            }, { upsert: true });
        }
        for (const name of customers) {
            await Trader.findOneAndUpdate({ name }, {
                name,
                contact: "9123456780",
                address: "G-Block, Royal Residency, Saket",
                gstin: "",
                type: "Customer"
            }, { upsert: true });
        }

        // 3. Get Catalog Items
        const catalog = await CatalogItem.find({});
        if (catalog.length === 0) {
            console.log("No catalog items found. Please run the app once to seed defaults.");
            process.exit(0);
        }

        const buyItems = catalog.filter(h => h.type === 'buy');
        const sellItems = catalog.filter(h => h.type === 'sales');

        // 4. Create Bulk Transactions (Last 45 days)
        console.log("Generating 100 new dummy transactions with professional fields...");
        const transactions = [];
        const now = new Date();

        for (let i = 0; i < 100; i++) {
            const daysAgo = Math.floor(Math.random() * 45);
            const date = new Date(now);
            date.setDate(date.getDate() - daysAgo);
            const dateStr = date.toISOString().split('T')[0];

            const isBuy = Math.random() > 0.6; // 40% chance of Buy
            const item = isBuy
                ? (buyItems.length > 0 ? buyItems[Math.floor(Math.random() * buyItems.length)] : null)
                : (sellItems.length > 0 ? sellItems[Math.floor(Math.random() * sellItems.length)] : null);

            if (!item) continue;

            const traderList = isBuy ? dealers : customers;
            const traderName = traderList[Math.floor(Math.random() * traderList.length)];

            const qty = Math.floor(Math.random() * 500) + 10;
            const unitPrice = isBuy ? (item.price || 180) : (item.price || 280);
            const originalAmount = qty * unitPrice;
            const taxPercent = isBuy ? 0 : 5; // 5% GST for sales
            const taxAmount = Math.floor(originalAmount * (taxPercent / 100));
            const otherCharges = i % 5 === 0 ? 250 : 0;
            const commission = i % 10 === 0 ? 100 : 0;
            const netAmount = originalAmount + taxAmount + otherCharges;

            transactions.push({
                date: dateStr,
                name: traderName,
                type: isBuy ? "buy" : "sell",
                product: item.product,
                size: item.size,
                qty: qty,
                unitPrice: unitPrice,
                discount: 0,
                taxPercent: taxPercent,
                commission: commission,
                otherCharges: otherCharges,
                originalAmount: originalAmount,
                amount: netAmount,
                status: "purchased",
                paymentMethod: Math.random() > 0.4 ? "Cash" : "UPI",
                paidAmount: netAmount,
            });
        }

        // Add transactions
        await Transaction.insertMany(transactions);

        // 5. Create dummy activity logs
        console.log("Generating dummy activity logs...");
        const logs = [];
        const actions = ["Login", "Added Transaction", "Updated Settings", "Viewed Reports", "Created Backup"];
        const users = ["admin", "Developer"];

        for (let i = 0; i < 15; i++) {
            logs.push({
                user: users[Math.floor(Math.random() * users.length)],
                role: "Owner",
                action: actions[Math.floor(Math.random() * actions.length)],
                details: { info: "Demo activity generated for testing" },
                timestamp: new Date(now.getTime() - Math.random() * 86400000 * 7)
            });
        }
        await ActivityLog.insertMany(logs);

        console.log("✅ Professional demo data seeded successfully!");
        console.log("- Old data cleared");
        console.log("- Company settings ensured");
        console.log("- 10 Traders ensured with addresses");
        console.log("- 100 Transactions created with tax/comm details");

        await mongoose.disconnect();
    } catch (err) {
        console.error("❌ Seeding failed:", err);
        process.exit(1);
    }
}

seed();
