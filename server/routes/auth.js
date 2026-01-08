const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Middleware to verify JWT token
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, "secretkey");
    req.user = decoded; // { id, role }
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, matricNo, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      matricNo,
      role: role || "student", // default to student if not provided
    });

    await user.save();
    res.json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      "secretkey",
      { expiresIn: "7d" } // optional: token expires in 7 days
    );

    res.json({
      token,
      role: user.role,
      id: user._id,
      name: user.name,
      matricNo: user.matricNo,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET PROFILE - Protected route
router.get("/profile/:userId", authenticate, async (req, res) => {
  try {
    // Allow only the user themselves or maybe an admin to view profile
    if (req.user.id !== req.params.userId && req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const user = await User.findById(req.params.userId).select("-password"); // exclude password
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({
      name: user.name,
      email: user.email,
      matricNo: user.matricNo,
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE PROFILE - Protected route
router.put("/profile/:userId", authenticate, async (req, res) => {
  try {
    // Only allow users to update their own profile (or admin)
    if (req.user.id !== req.params.userId && req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { name, matricNo } = req.body; // Only allow updating safe fields

    const updatedUser = await User.findByIdAndUpdate(
      req.params.userId,
      { name, matricNo },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });

    res.json({
      message: "Profile updated successfully",
      user: {
        name: updatedUser.name,
        email: updatedUser.email,
        matricNo: updatedUser.matricNo,
        role: updatedUser.role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/users/staff
router.get("/staff", async (req, res) => {
  try {
    const staff = await User.find({
      role: { $in: ["hod", "library", "examsofficer", "admin"] },
    }).select("-password");

    res.json(staff);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch staff" });
  }
});

// CHANGE PASSWORD - Protected route
router.put("/change-password/:userId", authenticate, async (req, res) => {
  try {
    // Only allow the user to change their own password
    if (req.user.id !== req.params.userId) {
      return res.status(403).json({ message: "Access denied" });
    }

    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res
        .status(400)
        .json({ message: "Current and new password are required" });
    }

    if (newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: "New password must be at least 6 characters" });
    }

    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    // Hash new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    user.password = hashedNewPassword;
    await user.save();

    res.json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
