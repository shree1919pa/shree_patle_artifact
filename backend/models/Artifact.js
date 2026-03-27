const mongoose = require("mongoose");

const artifactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    category: String,
    era: String,
    description: String,
    image: String,

    // ⭐ IMPORTANT
    searchCount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);


module.exports = mongoose.model("Artifact", artifactSchema);
