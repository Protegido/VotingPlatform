import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    reference: {
        type: String,
        unique: true,
        sparse: true,
        // Paystack-driven transactions pass their own reference; internal
        // transactions (votes, direct wallet funding) get one generated.
        default: () => `TXN-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
    },
    type: {
        type: String,
        enum: ["funding", "purchase", "vote", "deposit", "withdrawal"],
        required: true
    },
    coins: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: ["pending", "success", "failed"],
        default: "pending"
    }
}, {timestamps: true});

export default mongoose.model("Transaction", transactionSchema);    