import { mockQuestions } from '../data/mockQuestions';

const BASE_URL = 'http://localhost:5000/api';
const USE_MOCK_QUESTIONS = true; // soal belum ada API-nya

// Fungsi umum untuk memanggil backend
async function request(path, options = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.message);
  }
  return json.data;
}

// ===== AUTH =====
export function registerUser(body) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export function loginUser(body) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export function getMe() {
  return request('/auth/me');
}

// Simpan dan hapus sesi login di browser
export function saveSession({ token, user }) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

export function getUser() {
  const raw = localStorage.getItem('user');
  return raw ? JSON.parse(raw) : null;
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

// ===== SOAL (sementara data palsu) =====
export async function getQuestions(grade, level) {
  if (USE_MOCK_QUESTIONS) {
    return mockQuestions.filter(
      (q) => q.grade === Number(grade) && q.level === Number(level)
    );
  }
  return request(`/questions?grade=${grade}&level=${level}`);
}