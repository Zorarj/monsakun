const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const authRoutes = require("./routes/auth.routes");
const learningRoutes = require("./routes/learning.routes");
const adminQuestionRoutes = require("./routes/adminQuestion.routes");

const app = express();

// Middleware global
app.use(cors());
app.use(express.json());

// Endpoint tes server & koneksi database
app.get("/api/health", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        NOW() AS server_time,
        (SELECT COUNT(*)::int FROM information_schema.tables WHERE table_schema = 'public') AS total_tables
    `);

    res.status(200).json({
      success: true,
      message: "Backend Monsakun & Supabase PostgreSQL terhubung!",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal terhubung ke database",
      error: error.message,
    });
  }
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", learningRoutes);
app.use("/api/admin/questions", adminQuestionRoutes);

// Handler route tidak ditemukan (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan`,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Terjadi kesalahan internal server",
  });
});

module.exports = app;
