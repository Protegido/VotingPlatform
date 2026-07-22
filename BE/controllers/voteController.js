import Vote from "../models/vote.js";
import Wallet from "../models/wallet.js";
import Nominee from "../models/nominee.js";
import Transaction from "../models/transaction.js";

// Cast a vote
const castVote = async (req, res) => {
    try {
        const { nomineeId, coinUsed } = req.body;

        if (!nomineeId || !coinUsed) {
            return res.status(400).json({
                success: false,
                message: "Nominee ID and coin used are required"
            });
        }

        const voteCoins = Number(coinUsed);
        if (voteCoins <= 0) {
            return res.status(400).json({
                success: false,
                message: "Coin used must be greater than zero"
            });
        }

        const wallet = await Wallet.findOne({ userId: req.user._id });
        if (!wallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet not found"
            });
        }
        if (wallet.coins < voteCoins) {
            return res.status(400).json({
                success: false,
                message: "Insufficient coins"
            });
        }

        const nominee = await Nominee.findById(nomineeId);
        if (!nominee) {
            return res.status(404).json({
                success: false,
                message: "Nominee not found"
            });
        }

        // Deduct coins from wallet
        wallet.coins -= voteCoins;
        await wallet.save();

        // Create a new vote (category is derived from the nominee, not user-supplied)
        const vote = await Vote.create({
            userId: req.user._id,
            nominee: nomineeId,
            category: nominee.category,
            coinUsed: voteCoins,
            voteCount: 1
        });

        // Increase nominee's vote tally
        nominee.votes += 1;
        await nominee.save();

        // Record the coin spend as a transaction
        await Transaction.create({
            userId: req.user._id,
            amount: 0,
            coins: voteCoins,
            type: "vote",
            status: "success"
        });

        res.status(201).json({
            success: true,
            message: "Vote cast successfully",
            data: vote,
            walletBalance: wallet.coins
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get vote history for the logged-in user
const getVoteHistory = async (req, res) => {
    try {
        const votes = await Vote.find({ userId: req.user._id })
            .populate("nominee", "name imageUrl")
            .populate("category", "name")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: votes.length,
            votes
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Alias of vote history - kept as its own route since voteRoute.js exposes
// both /history and /user. Identical behavior for now.
const getVotesByUser = async (req, res) => {
    try {
        const votes = await Vote.find({ userId: req.user._id })
            .populate("nominee", "name imageUrl")
            .populate("category", "name")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: votes.length,
            votes
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get votes for a specific nominee
const getVotesByNominee = async (req, res) => {
    try {
        const votes = await Vote.find({ nominee: req.params.id });

        res.status(200).json({
            success: true,
            totalVotes: votes.length,
            votes
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Leaderboard - nominees ranked by vote count
const getLeaderboard = async (req, res) => {
    try {
        const nominees = await Nominee.find()
            .populate("category", "name")
            .sort({ votes: -1 });

        res.status(200).json({
            success: true,
            leaderboard: nominees
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export {
    castVote,
    getVoteHistory,
    getVotesByUser,
    getVotesByNominee,
    getLeaderboard
};
