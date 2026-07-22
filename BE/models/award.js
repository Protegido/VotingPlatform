import mongoose from "mongoose";

const awardSchema = new mongoose.Schema ({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: [true, "Award description is required"],
        trim: true
    },
    iconUrl: {
        type: String,
        required: [true, "Award icon is required"],
        trim: true
    },
    criteria: {
        type: String,
        required: [true, "Award criteria is required"],
        trim: true
    }
}, 
{timestamps: true}
);

export default mongoose.model("Award", awardSchema);
