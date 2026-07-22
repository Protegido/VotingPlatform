import Transaction from '../models/transaction.js';
import Wallet from '../models/wallet.js';

import { 
    initializePayment,
    verifyPayment 
    } from '../service/paymentService.js';

import { 
    toKobo, 
    toNaira 
} from '../utils/paystack.js';

const initializeWalletPayment = async (req, res) => {
    try {
        const { amount } = req.body;
        if (!amount || amount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid amount"
            });
        }
        const paymentData = {
            email: req.user.email,
            amount: toKobo(amount), // Paystack expects amount in kobo
            metadata: {
                userId: req.user._id,
                amount,
                type: "funding"
            
            }
        };

        const wallet = await Wallet.findOne({ userId: req.user._id });
        if(!wallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet not found"
            });
        }

        const paymentResponse = await initializePayment(paymentData);
        res.status(200).json(paymentResponse);
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

const initializeCoinPayment = async (req, res) => {
    try {
        const { coins} = req.body;

        
        if (!coins || coins <= 0) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid number of coin"
            });
        }
        const nairaAmount = coins * 50;
        const payment = await initializePayment({
            email: req.user.email,
            amount: toKobo(nairaAmount), // Convert Naira to Kobo
            metadata: {
                userId: req.user._id,
                coins,
                type: "purchase"
            }
        });

        res.status(200).json({
            success: true,
            authorization_url: payment.data.authorization_url,
            reference: payment.data.reference,
            access_code: payment.data.access_code,
            message: "Payment initialized successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

const verifyPaymentStatus = async (req, res) => {
    try {

        const { reference } = req.query;
        if (!reference) {
            return res.status(400).json({
                success: false,
                message: "Reference is required"
            });
        }

        const existingTransaction = await Transaction.findOne({ reference });
        if (existingTransaction) {
            return res.status(400).json({
                success: false,
                message: "Payment already processed"
            });
        }  
    
        const verificationResponse = await verifyPayment(reference);

        
        if (!verificationResponse.status) {
            return res.status(400).json({
                success: false,
                message: "Payment verification failed"
            });
        }

        if (verificationResponse.data.status !== "success") {
            return res.status(400).json({
                success: false,
                message: "Payment was not successful"
            });
        }
        const { metadata, amount } = verificationResponse.data;

        // Handle wallet funding 
    if (metadata.type === "funding") {
        const wallet = await Wallet.findOne({ userId: metadata.userId });

        if (!wallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet not found"
            });
        }

        wallet.balance += toNaira(amount);
        await wallet.save();

        await Transaction.create({
            userId: metadata.userId,
            reference,
            amount: toNaira(amount),
            type: "funding",
            status: "success"
        });

        return res.status(200).json({
            success: true,
            message: "Wallet funded successfully"
        });
    // Handle coin purchase
    } else if (metadata.type === "purchase") {
        const wallet = await Wallet.findOne({ userId: metadata.userId });
        
        if (!wallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet not found"
            });
        }
        
        wallet.coins += metadata.coins;

        await wallet.save();

        await Transaction.create({
            userId: metadata.userId,
            reference,
            amount: toNaira(amount),
            coins: metadata.coins,
            type: "purchase",
            status: "success"
        });

        return res.status(200).json({
            success: true,
            message: "Coins purchased successfully"
        });
    } else {
        return res.status(400).json({
            success: false,
            message: "Invalid transaction type"
        });
    }
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};


export {
    initializeWalletPayment,
    initializeCoinPayment,
    verifyPaymentStatus
};