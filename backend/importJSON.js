require("dotenv").config();
const mongoose = require("mongoose");
const Artifact = require("./models/Artifact");

// ✅ Load JSON
const raw = require("./data/dataset.json");

/* =========================
   GET REAL ARRAY FROM JSON
========================= */

const data =
  raw?.dataset?.records ||   // ⭐ YOUR FILE STRUCTURE
  raw?.records ||
  raw?.data ||
  raw;

/* =========================
   CONNECT DB
========================= */

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log("MongoDB Connected");

  if (!Array.isArray(data)) {
    console.log("❌ JSON does not contain array");
    process.exit();
  }

  /* =========================
     FORMAT DATA FOR MONGO
  ========================= */

  const formatted = data.map((item, i) => ({
    name: item.name || `Unknown_${i}`,
    category: item.category || "General",
    era: item.era || "Unknown",
    description: item.description || "No description",

    // ⭐ IMPORTANT → use image_url
    image: item.image_url || "",

    searchCount: 0
  }));

  await Artifact.insertMany(formatted, { ordered: false });

  console.log("✅ JSON Data Imported Successfully");
  process.exit();
});