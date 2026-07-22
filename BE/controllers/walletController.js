import Wallet from "../models/wallet.js";
import Transaction from "../models/transaction.js";


const getWallet = async (req, res) => {
    try{
        const wallet = await Wallet.findOne({ userId: req.user._id });
        if(!wallet){
            return res.status(404).json({
                success: false,
                message: "Wallet not found" 
            });
        }
        res.status(200).json({
            success: true,
            wallet
        });
    }   catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


const fundWallet = async (req, res) => {
    try{
        const { amount } = req.body;
        const wallet = await Wallet.findOne({ userId: req.user._id });
        if(!wallet){
            return res.status(404).json({
                success: false,
                message: "Wallet not found" 
            });
        }
        const transaction = await Transaction.create({
            userId: req.user._id,
            amount,
            type: "deposit"
        });
        wallet.balance += amount;
        await wallet.save();
        res.status(200).json({
            success: true,
            message: "Wallet funded successfully",
            transaction
        });
    }   catch(error){
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
}


const purchaseCoins = async (req, res) => {
    try{
        const { coins } = req.body;
        const wallet = await Wallet.findOne({ userId: req.user._id });
        if(!wallet){
            return res.status(404).json({
                success: false,
                error: "Wallet not found"
            });
        }
        if (!coins || coins <= 0) {
            return res.status(400).json({
                success: false,
                error: "Coins must be a positive number"
            });
        }
        const coinPrice = 50; // Assuming each coin costs 50 naira
        const totalAmount = coins * coinPrice;

        if(wallet.balance < totalAmount){
            return res.status(400).json({
                success: false,
                error: "Insufficient balance"
            });
        }

        wallet.balance -= totalAmount;
        wallet.coins += coins;
        await wallet.save();

        const transaction = await Transaction.create({
            userId: req.user._id,
            amount: totalAmount,
            type: "purchase"
        });

        res.status(200).json({
            success: true,
            message: "Coins purchased successfully",
            transaction
        });
    }catch(error){
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
}


const getCoin = async (req, res) => {
    try{
        const wallet = await Wallet.findOne({ userId: req.user._id });
        if(!wallet){
            return res.status(404).json({
                success: false,
                error: "Wallet not found"
            });
        }
        res.status(200).json({
            success: true,
            coins: wallet.coins
        });
    }catch(error){
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
}


const deductCoins = async (req, res) => {
    try{
        const { coins } = req.body;
        const wallet = await Wallet.findOne({ userId: req.user._id });
        if(!wallet){
            return res.status(404).json({
                success: false,
                error: "Wallet not found"
            });
        }
        if (!coins) {
            return res.status(400).json({
                success: false,
                error: "Invalid number of coins"
            });
        }
        if(wallet.coins < coins){
            return res.status(400).json({
                success: false,
                error: "Insufficient coins"
            });
        }
        wallet.coins -= coins;
        await wallet.save();

        const transaction = await Transaction.create({
            userId: req.user._id,
            amount: 0, // No monetary value for coin deduction
            type: "vote",
            status: "success",
        });

        res.status(200).json({
            success: true,
            message: "Coins deducted successfully",
            transaction
        });
    }catch(error){
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
}

export { 
    getWallet, 
    fundWallet, 
    purchaseCoins, 
    getCoin, 
    deductCoins 
};