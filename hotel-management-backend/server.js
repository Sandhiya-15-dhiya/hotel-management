const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const hotelRoutes = require("./routes/hotelRoutes");

const app = express();
const uploadDirectory = path.join(__dirname, "uploads");

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(uploadDirectory));
app.use("/api/hotels", hotelRoutes);

app.get("/", (_req, res) => {
  res.json({ message: "Stayora Hotel Management API is running", status: "ok" });
});

app.get("/api/health", async (_req, res) => {
  try {
    const pool = require("./db");
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (error) {
    res.status(503).json({ status: "error", database: "unavailable", message: error.message });
  }
});

app.use((err, _req, res, _next) => {
  const status = err.code === "LIMIT_FILE_SIZE" ? 400 : 400;
  res.status(status).json({ message: err.message || "Request failed." });
});

const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, () => {
  console.log(`Stayora API running at http://localhost:${PORT}`);
  console.log(`Image uploads served from ${uploadDirectory}`);
});
