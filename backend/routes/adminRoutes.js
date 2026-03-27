const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

/* ======================
   ADMIN LOGIN (DEMO)
====================== */
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  // DEMO ADMIN CREDENTIALS
  if (email === "admin@museum.com" && password === "admin123") {
    const token = jwt.sign(
      { role: "admin", email },
      process.env.JWT_SECRET || "adminsecret",
      { expiresIn: "1d" }
    );

    return res.json({
      message: "Admin login successful",
      token
    });
  }

  return res.status(401).json({ message: "Invalid admin credentials" });
});

/* ======================
   VIEW ALL USERS
====================== */
router.get("/users", async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ======================
   BLOCK / UNBLOCK USER
====================== */
router.put("/block-user/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    res.json({
      message: user.isBlocked
        ? "User blocked successfully"
        : "User unblocked successfully",
      isBlocked: user.isBlocked
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
