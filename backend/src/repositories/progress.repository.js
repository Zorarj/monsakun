const pool = require("../config/db");

const createAttempt = async ({
  userId,
  questionId,
  submittedSequence,
  isCorrect,
  score,
  usedHint,
}) => {
  const result = await pool.query(
    `INSERT INTO student_attempts
       (user_id, question_id, submitted_sequence, is_correct, score, used_hint)
     VALUES ($1, $2, $3::int[], $4, $5, $6)
     RETURNING id, user_id, question_id, submitted_sequence, is_correct, score, used_hint, created_at`,
    [userId, questionId, submittedSequence, isCorrect, score, usedHint],
  );

  return result.rows[0];
};

const recalculateAndUpsertProgress = async (userId, levelId) => {
  // Hitung skor terbaik per soal yang sudah dipublish pada level tersebut
  const statsResult = await pool.query(
    `WITH level_questions AS (
       SELECT id FROM questions WHERE level_id = $2 AND is_published = TRUE
     ),
     best_per_question AS (
       SELECT
         sa.question_id,
         MAX(sa.score) AS best_score,
         BOOL_OR(sa.is_correct) AS ever_correct
       FROM student_attempts sa
       JOIN level_questions lq ON sa.question_id = lq.id
       WHERE sa.user_id = $1
       GROUP BY sa.question_id
     )
     SELECT
       (SELECT COUNT(*)::int FROM level_questions) AS total_questions,
       COALESCE((SELECT COUNT(*)::int FROM best_per_question WHERE ever_correct = TRUE), 0) AS completed_questions,
       COALESCE((SELECT SUM(best_score)::int FROM best_per_question), 0) AS sum_best_score,
       (SELECT passing_score FROM levels WHERE id = $2) AS passing_score`,
    [userId, levelId],
  );

  const stats = statsResult.rows[0];
  const totalQuestions = stats.total_questions;
  const completedQuestions = stats.completed_questions;
  const averageScore =
    totalQuestions > 0 ? Math.round(stats.sum_best_score / totalQuestions) : 0;
  const isCompleted = totalQuestions > 0 && averageScore >= stats.passing_score;

  const upsertResult = await pool.query(
    `INSERT INTO student_progress
       (user_id, level_id, completed_questions, total_score, is_completed, updated_at)
     VALUES ($1, $2, $3, $4, $5, NOW())
     ON CONFLICT (user_id, level_id)
     DO UPDATE SET
       completed_questions = EXCLUDED.completed_questions,
       total_score = EXCLUDED.total_score,
       is_completed = EXCLUDED.is_completed,
       updated_at = NOW()
     RETURNING id, user_id, level_id, completed_questions, total_score, is_completed, updated_at`,
    [userId, levelId, completedQuestions, averageScore, isCompleted],
  );

  return {
    ...upsertResult.rows[0],
    total_questions: totalQuestions,
    passing_score: stats.passing_score,
  };
};

const findProgressByUser = async ({
  userId,
  gradeNumber = null,
  subjectSlug = "matematika",
}) => {
  const params = [userId, subjectSlug];
  let gradeFilter = "";

  if (gradeNumber !== null) {
    params.push(gradeNumber);
    gradeFilter = `AND g.grade_number = $${params.length}`;
  }

  const result = await pool.query(
    `SELECT
       l.id AS level_id,
       l.level_number,
       l.title AS level_title,
       l.description AS level_description,
       l.passing_score,
       g.id AS grade_id,
       g.grade_number,
       g.name AS grade_name,
       s.name AS subject_name,
       s.slug AS subject_slug,
       (
         SELECT COUNT(*)::int
         FROM questions q
         WHERE q.level_id = l.id AND q.is_published = TRUE
       ) AS total_questions,
       COALESCE(sp.completed_questions, 0) AS completed_questions,
       COALESCE(sp.total_score, 0) AS total_score,
       COALESCE(sp.is_completed, FALSE) AS is_completed,
       sp.updated_at
     FROM levels l
     JOIN grades g ON l.grade_id = g.id
     JOIN subjects s ON l.subject_id = s.id
     LEFT JOIN student_progress sp
       ON sp.level_id = l.id AND sp.user_id = $1
     WHERE s.slug = $2 AND s.is_active = TRUE ${gradeFilter}
     ORDER BY g.grade_number ASC, l.level_number ASC`,
    params,
  );

  return result.rows;
};

const findHistoryByUser = async ({ userId, limit = 50, offset = 0 }) => {
  const result = await pool.query(
    `SELECT
       sa.id,
       sa.question_id,
       sa.submitted_sequence,
       sa.is_correct,
       sa.score,
       sa.used_hint,
       sa.created_at,
       q.instruction,
       q.explanation,
       l.id AS level_id,
       l.level_number,
       l.title AS level_title,
       g.grade_number,
       g.name AS grade_name,
       s.name AS subject_name,
       COALESCE(
         (
           SELECT json_agg(
             json_build_object('id', sc.id, 'card_text', sc.card_text)
             ORDER BY ord.pos
           )
           FROM unnest(sa.submitted_sequence) WITH ORDINALITY AS ord(card_id, pos)
           LEFT JOIN sentence_cards sc ON sc.id = ord.card_id
         ),
         '[]'::json
       ) AS submitted_cards
     FROM student_attempts sa
     JOIN questions q ON sa.question_id = q.id
     JOIN levels l ON q.level_id = l.id
     JOIN grades g ON l.grade_id = g.id
     JOIN subjects s ON l.subject_id = s.id
     WHERE sa.user_id = $1
     ORDER BY sa.created_at DESC
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset],
  );

  return result.rows;
};

module.exports = {
  createAttempt,
  recalculateAndUpsertProgress,
  findProgressByUser,
  findHistoryByUser,
};
