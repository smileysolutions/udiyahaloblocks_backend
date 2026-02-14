import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import dotenv from "dotenv";

import bcrypt from "bcryptjs";
import Transaction from "../src/models/Transaction.js";
import Trader from "../src/models/Trader.js";
import CatalogItem from "../src/models/CatalogItem.js";
import User from "../src/models/User.js";
import PassRequest from "../src/models/PassRequest.js";
import SignupRequest from "../src/models/SignupRequest.js";

dotenv.config();

const filePath = process.argv[2];
if (!filePath) {
  console.error("Usage: node scripts/import-firebase-json.js <export.json>");
  process.exit(1);
}

const absolutePath = path.resolve(filePath);
const raw = fs.readFileSync(absolutePath, "utf-8");
const data = JSON.parse(raw);

const mongoUri =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/udh_stock_manager";

const run = async () => {
  await mongoose.connect(mongoUri);

  await Promise.all([
    Transaction.deleteMany({}),
    Trader.deleteMany({}),
    CatalogItem.deleteMany({}),
    User.deleteMany({}),
    PassRequest.deleteMany({}),
    SignupRequest.deleteMany({}),
  ]);

  const normalizeTransactions = (txs) =>
    txs.map((t) => ({
      date: t.date || t.createdAt || new Date().toISOString().split("T")[0],
      name: t.name || t.customer || t.trader || "Walk-in",
      type: t.type || "sell",
      product: t.product || t.item || "Unknown",
      size: t.size || t.variant || "Default",
      qty: Number(t.qty || t.quantity || 0),
      amount: Number(t.amount || t.total || 0),
      status: t.status || "purchased",
      paymentMethod: t.paymentMethod || t.payment || "Cash",
      upiId: t.upiId || "",
      paidAmount: Number(t.paidAmount || 0),
      promiseDate: t.promiseDate || "",
    }));

  const normalizeTraders = (trs) => {
    if (Array.isArray(trs)) return trs;
    return Object.entries(trs || {}).map(([name, data]) => ({
      name,
      contact: data?.contact || "N/A",
      type: data?.type || "Customer",
    }));
  };

  const normalizeUsers = async (users) => {
    const normalized = [];
    for (const u of users) {
      if (u.username && u.passwordHash) {
        normalized.push(u);
      } else {
        const username = u.user || u.username;
        const pass = u.pass || u.password || "admin";
        const passwordHash = await bcrypt.hash(pass, 10);
        normalized.push({
          username,
          passwordHash,
          role: u.role || "Worker",
          permissions: u.permissions || {},
        });
      }
    }
    return normalized;
  };

  if (Array.isArray(data.transactions)) {
    await Transaction.insertMany(normalizeTransactions(data.transactions));
  }
  if (data.traders) {
    await Trader.insertMany(normalizeTraders(data.traders));
  }
  if (Array.isArray(data.catalog)) await CatalogItem.insertMany(data.catalog);
  if (Array.isArray(data.users)) {
    await User.insertMany(await normalizeUsers(data.users));
  }
  if (Array.isArray(data.passRequests)) await PassRequest.insertMany(data.passRequests);
  if (Array.isArray(data.signupRequests)) await SignupRequest.insertMany(data.signupRequests);

  console.log("Import complete.");
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
