const pool = require("../config/db");

const findByEmail = async (email) => {
  const result = await pool.query(
    `SELECT u.id, u.name, u.email, u.password_hash, u.role, u.grade_id,
            g.grade_number, g.name AS grade_name
     FROM users u
     LEFT JOIN grades g ON u.grade_id = g.id
     WHERE LOWER(u.email) = LOWER($1)`,
    [email],
  );
  return result.rows[0] || null;
};

const findById = async (id) => {
  const result = await pool.query(
    `SELECT u.id, u.name, u.email, u.role, u.grade_id,
            g.grade_number, g.name AS grade_name, u.created_at
     FROM users u
     LEFT JOIN grades g ON u.grade_id = g.id
     WHERE u.id = $1`,
    [id],
  );
  return result.rows[0] || null;
};

const findGradeById = async (gradeId) => {
  const result = await pool.query(
    "SELECT id, grade_number, name FROM grades WHERE id = $1",
    [gradeId],
  );
  return result.rows[0] || null;
};

const createUser = async ({
  name,
  email,
  passwordHash,
  role = "student",
  gradeId = null,
}) => {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role, grade_id)
     VALUES ($1, LOWER($2), $3, $4, $5)
     RETURNING id, name, email, role, grade_id, created_at`,
    [name, email, passwordHash, role, gradeId],
  );
  return result.rows[0];
};

module.exports = {
  findByEmail,
  findById,
  findGradeById,
  createUser,
};
