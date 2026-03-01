import Transaction from "../models/Transaction.js";
import Trader from "../models/Trader.js";
import CatalogItem from "../models/CatalogItem.js";
import User from "../models/User.js";
import PassRequest from "../models/PassRequest.js";
import SignupRequest from "../models/SignupRequest.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

export const getBackup = asyncHandler(async (req, res) => {
    const payload = {
        transactions: await Transaction.find(),
        traders: await Trader.find(),
        catalog: await CatalogItem.find(),
        users: await User.find(),
        passRequests: await PassRequest.find(),
        signupRequests: await SignupRequest.find(),
        exportedAt: new Date().toISOString(),
    };
    res.json(payload);
});

export const restoreBackup = asyncHandler(async (req, res) => {
    const data = req.body || {};
    await Promise.all([
        Transaction.deleteMany({}),
        Trader.deleteMany({}),
        CatalogItem.deleteMany({}),
        User.deleteMany({}),
        PassRequest.deleteMany({}),
        SignupRequest.deleteMany({}),
    ]);

    if (Array.isArray(data.transactions)) await Transaction.insertMany(data.transactions);
    if (Array.isArray(data.traders)) await Trader.insertMany(data.traders);
    if (Array.isArray(data.catalog)) await CatalogItem.insertMany(data.catalog);
    if (Array.isArray(data.users)) await User.insertMany(data.users);
    if (Array.isArray(data.passRequests)) await PassRequest.insertMany(data.passRequests);
    if (Array.isArray(data.signupRequests)) await SignupRequest.insertMany(data.signupRequests);

    res.json({ ok: true });
});
