const csv = require("csvtojson");
const mongoose = require("mongoose");
require("dotenv").config();

const Artifact = require("./models/Artifact");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"));

async function importCSV() {
  const data = await csv().fromFile("dataset.csv");

  const artifacts = data.map((item, i) => ({
  name: item.name && item.name !== "Unknown"
    ? item.name
    : `Unknown_${i}`,   // 👈 makes name unique

  category: item.category || "General",
  era: item.era || "Unknown",
  description: item.description || "No description",
  image: "",
  searchCount: 0
}));

await Artifact.insertMany(artifacts, { ordered: false });



  console.log("Data Imported!");
  process.exit();
}

importCSV();
