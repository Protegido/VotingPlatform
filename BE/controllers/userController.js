import User from "../models/user.js";
import Wallet from "../models/wallet.js";
import generateToken from "../utils/generateToken.js";
import hashPassword from "../utils/hashPassword.js";
import comparePassword from "../utils/comparePassword.js";

// Roles the public /register endpoint is allowed to create.
// "admin" is deliberately excluded — admins are created via createAdmin
// (protected, admin-only) or the one-time scripts/seedAdmin.js bootstrap script.
const ALLOWED_SELF_SIGNUP_ROLES = ["user", "organizers"];

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    // Default to "user" if no role is sent, and reject anything outside
    // the allowed self-signup roles (this is what blocks role: "admin").
    const requestedRole = role || "user";
    if (!ALLOWED_SELF_SIGNUP_ROLES.includes(requestedRole)) {
      return res.status(400).json({
        success: false,
        message: `Invalid role. Registration is only allowed for: ${ALLOWED_SELF_SIGNUP_ROLES.join(", ")}`,
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const saltedPassword = await hashPassword(password);

    const user = await User.create({
      name,
      email,
      password: saltedPassword,
      role: requestedRole,
    });

    // Automatically create wallet
    await Wallet.create({
      userId: user._id,
      balance: 0,
      coins: 0,
    });

    const safeUser = user.toObject();
    delete safeUser.password;

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: safeUser,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Admin-only: lets an existing admin create additional admin accounts.
// Not reachable from /register - requires protect + adminOnly on the route.
const createAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const saltedPassword = await hashPassword(password);

    const admin = await User.create({
      name,
      email,
      password: saltedPassword,
      role: "admin",
    });

    await Wallet.create({
      userId: admin._id,
      balance: 0,
      coins: 0,
    });

    const safeAdmin = admin.toObject();
    delete safeAdmin.password;

    res.status(201).json({
      success: true,
      message: "Admin created successfully",
      user: safeAdmin,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ success: false, error: "Incorrect email" });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, error: "Incorrect password" });
    }

    const token = await generateToken(user);

    const safeUser = user.toObject();
    delete safeUser.password;

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: safeUser,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({ success: true, count: users.length, users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    // Prevent privilege escalation via profile update
    const { role, password, ...safeUpdates } = req.body;

    const user = await User.findByIdAndUpdate(req.user.id, safeUpdates, {
      new: true,
    }).select("-password");

    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    // req.params.id when an admin deletes another user, falls back to self
    const targetId = req.params.id || req.user.id;
    await User.findByIdAndDelete(targetId);
    res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export {
  registerUser,
  loginUser,
  createAdmin,
  getAllUsers,
  getProfile,
  updateProfile,
  deleteUser,
};
