import express from "express";

import {
  castVote,
  getVoteHistory,
  getLeaderboard,
  getVotesByNominee,
  getVotesByUser,
} from "../controllers/voteController.js";

import { protect } from "../middlewares/auth.js";
import { userOnly } from "../middlewares/user.js";

const router = express.Router();

// Voting is restricted to the "user" role - organizers/admins can't cast votes
router.post("/", protect, userOnly, castVote);
router.get("/history", protect, userOnly, getVoteHistory);
router.get("/user", protect, userOnly, getVotesByUser);

// Public reads - anyone can check standings, no role restriction needed
router.get("/leaderboard", getLeaderboard);
router.get("/nominee/:id", getVotesByNominee);

export default router;
