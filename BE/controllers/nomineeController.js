import Nominee from "../models/nominee.js";
import Category from "../models/category.js";

//Create Nominee
const createNominee = async (req, res) => {
    try {
        const {
            name,
            bio,
            imageUrl,
            category
        } = req.body;

        if (!name || !category) {
            return res.status(400).json({
                success: false,
                message: "Name and category are required."
            });
        }

        const existingCategory = await Category.findById(category);

        if (!existingCategory) {
            return res.status(404).json({
                success: false,
                message: "Category not found."
            });
        }

        const nominee = await Nominee.create({
            name,
            bio,
            imageUrl,
            category
        });

        res.status(201).json({
            success: true,
            message: "Nominee created successfully.",
            nominee
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get all nominees
const getNominees = async (req, res) => {
    try {

        const nominees = await Nominee.find()
            .populate("category", "name")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: nominees.length,
            nominees
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get nominee by ID
const getNominee = async (req, res) => {
    try {

        const nominee = await Nominee.findById(req.params.id)
            .populate("category", "name");

        if (!nominee) {
            return res.status(404).json({
                success: false,
                message: "Nominee not found."
            });
        }

        res.status(200).json({
            success: true,
            nominee
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

//Update nominee
const updateNominee = async (req, res) => {
    try {

        const {
            name,
            bio,
            imageUrl,
            category
        } = req.body;

        const nominee = await Nominee.findById(req.params.id);

        if (!nominee) {
            return res.status(404).json({
                success: false,
                message: "Nominee not found."
            });
        }

        if (category) {
            const existingCategory = await Category.findById(category);

            if (!existingCategory) {
                return res.status(404).json({
                    success: false,
                    message: "Category not found."
                });
            }

            nominee.category = category;
        }

        nominee.name = name || nominee.name;
        nominee.bio = bio || nominee.bio;
        nominee.imageUrl = imageUrl || nominee.imageUrl;

        await nominee.save();

        res.status(200).json({
            success: true,
            message: "Nominee updated successfully.",
            nominee
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


//Delete nominee
const deleteNominee = async (req, res) => {
    try {

        const nominee = await Nominee.findById(req.params.id);

        if (!nominee) {
            return res.status(404).json({
                success: false,
                message: "Nominee not found."
            });
        }

        await nominee.deleteOne();

        res.status(200).json({
            success: true,
            message: "Nominee deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export {
    createNominee,
    getNominees,
    getNominee,
    updateNominee,
    deleteNominee
};  