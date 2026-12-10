const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // Wajib untuk koneksi cloud Supabase
  },
});

pool.on("error", (err) => {
  console.error("Unexpected PostgreSQL client error:", err.message);
});

module.exports = pool;
