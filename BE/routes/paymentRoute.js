import express from "express";

import {
  initializeWalletPayment,
  initializeCoinPayment,
  verifyPaymentStatus,
} from "../controllers/paymentController.js";

import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.post("/wallet/initialize", protect, initializeWalletPayment);
router.post("/coins/initialize", protect, initializeCoinPayment);

// reference is read from req.query in the controller: /verify?reference=xyz
router.get("/verify", protect, verifyPaymentStatus);

export default router;
