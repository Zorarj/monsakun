require("dotenv").config();
const bcrypt = require("bcryptjs");

async function seedAdmin() {
  const name = process.env.ADMIN_NAME || "Admin Guru Monsakun";
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const plainPassword = process.env.ADMIN_PASSWORD;

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL belum diatur di backend/.env.");
  }
  if (!email || !plainPassword) {
    throw new Error("ADMIN_EMAIL dan ADMIN_PASSWORD wajib diatur di backend/.env.");
  }
  if (plainPassword.length < 12) {
    throw new Error("ADMIN_PASSWORD harus memiliki minimal 12 karakter.");
  }

  const pool = require("../src/config/db");
  try {
    const passwordHash = await bcrypt.hash(plainPassword, 12);
    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash, role, grade_id)
       VALUES ($1, $2, $3, 'admin', NULL)
       ON CONFLICT (email) DO NOTHING
       RETURNING id`,
      [name, email, passwordHash],
    );

    if (result.rowCount > 0) {
      console.log(`Akun admin berhasil dibuat untuk ${email}.`);
    } else {
      console.log(`Akun ${email} sudah ada; tidak ada perubahan.`);
    }
  } finally {
    await pool.end();
  }
}

seedAdmin().catch((error) => {
  console.error("Gagal menyiapkan akun admin:", error.message);
  process.exitCode = 1;
});
