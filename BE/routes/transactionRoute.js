import express from "express";

import {
  getTransactions,
  getTransactionById,
  deleteTransaction,
} from "../controllers/transactionController.js";

import { protect } from "../middlewares/auth.js";
import { adminOnly } from "../middlewares/admin.js";

const router = express.Router();

router.get("/", protect, getTransactions);

router.get("/:id", protect, getTransactionById);

router.delete("/:id", protect, adminOnly, deleteTransaction);

export default router;