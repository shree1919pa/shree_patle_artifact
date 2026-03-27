require("dotenv").config();
const mongoose = require("mongoose");
const Artifact = require("./models/Artifact");

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    const count = await Artifact.countDocuments();
    console.log("Total Artifacts:", count);

    const sample = await Artifact.find().limit(5);
    console.log("Sample Data:", sample);

    process.exit();
  })
  .catch(err => {
    console.log(err);
    process.exit();
  });
