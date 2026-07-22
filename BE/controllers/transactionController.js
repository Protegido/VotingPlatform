import Transaction from '../models/transaction.js';

const createTransaction = async (req, res) => {
    try {
        const { amount, coin, type, status } = req.body;
        
        const transaction = Transaction.create({
            amount,
            coins: coin,
            type,
            status,
            userId: req.user._id
        });
        
        res.status(201).json({
            success: true,
            message: "Transaction created successfully",
            transaction
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

const getTransactions = async (req, res) => {
    try{
        const transactions = await Transaction.find({ userId: req.user._id })
        .sort({ createdAt: -1 });
        
        res.status(200).json({
            success: true,
            count: transactions.length, // Number of transactions
            transactions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
}

const getTransactionById = async (req, res) => {
    try{
        const transaction = await Transaction.findById(req.params.id);
        if(!transaction){
            return res.status(404).json({
                success: false,
                error: "Transaction not found"
            });
        }

        // Only the owner (or an admin) can view this transaction
        if (transaction.userId.toString() !== req.user.id && req.user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied.",
            });
        }

        res.status(200).json({
            success: true,
            transaction
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
}

const deleteTransaction = async (req, res) => {
    try{
        const transaction = await Transaction.findById(req.params.id);
        if(!transaction){
            return res.status(404).json({
                success: false,
                error: "Transaction not found"
            });
        }
        await transaction.deleteOne();
        res.status(200).json({
            success: true,
            message: "Transaction deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
}

export { 
    createTransaction, 
    getTransactions, 
    getTransactionById, 
    deleteTransaction 
};