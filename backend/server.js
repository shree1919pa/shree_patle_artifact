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
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();

/* ==============================
   CONNECT DATABASE
============================== */
connectDB();

/* ==============================
   MIDDLEWARE
============================== */
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ==============================
   STATIC FILES (IMAGES)
============================== */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ==============================
   ROUTES
============================== */
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/artifacts", artifactRoutes);
app.use("/api/copilot", copilotRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/feedback", feedbackRoutes);

/* ==============================
   TEST ROUTE
============================== */
app.get("/", (req, res) => {
  res.send("🚀 AI Museum Backend Running");
});

/* ==============================
   ERROR HANDLING (IMPORTANT)
============================== */
app.use((err, req, res, next) => {
  console.error("🔥 SERVER ERROR:", err);
  res.status(500).json({
    message: "Internal Server Error",
    error: err.message
  });
});

/* ==============================
   START SERVER
============================== */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});