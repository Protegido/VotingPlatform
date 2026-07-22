import jwt from "jsonwebtoken";
import User from "../models/user.js";

// Verifies the Bearer token sent in the Authorization header,
// loads the corresponding user, and attaches it to req.user.
const protect = async (req, res, next) => {
  try {
    let token;

    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, no token provided",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // generateToken.js signs { id, role } - fetch the fresh user record
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, user no longer exists",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Session expired, please log in again",
      });
    }
    return res.status(401).json({
      success: false,
      message: "Not authorized, invalid token",
    });
  }
};

export { protect };
