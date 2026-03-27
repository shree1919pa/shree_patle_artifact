const axios = require("axios");

const OLLAMA_URL = "http://127.0.0.1:11434/api/generate";

/* ======================================
   🧠 GENERATE ARTIFACT INFO (AI)
====================================== */
async function generateArtifactInfo(name) {
  try {
    const response = await axios.post(OLLAMA_URL, {
      model: "llama3",
      prompt: `
Explain the historical artifact "${name}" in simple museum format.

Give:
- Name
- Category
- Era
- Description (short and clear)
      `,
      stream: false
    });

    const text = response.data.response;

    return {
      name: name,
      description: text,
      category: "AI Generated",
      era: "Unknown"
    };

  } catch (error) {
    console.error("Ollama generate error:", error.message);

    return {
      name: name,
      description: "AI service unavailable",
      category: "Unknown",
      era: "Unknown"
    };
  }
}

/* ======================================
   🌐 TRANSLATE TEXT
====================================== */
async function translateText(text, language) {
  try {
    const response = await axios.post(OLLAMA_URL, {
      model: "llama3",
      prompt: `
Translate the following text into ${language}.
Keep it simple and accurate.

TEXT:
${text}
      `,
      stream: false
    });

    return response.data.response.trim();

  } catch (error) {
    console.error("Ollama translate error:", error.message);
    return text; // fallback
  }
}

module.exports = {
  generateArtifactInfo,
  translateText
};