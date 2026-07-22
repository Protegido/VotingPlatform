// One-time bootstrap script to create the very first admin account,
// since /api/auth/create-admin requires an existing admin to call it.
//
// Usage:
//   ADMIN_NAME="Super Admin" ADMIN_EMAIL="admin@example.com" ADMIN_PASSWORD="ChangeMe123!" node scripts/seedAdmin.js
//
// Or add ADMIN_NAME / ADMIN_EMAIL / ADMIN_PASSWORD to your .env and just run:
//   node scripts/seedAdmin.js

import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/user.js";
import Wallet from "../models/wallet.js";
import hashPassword from "../utils/hashPassword.js";

dotenv.config();

const seedAdmin = async () => {
    const name = process.env.ADMIN_NAME || "Super Admin";
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
        console.error("Missing ADMIN_EMAIL or ADMIN_PASSWORD. Set them as env vars and re-run.");
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existing = await User.findOne({ email });
        if (existing) {
            console.log(`A user with email "${email}" already exists (role: ${existing.role}). Nothing to do.`);
            process.exit(0);
        }

    const hashed = await hashPassword(password);
    const admin = await User.create({ name, email, password: hashed, role: "admin" });
    await Wallet.create({ user: admin._id, balance: 0, coins: 0 });

    console.log(`Admin account created successfully: ${admin.email}`);
    process.exit(0);
    } catch (error) {
        console.error("Failed to seed admin:", error.message);
        process.exit(1);
    } finally {
        await mongoose.disconnect();
    }
};

seedAdmin();
