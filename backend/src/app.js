const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const authRoutes = require("./routes/auth.routes");

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Requests from tools such as curl/Postman may not include an Origin header.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin tidak diizinkan oleh kebijakan CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json({ limit: "1mb" }));

// Endpoint untuk memeriksa server dan koneksi Supabase PostgreSQL.
app.get("/api/health", async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT
        NOW() AS server_time,
        (SELECT COUNT(*)::int
         FROM information_schema.tables
         WHERE table_schema = 'public' AND table_type = 'BASE TABLE') AS total_tables
    `);

    res.status(200).json({
      success: true,
      message: "Backend Monsakun dan Supabase PostgreSQL terhubung.",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

app.use("/api/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan`,
  });
});

app.use((error, req, res, next) => {
  console.error("API error:", error);
  const statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;
  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? "Terjadi kesalahan pada server" : error.message,
  });
});

module.exports = app;
