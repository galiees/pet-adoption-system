// =============================================
// controllers/authController.js
// =============================================
// Handles user registration and login logic.
// Controllers contain the actual business logic
// for each route.

const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ── Helper: Generate a JWT ──────────────────
// Creates a token containing the user's ID.
// The token expires based on the .env setting.
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },                 // payload: data stored in the token
    process.env.JWT_SECRET,         // secret key used to sign the token
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
};

// ── POST /api/auth/register ─────────────────
const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if the email is already in use
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email is already registered.",
      });
    }

    // Create the new user (password is hashed via the pre-save hook in User model)
    const user = await User.create({ username, email, password });

    // Generate a token for the new user
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: "Registration successful!",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    // Mongoose validation errors have a 'name' of 'ValidationError'
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: "Server error during registration." });
  }
};

// ── POST /api/auth/login ────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide both email and password.",
      });
    }

    // Find the user AND include the password field (it's hidden by default)
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Use the model's method to compare passwords
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Generate token and send response
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error during login." });
  }
};

module.exports = { register, login };
