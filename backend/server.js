require("dotenv").config(); // MUST BE FIRST

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const artifactRoutes = require("./routes/artifactRoutes");

const copilotRoutes = require("./routes/copilotRoutes");
const historyRoutes = require("./routes/historyRoutes");
const app = express();

/* ==============================
   CONNECT DATABASE
============================== */
connectDB();

/* ==============================
   MIDDLEWARE
============================== */
app.use(cors());
app.use(express.json()); // Required for POST body

/* ==============================
   SERVE UPLOADED IMAGES
============================== */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ==============================
   API ROUTES
============================== */
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/artifacts", artifactRoutes);
app.use("/api/copilot", copilotRoutes);
app.use("/api/history", historyRoutes);
/* ==============================
   TEST ROUTE
============================== */
app.get("/", (req, res) => {
  res.send("AI Museum Backend Running 🚀");
});

/* ==============================
   START SERVER
============================== */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
