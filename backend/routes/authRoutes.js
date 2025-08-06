const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/authController");

// POST /signup
router.post("/signup", async (req, res) => {
  try {
    console.log("✅ /signup route hit");
    console.log("📦 Request Body:", req.body);

    await signup(req, res);
  } catch (error) {
    console.error("❌ Signup Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /login
router.post("/login", async (req, res) => {
  try {
    console.log("✅ /login route hit");
    console.log("📦 Request Body:", req.body);

    await login(req, res);
  } catch (error) {
    console.error("❌ Login Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
