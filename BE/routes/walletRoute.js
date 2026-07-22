import express from "express";

import {
  getWallet,
  getCoin,
  fundWallet,
  purchaseCoins,
  deductCoins,
} from "../controllers/walletController.js";

import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", protect, getWallet);
router.get("/coins", protect, getCoin);

// NOTE: these let an authenticated user credit/debit their own wallet directly,
// with no payment verification behind them. Fine for local testing, but in
// production fundWallet in particular should go through paymentController's
// verified Paystack flow instead (or be admin-only).
router.post("/fund", protect, fundWallet);
router.post("/purchase-coins", protect, purchaseCoins);
router.post("/deduct-coins", protect, deductCoins);

export default router;
