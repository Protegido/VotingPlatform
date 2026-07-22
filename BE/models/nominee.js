import mongoose from "mongoose";

const nomineeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    imageUrl: {
        type: String,
    },
    bio: {
        type: String,
        required: true
    },    
    votes: {
        type: Number,
        default: 0
    }
}, {timestamps: true});

export default mongoose.model("Nominee", nomineeSchema);