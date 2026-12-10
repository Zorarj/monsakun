const pool = require("../config/db");

const findLevelId = async ({
  levelId,
  gradeNumber,
  levelNumber,
  subjectSlug = "matematika",
}) => {
  if (levelId) {
    const res = await pool.query("SELECT id FROM levels WHERE id = $1", [
      levelId,
    ]);
    return res.rows[0]?.id || null;
  }

  const res = await pool.query(
    `SELECT l.id
     FROM levels l
     JOIN grades g ON l.grade_id = g.id
     JOIN subjects s ON l.subject_id = s.id
     WHERE g.grade_number = $1 AND l.level_number = $2 AND s.slug = $3`,
    [gradeNumber, levelNumber, subjectSlug],
  );
  return res.rows[0]?.id || null;
};

const findAllQuestions = async ({
  gradeNumber = null,
  levelNumber = null,
  subjectSlug = "matematika",
}) => {
  const params = [subjectSlug];
  let filters = "";

  if (gradeNumber !== null) {
    params.push(gradeNumber);
    filters += ` AND g.grade_number = $${params.length}`;
  }

  if (levelNumber !== null) {
    params.push(levelNumber);
    filters += ` AND l.level_number = $${params.length}`;
  }

  const qResult = await pool.query(
    `SELECT
       q.id, q.level_id, q.instruction, q.hint, q.explanation, q.is_published,
       q.created_at, q.updated_at,
       l.level_number, l.title AS level_title,
       g.grade_number, g.name AS grade_name,
       s.slug AS subject_slug
     FROM questions q
     JOIN levels l ON q.level_id = l.id
     JOIN grades g ON l.grade_id = g.id
     JOIN subjects s ON l.subject_id = s.id
     WHERE s.slug = $1 ${filters}
     ORDER BY g.grade_number ASC, l.level_number ASC, q.id ASC`,
    params,
  );

  const questions = qResult.rows;
  if (questions.length === 0) return [];

  const questionIds = questions.map((q) => q.id);

  const [cardsRes, combosRes] = await Promise.all([
    pool.query(
      `SELECT id, question_id, card_text, is_distractor
       FROM sentence_cards
       WHERE question_id = ANY($1::int[])
       ORDER BY id ASC`,
      [questionIds],
    ),
    pool.query(
      `SELECT id, question_id, card_sequence, feedback_message
       FROM answer_combinations
       WHERE question_id = ANY($1::int[])
       ORDER BY id ASC`,
      [questionIds],
    ),
  ]);

  const cardsMap = new Map();
  for (const c of cardsRes.rows) {
    if (!cardsMap.has(c.question_id)) cardsMap.set(c.question_id, []);
    cardsMap.get(c.question_id).push(c);
  }

  const combosMap = new Map();
  for (const combo of combosRes.rows) {
    if (!combosMap.has(combo.question_id)) combosMap.set(combo.question_id, []);
    combosMap.get(combo.question_id).push(combo);
  }

  return questions.map((q) => ({
    ...q,
    cards: cardsMap.get(q.id) || [],
    answer_combinations: combosMap.get(q.id) || [],
  }));
};

const findQuestionById = async (questionId) => {
  const qResult = await pool.query(
    `SELECT
       q.id, q.level_id, q.instruction, q.hint, q.explanation, q.is_published,
       q.created_at, q.updated_at,
       l.level_number, l.title AS level_title,
       g.grade_number, g.name AS grade_name,
       s.slug AS subject_slug
     FROM questions q
     JOIN levels l ON q.level_id = l.id
     JOIN grades g ON l.grade_id = g.id
     JOIN subjects s ON l.subject_id = s.id
     WHERE q.id = $1`,
    [questionId],
  );

  const question = qResult.rows[0];
  if (!question) return null;

  const [cardsRes, combosRes] = await Promise.all([
    pool.query(
      `SELECT id, question_id, card_text, is_distractor
       FROM sentence_cards WHERE question_id = $1 ORDER BY id ASC`,
      [questionId],
    ),
    pool.query(
      `SELECT id, question_id, card_sequence, feedback_message
       FROM answer_combinations WHERE question_id = $1 ORDER BY id ASC`,
      [questionId],
    ),
  ]);

  return {
    ...question,
    cards: cardsRes.rows,
    answer_combinations: combosRes.rows,
  };
};

const createQuestionTransaction = async ({
  levelId,
  instruction,
  hint,
  explanation,
  isPublished,
  cards,
  correctCombinations,
}) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const qRes = await client.query(
      `INSERT INTO questions (level_id, instruction, hint, explanation, is_published)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [levelId, instruction, hint, explanation, isPublished],
    );
    const questionId = qRes.rows[0].id;

    const insertedCardIds = [];
    for (const card of cards) {
      const cRes = await client.query(
        `INSERT INTO sentence_cards (question_id, card_text, is_distractor)
         VALUES ($1, $2, $3)
         RETURNING id`,
        [questionId, card.card_text, Boolean(card.is_distractor)],
      );
      insertedCardIds.push(cRes.rows[0].id);
    }

    for (const combo of correctCombinations) {
      const cardSequence = combo.card_indices.map(
        (idx) => insertedCardIds[idx],
      );
      await client.query(
        `INSERT INTO answer_combinations (question_id, card_sequence, feedback_message)
         VALUES ($1, $2::int[], $3)`,
        [questionId, cardSequence, combo.feedback_message || null],
      );
    }

    await client.query("COMMIT");
    return findQuestionById(questionId);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

const updateQuestionTransaction = async (
  questionId,
  {
    levelId,
    instruction,
    hint,
    explanation,
    isPublished,
    cards,
    correctCombinations,
  },
) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const updated = await client.query(
      `UPDATE questions
       SET level_id = $1,
           instruction = $2,
           hint = $3,
           explanation = $4,
           is_published = $5,
           updated_at = NOW()
       WHERE id = $6
       RETURNING id`,
      [levelId, instruction, hint, explanation, isPublished, questionId],
    );

    if (updated.rowCount === 0) {
      await client.query("ROLLBACK");
      return null;
    }

    // Jika admin mengirim ulang daftar cards & combinations, ganti secara atomik
    if (cards && correctCombinations) {
      await client.query(
        "DELETE FROM answer_combinations WHERE question_id = $1",
        [questionId],
      );
      await client.query("DELETE FROM sentence_cards WHERE question_id = $1", [
        questionId,
      ]);

      const insertedCardIds = [];
      for (const card of cards) {
        const cRes = await client.query(
          `INSERT INTO sentence_cards (question_id, card_text, is_distractor)
           VALUES ($1, $2, $3)
           RETURNING id`,
          [questionId, card.card_text, Boolean(card.is_distractor)],
        );
        insertedCardIds.push(cRes.rows[0].id);
      }

      for (const combo of correctCombinations) {
        const cardSequence = combo.card_indices.map(
          (idx) => insertedCardIds[idx],
        );
        await client.query(
          `INSERT INTO answer_combinations (question_id, card_sequence, feedback_message)
           VALUES ($1, $2::int[], $3)`,
          [questionId, cardSequence, combo.feedback_message || null],
        );
      }
    }

    await client.query("COMMIT");
    return findQuestionById(questionId);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

const deleteQuestionById = async (questionId) => {
  const result = await pool.query(
    "DELETE FROM questions WHERE id = $1 RETURNING id",
    [questionId],
  );
  return result.rows[0] || null;
};

module.exports = {
  findLevelId,
  findAllQuestions,
  findQuestionById,
  createQuestionTransaction,
  updateQuestionTransaction,
  deleteQuestionById,
};
