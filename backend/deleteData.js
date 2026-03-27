require("dotenv").config();
const mongoose = require("mongoose");
const Artifact = require("./models/Artifact");

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log("MongoDB Connected");

  await Artifact.deleteMany({});

  console.log("Old dataset deleted ✅");
  process.exit();
});