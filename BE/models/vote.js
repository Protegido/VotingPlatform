import mongoose from "mongoose";

const voteSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    voteCount: {
        type: Number,
        required: true,
        default: 0,
    },
    nominee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Nominee",
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    coinUsed: {
        type: Number,
        required: true,
        min: 1
    }
}, {timestamps: true});

voteSchema.index({ user: 1 }); //sort by creation date
voteSchema.index({ nominee: 1 }); //sort by creation date
voteSchema.index({ createdAt: -1 }); //sort by creation date

export default mongoose.model("Vote", voteSchema);


