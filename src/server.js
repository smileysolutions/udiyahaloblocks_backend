import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import morgan from "morgan";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";

// Route imports
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import transactionRoutes from "./routes/transactions.js";
import catalogRoutes from "./routes/catalog.js";
import priceLogRoutes from "./routes/priceLogs.js";
import traderRoutes from "./routes/traders.js";
import backupRoutes from "./routes/backup.js";
import activityRoutes from "./routes/activity.js";
import settingsRoutes from "./routes/settings.js";

// Utility & Middleware imports
import { errorHandler } from "./middleware/errorHandler.js";
import { seedDefaults } from "./utils/seed.js";

const app = express();
const port = process.env.PORT || 4000;
const mongoUri =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/udh_stock_manager";

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is required in environment.");
  process.exit(1);
}

const allowedOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/catalog", catalogRoutes);
app.use("/api/price-logs", priceLogRoutes);
app.use("/api/traders", traderRoutes);
app.use("/api/backup", backupRoutes);
app.use("/api/activity", activityRoutes);
app.use("/api/settings", settingsRoutes);

app.use(errorHandler);

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("Successfully connected to MongoDB");
    return seedDefaults();
  })
  .then(() => {
    app.listen(port, () => {
      console.log(`API listening on ${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });
