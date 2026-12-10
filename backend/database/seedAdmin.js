require("dotenv").config();
const bcrypt = require("bcryptjs");
const pool = require("../src/config/db");

async function seedAdmin() {
  const name = "Admin Guru Monsakun";
  const email = "admin@monsakun.com";
  const plainPassword = "admin123";

  try {
    const passwordHash = await bcrypt.hash(plainPassword, 10);

    await pool.query(
      `INSERT INTO users (name, email, password_hash, role, grade_id)
       VALUES ($1, LOWER($2), $3, 'admin', NULL)
       ON CONFLICT (email) DO NOTHING`,
      [name, email, passwordHash],
    );

    console.log("✅ Akun admin siap dipakai!");
    console.log(`   Email    : ${email}`);
    console.log(`   Password : ${plainPassword}`);
  } catch (error) {
    console.error("❌ Gagal seed admin:", error.message);
  } finally {
    await pool.end();
  }
}

seedAdmin();
