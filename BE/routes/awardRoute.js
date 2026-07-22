import express from "express";

import {
  createAward,
  getAllAwards,
  getAwardById,
  updateAward,
  deleteAward,
} from "../controllers/awardController.js";

import { protect } from "../middlewares/auth.js";
import { organizerOnly } from "../middlewares/organizer.js";

const router = express.Router();

router.get("/", getAllAwards);

router.get("/:id", getAwardById);

router.post("/", protect, organizerOnly, createAward);

router.put("/:id", protect, organizerOnly, updateAward);

router.delete("/:id", protect, organizerOnly, deleteAward);

export default router;
