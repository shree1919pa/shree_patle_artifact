const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  user: { type: String, required: true },
  artifactId: { type: mongoose.Schema.Types.ObjectId, ref: "Artifact" },
  artifactName: String,
  rating: { type: Number, required: true },
  comment: String
}, { timestamps: true });

module.exports = mongoose.model("Feedback", feedbackSchema);