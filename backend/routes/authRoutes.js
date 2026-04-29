const express = require("express");
const router = express.Router();

const User = require("../models/User");
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {
  try {
    const { name, phone, role, location } = req.body;

    // Basic validation
    if (!phone) {
      return res.status(400).json({ error: "Phone is required" });
    }

    let user = await User.findOne({ phone });

    // Create user if not exists
    if (!user) {
      user = await User.create({
        name: name || "User",
        phone,
        role: role || "victim",
        location: location || { lat: 0, lng: 0 },
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secret"
    );

    res.json({ token, user });

  } catch (err) {
    console.error("AUTH ERROR:", err);
    res.status(500).json({ error: err.message }); // 👈 important
  }
});

module.exports = router;