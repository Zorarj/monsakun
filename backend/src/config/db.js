const { Pool } = require("pg");

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL belum diatur. Salin backend/.env.example menjadi backend/.env.");
}

const pool = new Pool({
  connectionString,
  // Supabase cloud PostgreSQL requires an SSL connection.
  ssl: process.env.DB_SSL === "false" ? false : { rejectUnauthorized: false },
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL client error:", error.message);
});

module.exports = pool;
