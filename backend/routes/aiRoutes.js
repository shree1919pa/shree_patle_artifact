const express = require("express");
const upload = require("../middleware/uploadMiddleware");
const { analyzeArtifactImage } = require("../services/aiService");

const router = express.Router();

/* =========================
   SEARCH ARTIFACT BY IMAGE
========================= */
router.post("/search-by-image", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image required" });
    }

    // AI logic (for now mock / OpenAI later)
    const result = await analyzeArtifactImage(req.file.path);

    res.json({
      ...result,
      aiGenerated: true
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Image analysis failed" });
  }
});

module.exports = router;
