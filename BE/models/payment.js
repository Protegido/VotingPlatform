import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",   
            required: true
        },
        reference: {
            type: String,
            required: true,
            unique: true   
        },
        amount: {
            type: Number,
            required: true,
            min: 1
        },
        coins: {
            type: Number,
            required: true,
            min: 1
        },
        PaymentMethod: {
            type: String,
            enum: ["card", "bank", "ussd"],
            required: true
        },
        provider: {
            type: String,
            default: "paystack"
        },
        status: {
            type: String,
            enum: ["pending", "success", "failed"],
            default: "pending"
        },

        paidAt: {
            type: Date,
        },
        gatewayResponse: {
            type: String,
        }
    },
    { timestamps: true }
);


export default mongoose.model("Payment", paymentSchema);