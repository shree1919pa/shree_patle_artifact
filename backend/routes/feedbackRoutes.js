const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");

/* ===== ADD FEEDBACK ===== */
router.post("/", async (req, res) => {
  try {
    const { user, artifactId, artifactName, rating, comment } = req.body;

    if (!user || !artifactId || !rating) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const feedback = await Feedback.create({
      user,
      artifactId,
      artifactName,
      rating,
      comment
    });

    res.json({ message: "Feedback saved", feedback });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

/* ===== GET ALL FEEDBACK ===== */
router.get("/", async (req, res) => {
  try {
    const data = await Feedback.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;