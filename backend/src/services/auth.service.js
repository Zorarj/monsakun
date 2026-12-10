const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userRepository = require("../repositories/user.repository");

const createHttpError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const generateToken = (user) => {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

const registerStudent = async ({ name, email, password, grade_id }) => {
  if (!name || !email || !password) {
    throw createHttpError(400, "Nama, email, dan password wajib diisi");
  }

  if (password.length < 6) {
    throw createHttpError(400, "Password minimal 6 karakter");
  }

  const existingUser = await userRepository.findByEmail(email);
  if (existingUser) {
    throw createHttpError(409, "Email sudah terdaftar");
  }

  let validatedGradeId = null;
  if (grade_id !== undefined && grade_id !== null && grade_id !== "") {
    const grade = await userRepository.findGradeById(grade_id);
    if (!grade) {
      throw createHttpError(400, "Kelas (grade_id) tidak valid");
    }
    validatedGradeId = grade.id;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const createdUser = await userRepository.createUser({
    name: name.trim(),
    email: email.trim(),
    passwordHash,
    role: "student",
    gradeId: validatedGradeId,
  });

  const userProfile = await userRepository.findById(createdUser.id);
  const token = generateToken(userProfile);

  return { token, user: userProfile };
};

const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw createHttpError(400, "Email dan password wajib diisi");
  }

  const user = await userRepository.findByEmail(email.trim());
  if (!user) {
    throw createHttpError(401, "Email atau password salah");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);
  if (!isPasswordValid) {
    throw createHttpError(401, "Email atau password salah");
  }

  const token = generateToken(user);

  // Hapus password_hash sebelum dikirim ke client
  const { password_hash, ...safeUser } = user;

  return { token, user: safeUser };
};

const getCurrentUser = async (userId) => {
  const user = await userRepository.findById(userId);
  if (!user) {
    throw createHttpError(404, "Pengguna tidak ditemukan");
  }
  return user;
};

module.exports = {
  registerStudent,
  loginUser,
  getCurrentUser,
};
