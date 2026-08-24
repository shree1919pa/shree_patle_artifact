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
   GET ALL ARTIFACTS (FILTER)
====================================== */
router.get("/", async (req, res) => {
  try {
    const { era, category, name } = req.query;

    let filter = {};

    if (era) filter.era = { $regex: era, $options: "i" };
    if (category) filter.category = { $regex: category, $options: "i" };
    if (name) filter.name = { $regex: name, $options: "i" };

    const artifacts = await Artifact.find(filter).sort({ createdAt: -1 });

    res.json(artifacts);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


/* ======================================
   SEARCH BY NAME (DB → OLLAMA)
====================================== */
router.get("/search", async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({ message: "Name required" });
    }

    const artifact = await Artifact.findOne({
      name: { $regex: name, $options: "i" }
    });

    /* ✅ FOUND IN DB */
    if (artifact) {
      artifact.searchCount += 1;
      await artifact.save();

      await SearchHistory.create({ artifactName: artifact.name });

      return res.json({
        ...artifact._doc,
        aiGenerated: false
      });
    }

    /* 🤖 OLLAMA FALLBACK */
    let aiText = "AI service unavailable";

    try {
      const response = await axios.post(
        "http://localhost:11434/api/generate",
        {
          model: "llama3",
          prompt: `Explain the historical artifact "${name}" in short.`,
          stream: false
        }
      );

      aiText = response.data.response;

    } catch (err) {
      console.error("Ollama error:", err.message);
    }

    await SearchHistory.create({ artifactName: name });

    return res.json({
      name,
      description: aiText,
      category: "AI Generated",
      era: "Unknown",
      image: "",
      aiGenerated: true
    });

  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Search failed" });
  }
});


/* ======================================
   🔥 SEARCH BY IMAGE (UPLOAD / CAMERA)
====================================== */
router.post("/search-image", upload.single("image"), async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({ message: "Image required" });
    }

    const imagePath = `/uploads/${req.file.filename}`;

    /* 1️⃣ TRY DB MATCH */
    let artifact = await Artifact.findOne({ image: imagePath });

    if (artifact) {
      artifact.searchCount += 1;
      await artifact.save();

      await SearchHistory.create({ artifactName: artifact.name });

      return res.json({
        ...artifact._doc,
        aiGenerated: false
      });
    }

    /* 2️⃣ AI IDENTIFICATION */
    let aiResult = {
      name: "Unknown Artifact",
      description: "AI could not identify",
      category: "Unknown",
      era: "Unknown"
    };

    try {
      const response = await axios.post(
        "http://localhost:11434/api/generate",
        {
          model: "llama3",
          prompt: "Identify this artifact image and give name, era, category, description.",
          stream: false
        }
      );

      aiResult.description = response.data.response;

    } catch (err) {
      console.error("Ollama image error:", err.message);
    }

    await SearchHistory.create({ artifactName: aiResult.name });

    return res.json({
      ...aiResult,
      image: imagePath,
      aiGenerated: true
    });

  } catch (error) {
    console.error("Image search error:", error);
    res.status(500).json({ message: "Image search failed" });
  }
});


/* ======================================
   TOP SEARCHED
====================================== */
router.get("/top-searched", async (req, res) => {
  try {
    const data = await Artifact.find({ searchCount: { $gt: 0 } })
      .sort({ searchCount: -1 })
      .limit(5);

    res.json(data);

  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
});


/* ======================================
   UPDATE
====================================== */
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    let updateData = {
      name: req.body.name,
      description: req.body.description,
      category: req.body.category,
      era: req.body.era
    };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const updated = await Artifact.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


/* ======================================
   DELETE
====================================== */
router.delete("/:id", async (req, res) => {
  try {
    await Artifact.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


/* ======================================
   GET BY ID
====================================== */
router.get("/:id", async (req, res) => {
  try {
    const artifact = await Artifact.findById(req.params.id);
    res.json(artifact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ======================================
   TRANSLATE
====================================== */
router.post("/translate", async (req, res) => {

  const { text, language } = req.body;

  try {

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3",
        prompt: `Translate the following text into ${language}:

${text}`,
        stream: false
      }
    );

    res.json({
      translated: response.data.response
    });

  } catch (err) {

    console.error("Translate error:", err.message);

    res.json({
      translated: text // fallback original text
    });

  }

});
module.exports = router;