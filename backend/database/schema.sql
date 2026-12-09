-- ============================================================
-- MONSAKUN DATABASE SCHEMA (Supabase PostgreSQL)
-- ============================================================

-- 1. Tabel Kelas (Grades: Kelas 4, 5, 6)
CREATE TABLE grades (
    id SERIAL PRIMARY KEY,
    grade_number INTEGER NOT NULL UNIQUE CHECK (grade_number IN (4, 5, 6)),
    name VARCHAR(50) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabel Mata Pelajaran (Multi-subject ready)
CREATE TABLE subjects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabel Pengguna (Siswa & Admin)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
    grade_id INTEGER REFERENCES grades(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Tabel Level Pembelajaran (Minimal 3 level per kelas per mapel)
CREATE TABLE levels (
    id SERIAL PRIMARY KEY,
    subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    grade_id INTEGER NOT NULL REFERENCES grades(id) ON DELETE CASCADE,
    level_number INTEGER NOT NULL CHECK (level_number >= 1),
    title VARCHAR(150) NOT NULL,
    description TEXT,
    passing_score INTEGER NOT NULL DEFAULT 70 CHECK (passing_score BETWEEN 0 AND 100),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (subject_id, grade_id, level_number)
);

-- 5. Tabel Bank Soal (Questions)
CREATE TABLE questions (
    id SERIAL PRIMARY KEY,
    level_id INTEGER NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
    instruction TEXT NOT NULL,
    hint TEXT,
    explanation TEXT,
    is_published BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Tabel Kartu Kalimat (Sentence Cards)
CREATE TABLE sentence_cards (
    id SERIAL PRIMARY KEY,
    question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    card_text TEXT NOT NULL,
    is_distractor BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Tabel Kombinasi Jawaban Benar (Multiple Correct Answers)
-- Menyimpan array ID dari sentence_cards secara berurutan, contoh: {101, 102, 103}
CREATE TABLE answer_combinations (
    id SERIAL PRIMARY KEY,
    question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    card_sequence INTEGER[] NOT NULL,
    feedback_message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Tabel Riwayat Pengerjaan Siswa (Learning History & Analytics)
CREATE TABLE student_attempts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    submitted_sequence INTEGER[] NOT NULL,
    is_correct BOOLEAN NOT NULL,
    score INTEGER NOT NULL DEFAULT 0 CHECK (score BETWEEN 0 AND 100),
    used_hint BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Tabel Ringkasan Progress per Level (Untuk Dashboard & Learning Path)
CREATE TABLE student_progress (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    level_id INTEGER NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
    completed_questions INTEGER NOT NULL DEFAULT 0,
    total_score INTEGER NOT NULL DEFAULT 0,
    is_completed BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (user_id, level_id)
);

-- ============================================================
-- INDEXES (Optimasi Query yang Sering Dipanggil)
-- ============================================================

CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_levels_subject_grade ON levels(subject_id, grade_id);
CREATE INDEX idx_questions_level_published ON questions(level_id, is_published);
CREATE INDEX idx_sentence_cards_question ON sentence_cards(question_id);
CREATE INDEX idx_answer_combinations_question ON answer_combinations(question_id);
CREATE INDEX idx_student_attempts_user_question ON student_attempts(user_id, question_id);
CREATE INDEX idx_student_attempts_created ON student_attempts(created_at DESC);
CREATE INDEX idx_student_progress_user ON student_progress(user_id);
