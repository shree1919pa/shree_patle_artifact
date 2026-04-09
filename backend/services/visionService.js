const axios = require("axios");
const fs = require("fs");

async function analyzeImage(imagePath) {
  try {
    const imageBase64 = fs.readFileSync(imagePath, {
      encoding: "base64"
    });

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llava",
        prompt: `
Identify this object.
Give:
- Name
- Category
- Era
- Short description
        `,
        images: [imageBase64],
        stream: false
      }
    );

    const text = response.data.response;

    return {
      name: extractName(text),
      description: text,
      category: "AI Detected",
      era: "Unknown"
    };

  } catch (error) {
    console.error("Ollama Vision Error:", error.message);

    return {
      name: "Unknown Artifact",
      description: "Unable to analyze image using AI",
      category: "Unknown",
      era: "Unknown"
    };
  }
}

/* Extract name */
function extractName(text) {
  const firstLine = text.split("\n")[0];
  return firstLine.replace(/[^a-zA-Z0-9 ]/g, "");
}

module.exports = { analyzeImage };