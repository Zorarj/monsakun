require("dotenv").config();

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL belum diatur. Salin backend/.env.example menjadi backend/.env.");
  }
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET wajib diisi dan minimal 32 karakter.");
  }

  const app = require("./app");
  const pool = require("./config/db");

  await pool.query("SELECT 1");
  console.log("Berhasil terhubung ke Supabase PostgreSQL.");

  const server = app.listen(PORT, () => {
    console.log(`Server Monsakun berjalan di http://localhost:${PORT}`);
  });

  const shutdown = (signal) => {
    console.log(`${signal} diterima. Menutup server...`);
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  };

  process.once("SIGINT", () => shutdown("SIGINT"));
  process.once("SIGTERM", () => shutdown("SIGTERM"));
}

startServer().catch(async (error) => {
  console.error("Gagal menjalankan backend:", error.message);
  try {
    const pool = require("./config/db");
    await pool.end();
  } catch {
    // Pool may not have been initialized when environment validation fails.
  }
  process.exit(1);
});
