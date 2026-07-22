import express from "express";
import {
  registerUser,
  loginUser,
  createAdmin,
  getProfile,
  updateProfile,
  deleteUser,
  getAllUsers,
} from "../controllers/userController.js";

import { protect } from "../middlewares/auth.js";
import { adminOnly } from "../middlewares/admin.js";

const router = express.Router();

// Public - only ever creates "user" or "organizers" accounts (enforced in the controller)
router.post("/register", registerUser);
router.post("/login", loginUser);

// Admin-only - the only way to create another admin account
router.post("/create-admin", protect, adminOnly, createAdmin);

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

router.get("/", protect, adminOnly, getAllUsers);
router.delete("/:id", protect, adminOnly, deleteUser);

export default router;
