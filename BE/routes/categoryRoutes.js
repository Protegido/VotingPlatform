import express from "express";

import {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

import { protect } from "../middlewares/auth.js";
import { organizerOnly } from "../middlewares/organizer.js";

const router = express.Router();

router.get("/", getCategories);

router.get("/:id", getCategory);

router.post("/", protect, organizerOnly, createCategory);

router.put("/:id", protect, organizerOnly, updateCategory);

router.delete("/:id", protect, organizerOnly, deleteCategory);

export default router;