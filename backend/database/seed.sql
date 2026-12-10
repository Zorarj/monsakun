-- ============================================================
-- SEED DATA MASTER MONSAKUN (Grades, Subjects, Levels)
-- ============================================================

-- 1. Seed Kelas 4, 5, 6
INSERT INTO grades (grade_number, name) VALUES
  (4, 'Kelas 4 SD'),
  (5, 'Kelas 5 SD'),
  (6, 'Kelas 6 SD')
ON CONFLICT (grade_number) DO NOTHING;

-- 2. Seed Mata Pelajaran Utama (Multi-subject ready)
INSERT INTO subjects (name, slug, description, is_active) VALUES
  ('Matematika', 'matematika', 'Pembelajaran menyusun soal cerita matematika interaktif', TRUE)
ON CONFLICT (slug) DO NOTHING;

-- 3. Seed Minimal 3 Level untuk Setiap Kelas (Total 9 Level)
-- Kelas 4
INSERT INTO levels (subject_id, grade_id, level_number, title, description, passing_score)
VALUES
  (
    (SELECT id FROM subjects WHERE slug = 'matematika'),
    (SELECT id FROM grades WHERE grade_number = 4),
    1, 'Penjumlahan & Pengurangan Dasar', 'Menyusun soal cerita operasi hitung sederhana.', 70
  ),
  (
    (SELECT id FROM subjects WHERE slug = 'matematika'),
    (SELECT id FROM grades WHERE grade_number = 4),
    2, 'Perkalian & Pembagian', 'Menyusun soal cerita perkalian dan pembagian bilangan cacah.', 70
  ),
  (
    (SELECT id FROM subjects WHERE slug = 'matematika'),
    (SELECT id FROM grades WHERE grade_number = 4),
    3, 'Operasi Hitung Campuran', 'Menyusun soal cerita dua langkah operasi hitung.', 75
  )
ON CONFLICT (subject_id, grade_id, level_number) DO NOTHING;

-- Kelas 5
INSERT INTO levels (subject_id, grade_id, level_number, title, description, passing_score)
VALUES
  (
    (SELECT id FROM subjects WHERE slug = 'matematika'),
    (SELECT id FROM grades WHERE grade_number = 5),
    1, 'Pecahan & Desimal', 'Menyusun soal cerita penjumlahan dan pengurangan pecahan.', 70
  ),
  (
    (SELECT id FROM subjects WHERE slug = 'matematika'),
    (SELECT id FROM grades WHERE grade_number = 5),
    2, 'Kecepatan, Jarak, dan Waktu', 'Menyusun soal cerita hubungan jarak, waktu, dan kecepatan.', 70
  ),
  (
    (SELECT id FROM subjects WHERE slug = 'matematika'),
    (SELECT id FROM grades WHERE grade_number = 5),
    3, 'Skala & Perbandingan', 'Menyusun soal cerita perbandingan sederhana dan skala.', 75
  )
ON CONFLICT (subject_id, grade_id, level_number) DO NOTHING;

-- Kelas 6
INSERT INTO levels (subject_id, grade_id, level_number, title, description, passing_score)
VALUES
  (
    (SELECT id FROM subjects WHERE slug = 'matematika'),
    (SELECT id FROM grades WHERE grade_number = 6),
    1, 'Bilangan Bulat Negatif', 'Menyusun soal cerita suhu, ketinggian, dan selisih bilangan bulat.', 70
  ),
  (
    (SELECT id FROM subjects WHERE slug = 'matematika'),
    (SELECT id FROM grades WHERE grade_number = 6),
    2, 'Lingkaran & Bangun Ruang', 'Menyusun soal cerita keliling, luas, dan volume bangun ruang.', 70
  ),
  (
    (SELECT id FROM subjects WHERE slug = 'matematika'),
    (SELECT id FROM grades WHERE grade_number = 6),
    3, 'Pengolahan Data & Persentase', 'Menyusun soal cerita rata-rata, diskon, dan persentase.', 75
  )
ON CONFLICT (subject_id, grade_id, level_number) DO NOTHING;