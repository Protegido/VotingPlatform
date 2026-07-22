import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";

dotenv.config({ path: ".env" });


//Import routes
import userRoutes from "./routes/userRoute.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import nomineeRoutes from "./routes/nomineeRoute.js";
import transactionRoutes from "./routes/transactionRoute.js";
import paymentRoutes from "./routes/paymentRoute.js";
import walletRoutes from "./routes/walletRoute.js";
import voteRoutes from "./routes/voteRoute.js";
import awardRoutes from "./routes/awardRoute.js";
import coinPackageRoutes from "./routes/coinPackageRoute.js";

connectDB();
const app = express();

app.use(cors({ origin: process.env.CLIENT_URL , credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//use routes
app.use("/api/auth", userRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/api/payment", paymentRoutes)
app.use("/api/transaction", transactionRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/nominee", nomineeRoutes);
app.use("/api/vote", voteRoutes);
app.use("/api/coinPackages", coinPackageRoutes);
app.use("/api/award", awardRoutes);


// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.get("/", (req, res) => {
    res.json({
        message: "Project 5 API is running"
    });
});
// 404 + centralized error handler — must stay last, after every route above
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Project 5 server running on port ${PORT}`));
