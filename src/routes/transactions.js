import express from "express";
import { authenticate, requirePerm } from "../middleware/auth.js";
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "../controllers/transactionController.js";

const router = express.Router();

router.get("/", authenticate, getTransactions);
router.post("/", authenticate, requirePerm("add"), createTransaction);
router.put("/:id", authenticate, requirePerm("edit"), updateTransaction);
router.delete("/:id", authenticate, requirePerm("delete"), deleteTransaction);

export default router;
