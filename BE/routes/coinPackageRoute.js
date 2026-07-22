import express from "express";

import {
  createPackage,
  getPackages,
  getPackage,
  updatePackage,
  deletePackage,
} from "../controllers/coinPackageController.js";

import { protect } from "../middlewares/auth.js";
import { adminOnly } from "../middlewares/admin.js";

const router = express.Router();

router.get("/", getPackages);

router.get("/:id", getPackage);

router.post("/", protect, adminOnly, createPackage);

router.put("/:id", protect, adminOnly, updatePackage);

router.delete("/:id", protect, adminOnly, deletePackage);

export default router;