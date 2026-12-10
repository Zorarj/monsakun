require("dotenv").config();
const app = require("./app");
const pool = require("./config/db");

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await pool.query("SELECT 1");
    console.log("✅ Berhasil terhubung ke Supabase PostgreSQL");

    app.listen(PORT, () => {
      console.log(`🚀 Server Monsakun berjalan di http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Gagal konek ke database:", error.message);
    process.exit(1);
  }
}

startServer();
