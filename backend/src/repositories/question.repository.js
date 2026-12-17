const pool = require("../config/db");

const findLevels = async ({
  gradeNumber = null,
  subjectSlug = "matematika",
}) => {
  const params = [subjectSlug];
  let gradeFilter = "";

  if (gradeNumber !== null) {
    params.push(gradeNumber);
    gradeFilter = `AND g.grade_number = $${params.length}`;
  }

  const result = await pool.query(
    `SELECT
       l.id,
       l.level_number,
       l.title,
       l.description,
       l.passing_score,
       g.id AS grade_id,
       g.grade_number,
       g.name AS grade_name,
       s.id AS subject_id,
       s.name AS subject_name,
       s.slug AS subject_slug,
       (
         SELECT COUNT(*)::int
         FROM questions q
         WHERE q.level_id = l.id AND q.is_published = TRUE
       ) AS total_questions
     FROM levels l
     JOIN grades g ON l.grade_id = g.id
     JOIN subjects s ON l.subject_id = s.id
     WHERE s.slug = $1 AND s.is_active = TRUE ${gradeFilter}
     ORDER BY g.grade_number ASC, l.level_number ASC`,
    params,
  );

  return result.rows;
};

const findLevelByGradeAndNumber = async ({
  gradeNumber,
  levelNumber,
  subjectSlug = "matematika",
}) => {
  const result = await pool.query(
    `SELECT
       l.id, l.level_number, l.title, l.description, l.passing_score,
       g.id AS grade_id, g.grade_number, g.name AS grade_name,
       s.id AS subject_id, s.name AS subject_name, s.slug AS subject_slug
     FROM levels l
     JOIN grades g ON l.grade_id = g.id
     JOIN subjects s ON l.subject_id = s.id
     WHERE g.grade_number = $1
       AND l.level_number = $2
       AND s.slug = $3
       AND s.is_active = TRUE`,
    [gradeNumber, levelNumber, subjectSlug],
  );

  return result.rows[0] || null;
};

const findPublishedQuestionsByLevelId = async (levelId) => {
  const questionsResult = await pool.query(
    `SELECT
       q.id,
       q.level_id,
       q.instruction,
       q.hint,
       COALESCE(
         (
           SELECT array_length(ac.card_sequence, 1)
           FROM answer_combinations ac
           WHERE ac.question_id = q.id
           ORDER BY ac.id ASC
           LIMIT 1
         ),
         3
       )::int AS required_cards_count
     FROM questions q
     WHERE q.level_id = $1 AND q.is_published = TRUE
     ORDER BY q.id ASC`,
    [levelId],
  );

  const questions = questionsResult.rows;
  if (questions.length === 0) return [];

  const questionIds = questions.map((q) => q.id);

  // Hanya ambil id & card_text agar is_distractor tidak bocor ke siswa
  const cardsResult = await pool.query(
    `SELECT id, question_id, card_text
     FROM sentence_cards
     WHERE question_id = ANY($1::int[])
     ORDER BY id ASC`,
    [questionIds],
  );

  const cardsByQuestion = new Map();
  for (const card of cardsResult.rows) {
    if (!cardsByQuestion.has(card.question_id)) {
      cardsByQuestion.set(card.question_id, []);
    }
    cardsByQuestion.get(card.question_id).push({
      id: card.id,
      card_text: card.card_text,
    });
  }

  return questions.map((q) => ({
    ...q,
    cards: cardsByQuestion.get(q.id) || [],
  }));
};

const findQuestionForEvaluation = async (questionId) => {
  const qResult = await pool.query(
    `SELECT
       q.id, q.level_id, q.instruction, q.hint, q.explanation, q.is_published,
       l.passing_score, l.level_number, l.title AS level_title,
       g.grade_number
     FROM questions q
     JOIN levels l ON q.level_id = l.id
     JOIN grades g ON l.grade_id = g.id
     WHERE q.id = $1`,
    [questionId],
  );

  const question = qResult.rows[0];
  if (!question) return null;

  const [cardsResult, combinationsResult] = await Promise.all([
    pool.query(
      `SELECT id, card_text, is_distractor
       FROM sentence_cards
       WHERE question_id = $1
       ORDER BY id ASC`,
      [questionId],
    ),
    pool.query(
      `SELECT id, card_sequence, feedback_message
       FROM answer_combinations
       WHERE question_id = $1
       ORDER BY id ASC`,
      [questionId],
    ),
  ]);

  return {
    ...question,
    cards: cardsResult.rows,
    combinations: combinationsResult.rows,
  };
};

module.exports = {
  findLevels,
  findLevelByGradeAndNumber,
  findPublishedQuestionsByLevelId,
  findQuestionForEvaluation,
};
