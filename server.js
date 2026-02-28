require("module-alias/register");
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { connectDB } = require("@config/db");
const { logger } = require("@utils/logger");
const { errorHandler } = require("@middleware/errorHandler");
const trackerRoutes = require("@routes/trackerRoutes");


const app = express();
const PORT = process.env.PORT || 5000;


connectDB();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);                         // HTTP request logger (morgan)

// ── Routes ─────────────────────────────────────────────────
app.use("/api/tracker", trackerRoutes);

// ── Health Check ───────────────────────────────────────────
app.get("/", (req, res) => {
    res.json({ status: "ok", message: "IoT Tracker API is running 🚀" });
});

// ── 404 Handler ────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({ status: "error", message: "Route not found" });
});

// ── Global Error Handler (must be last) ───────────────────
app.use(errorHandler);

// ── Start Server ───────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 ENV: ${process.env.NODE_ENV || "development"}`);
});
