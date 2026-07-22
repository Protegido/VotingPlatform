import CoinPackage from "../models/coinPackage.js";

//Create coin package
const createPackage = async (req, res) => {
    try {
        const { name, price, coins} = req.body;
        
        if (!name || !price || !coins) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }
        const existingPackage = await CoinPackage.findOne({ name });

        if (existingPackage) {
            return res.status(400).json({
                success: false,
                message: "Package already exists.",
      });
    }

        const coinPackage = await CoinPackage.create({ name, price, coins });
        res.status(201).json({
            success: true,
            message: "Coin package created successfully",
            coinPackage
        });
    }   catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Get all coin packages    
const getPackages = async (req, res) => {
    try {
        const coinPackages = await CoinPackage.find({ isActive: true }).sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: coinPackages.length,
            coinPackages
        });
    }   catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};  

// get coin package by id
const getPackage = async (req, res) => {
    try {
        const coinPackage = await CoinPackage.findById(req.params.id);

        if (!coinPackage) {
            return res.status(404).json({
                success: false,
                message: "Coin package not found"
            });
        }
        res.status(200).json({
            success: true,
            coinPackage
        });
    }   catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

//Update coin package
const updatePackage = async (req, res) => {
    try {
        const { name, price, coins } = req.body;
        const coinPackage = await CoinPackage.findByIdAndUpdate(req.params.id, { name, price, coins }, { new: true });

        if (!coinPackage) {
            return res.status(404).json({
                success: false,
                message: "Coin package not found"
            });
        }

        if (name) coinPackage.name = name;
        if (price !== undefined) coinPackage.price = price;
        if (coins !== undefined) coinPackage.coins = coins;
        if (req.body.isActive !== undefined) coinPackage.isActive = req.body.isActive;

        await coinPackage.save();

        res.status(200).json({
            success: true,
            message: "Coin package updated successfully",
            coinPackage
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

const deletePackage = async (req, res) => {
  try {
    const coinPackage = await CoinPackage.findById(req.params.id);

    if (!coinPackage) {
        return res.status(404).json({
            success: false,
            message: "Package not found.",
      });
    }

    coinPackage.isActive = false;
    await coinPackage.deleteOne();

    res.status(200).json({
        success: true,
        message: "Coin package deactivated successfully.",
    });
    }   catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
    });
  }
};

export {
    createPackage,
    getPackages,
    getPackage,
    updatePackage,
    deletePackage
}