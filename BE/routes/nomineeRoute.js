import express from "express";

import {
  createNominee,
  getNominees,
  getNominee,
  updateNominee,
  deleteNominee,
} from "../controllers/nomineeController.js";

import { protect } from "../middlewares/auth.js";
import { organizerOnly } from "../middlewares/organizer.js";

const router = express.Router();

router.get("/", getNominees);

router.get("/:id", getNominee);

router.post("/", protect, organizerOnly, createNominee);

router.put("/:id", protect, organizerOnly, updateNominee);

router.delete("/:id", protect, organizerOnly, deleteNominee);

export default router;