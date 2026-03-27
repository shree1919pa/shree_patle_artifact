const express = require("express");
const Artifact = require("../models/Artifact");
const SearchHistory = require("../models/SearchHistory");
const upload = require("../middleware/uploadMiddleware");
const axios = require("axios");

const router = express.Router();

/* ======================================
   ADD ARTIFACT (ADMIN)
====================================== */
router.post("/add", upload.single("image"), async (req, res) => {
  try {

    const { name, description, category, era } = req.body;

    if (!name || !category || !era) {
      return res.status(400).json({
        message: "Name, category and era are required"
      });
    }

    const exists = await Artifact.findOne({ name });

    if (exists) {
      return res.status(400).json({
        message: "Artifact already exists"
      });
    }

    const artifact = await Artifact.create({
      name,
      description,
      category,
      era,
      image: req.file ? `/uploads/${req.file.filename}` : "",
      searchCount: 0
    });

    res.status(201).json({
      message: "Artifact added successfully",
      artifact
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


/* ======================================
   GET ALL ARTIFACTS (FILTER SUPPORT)
====================================== */
router.get("/", async (req, res) => {

  try {

    const { era, category, name } = req.query;

    let filter = {};

    if (era) {
      filter.era = { $regex: era, $options: "i" };
    }

    if (category) {
      filter.category = { $regex: category, $options: "i" };
    }

    if (name) {
      filter.name = { $regex: name, $options: "i" };
    }

    const artifacts = await Artifact.find(filter)
      .sort({ createdAt: -1 });

    res.json(artifacts);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


/* ======================================
   SEARCH ARTIFACT BY NAME
   (DATABASE → OLLAMA AI)
====================================== */
router.get("/search", async (req, res) => {

  try {

    const { name } = req.query;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Artifact name is required"
      });
    }

    /* 1️⃣ SEARCH IN DATABASE */

    const artifact = await Artifact.findOne({
      name: { $regex: name, $options: "i" }
    });

    if (artifact) {

      artifact.searchCount += 1;
      await artifact.save();

      /* Save search history */
      await SearchHistory.create({
        artifactName: artifact.name
      });

      return res.json({
        name: artifact.name,
        description: artifact.description,
        category: artifact.category,
        era: artifact.era,
        image: artifact.image,
        aiGenerated: false
      });

    }

    /* 2️⃣ OLLAMA AI FALLBACK */

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3",
        prompt: `Explain the historical artifact "${name}" in a short museum style description.`,
        stream: false
      }
    );

    const aiText = response.data.response;

    /* Save history */

    await SearchHistory.create({
      artifactName: name
    });

    return res.json({
      name: name,
      description: aiText,
      category: "AI Generated",
      era: "Unknown",
      image: "",
      aiGenerated: true
    });

  } catch (error) {

    console.error("Artifact Search Error:", error);

    res.status(500).json({
      message: "Unable to fetch artifact information"
    });

  }

});


/* ======================================
   TOP SEARCHED ARTIFACTS
====================================== */
router.get("/top-searched", async (req, res) => {

  try {

    const artifacts = await Artifact.find({
      searchCount: { $gt: 0 }
    })
      .sort({ searchCount: -1 })
      .limit(5);

    res.json(artifacts);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

});


/* ======================================
   UPDATE ARTIFACT (ADMIN)
====================================== */
router.put("/:id", upload.single("image"), async (req, res) => {

  try {

    const updateData = {
      name: req.body.name,
      description: req.body.description,
      category: req.body.category,
      era: req.body.era
    };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const updatedArtifact = await Artifact.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedArtifact) {
      return res.status(404).json({
        message: "Artifact not found"
      });
    }

    res.json({
      message: "Artifact updated successfully",
      artifact: updatedArtifact
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


/* ======================================
   DELETE ARTIFACT
====================================== */
router.delete("/:id", async (req, res) => {

  try {

    const deleted = await Artifact.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Artifact not found"
      });
    }

    res.json({
      message: "Artifact deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


/* ======================================
   GET ARTIFACT BY ID
====================================== */
router.get("/:id", async (req, res) => {

  try {

    const artifact = await Artifact.findById(req.params.id);

    if (!artifact) {
      return res.status(404).json({
        message: "Artifact not found"
      });
    }

    res.json(artifact);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});


const { translateText } = require("../services/ollamaService");

router.post("/translate", async (req, res) => {
  try {
    const { text, language } = req.body;

    const translated = await translateText(text, language);

    res.json({ translated });
  } catch (err) {
    res.status(500).json({ message: "Translation failed" });
  }
});

module.exports = router;