import mongoose  from "mongoose";

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    categoryList: {
        type: String,
        enum: ["Caser Award", "Filmfare Award", "Golden Globe Award", 
            "Academy Award"
        ],
    },
    iconUrl: {
        type: String
    }



}, {timestamps: true});

export default mongoose.model("Category", categorySchema);