import mongoose from "mongoose";

const coinPackageSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    coins: {
        type: Number,
        required: true,
        min: 1
    },
    isActive: {
        type: Boolean,
        default: true
    } //isActive is used to check if the package is active or not
}, {timestamps: true});

export default mongoose.model("CoinPackage", coinPackageSchema);