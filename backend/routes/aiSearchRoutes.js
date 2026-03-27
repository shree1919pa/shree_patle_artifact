const express = require("express");
const axios = require("axios");
const upload = require("../middleware/uploadMiddleware");
const Artifact = require("../models/Artifact");
const FormData = require("form-data");
const fs = require("fs");

const router = express.Router();

router.post("/search-by-image", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    // Read image as buffer (IMPORTANT FIX)
    const imageBuffer = fs.readFileSync(req.file.path);

    const formData = new FormData();
    formData.append("image", imageBuffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype
    });

    // Send to Python AI server
    const aiResponse = await axios.post(
  "http://localhost:8000/predict",
  formData,
  {
    headers: formData.getHeaders(),
    maxBodyLength: Infinity,
    maxContentLength: Infinity
  }
);


    const { predicted_artifact, confidence } = aiResponse.data;

    const artifact = await Artifact.findOne({
      name: { $regex: predicted_artifact, $options: "i" }
    });

    res.json({
      ai: { predicted_artifact, confidence },
      artifact
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "AI image search failed" });
  }
});

module.exports = router;
