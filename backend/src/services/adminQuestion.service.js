const adminQuestionRepository = require("../repositories/adminQuestion.repository");

const createHttpError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const validateCardsAndCombinations = (cards, correctCombinations) => {
  if (!Array.isArray(cards) || cards.length < 2) {
    throw createHttpError(
      400,
      "cards wajib berupa array minimal 2 kartu kalimat",
    );
  }

  const normalizedCards = cards.map((card, i) => {
    if (!card || typeof card.card_text !== "string" || !card.card_text.trim()) {
      throw createHttpError(400, `cards[${i}].card_text wajib diisi`);
    }
    return {
      card_text: card.card_text.trim(),
      is_distractor: Boolean(card.is_distractor),
    };
  });

  if (!Array.isArray(correctCombinations) || correctCombinations.length < 1) {
    throw createHttpError(
      400,
      "correct_combinations wajib berisi minimal 1 kombinasi jawaban benar",
    );
  }

  const normalizedCombinations = correctCombinations.map((combo, i) => {
    if (
      !combo ||
      !Array.isArray(combo.card_indices) ||
      combo.card_indices.length < 2
    ) {
      throw createHttpError(
        400,
        `correct_combinations[${i}].card_indices wajib berupa array minimal 2 indeks kartu`,
      );
    }

    const indices = combo.card_indices.map(Number);
    for (const idx of indices) {
      if (!Number.isInteger(idx) || idx < 0 || idx >= normalizedCards.length) {
        throw createHttpError(
          400,
          `Indeks ${idx} di correct_combinations[${i}] di luar batas jumlah kartu (0..${normalizedCards.length - 1})`,
        );
      }
    }

    return {
      card_indices: indices,
      feedback_message: combo.feedback_message
        ? String(combo.feedback_message).trim()
        : null,
    };
  });

  return { normalizedCards, normalizedCombinations };
};

const listQuestions = async ({ grade, level, subject = "matematika" }) => {
  const gradeNumber =
    grade !== undefined && grade !== "" ? Number(grade) : null;
  const levelNumber =
    level !== undefined && level !== "" ? Number(level) : null;

  return adminQuestionRepository.findAllQuestions({
    gradeNumber,
    levelNumber,
    subjectSlug: String(subject).toLowerCase(),
  });
};

const getQuestionDetail = async (id) => {
  const questionId = Number(id);
  if (!Number.isInteger(questionId) || questionId <= 0) {
    throw createHttpError(400, "ID soal tidak valid");
  }

  const question = await adminQuestionRepository.findQuestionById(questionId);
  if (!question) {
    throw createHttpError(404, "Soal tidak ditemukan");
  }

  return question;
};

const createQuestion = async (payload) => {
  const {
    level_id,
    grade,
    level,
    subject = "matematika",
    instruction,
    hint = null,
    explanation = null,
    is_published = true,
    cards,
    correct_combinations,
  } = payload;

  if (!instruction || typeof instruction !== "string" || !instruction.trim()) {
    throw createHttpError(400, "instruction wajib diisi");
  }

  const resolvedLevelId = await adminQuestionRepository.findLevelId({
    levelId: level_id ? Number(level_id) : null,
    gradeNumber: grade ? Number(grade) : null,
    levelNumber: level ? Number(level) : null,
    subjectSlug: String(subject).toLowerCase(),
  });

  if (!resolvedLevelId) {
    throw createHttpError(
      400,
      "Level tidak ditemukan (kirim level_id atau kombinasi grade & level yang valid)",
    );
  }

  const { normalizedCards, normalizedCombinations } =
    validateCardsAndCombinations(cards, correct_combinations);

  return adminQuestionRepository.createQuestionTransaction({
    levelId: resolvedLevelId,
    instruction: instruction.trim(),
    hint: hint ? String(hint).trim() : null,
    explanation: explanation ? String(explanation).trim() : null,
    isPublished: Boolean(is_published),
    cards: normalizedCards,
    correctCombinations: normalizedCombinations,
  });
};

const updateQuestion = async (id, payload) => {
  const questionId = Number(id);
  if (!Number.isInteger(questionId) || questionId <= 0) {
    throw createHttpError(400, "ID soal tidak valid");
  }

  const existing = await adminQuestionRepository.findQuestionById(questionId);
  if (!existing) {
    throw createHttpError(404, "Soal tidak ditemukan");
  }

  let resolvedLevelId = existing.level_id;
  if (payload.level_id || (payload.grade && payload.level)) {
    resolvedLevelId = await adminQuestionRepository.findLevelId({
      levelId: payload.level_id ? Number(payload.level_id) : null,
      gradeNumber: payload.grade ? Number(payload.grade) : null,
      levelNumber: payload.level ? Number(payload.level) : null,
      subjectSlug: String(payload.subject || "matematika").toLowerCase(),
    });
    if (!resolvedLevelId) {
      throw createHttpError(400, "Level tujuan tidak ditemukan");
    }
  }

  let normalizedCards = null;
  let normalizedCombinations = null;
  if (
    payload.cards !== undefined ||
    payload.correct_combinations !== undefined
  ) {
    const validated = validateCardsAndCombinations(
      payload.cards,
      payload.correct_combinations,
    );
    normalizedCards = validated.normalizedCards;
    normalizedCombinations = validated.normalizedCombinations;
  }

  return adminQuestionRepository.updateQuestionTransaction(questionId, {
    levelId: resolvedLevelId,
    instruction:
      payload.instruction !== undefined
        ? String(payload.instruction).trim()
        : existing.instruction,
    hint: payload.hint !== undefined ? payload.hint : existing.hint,
    explanation:
      payload.explanation !== undefined
        ? payload.explanation
        : existing.explanation,
    isPublished:
      payload.is_published !== undefined
        ? Boolean(payload.is_published)
        : existing.is_published,
    cards: normalizedCards,
    correctCombinations: normalizedCombinations,
  });
};

const deleteQuestion = async (id) => {
  const questionId = Number(id);
  if (!Number.isInteger(questionId) || questionId <= 0) {
    throw createHttpError(400, "ID soal tidak valid");
  }

  const deleted = await adminQuestionRepository.deleteQuestionById(questionId);
  if (!deleted) {
    throw createHttpError(404, "Soal tidak ditemukan");
  }

  return deleted;
};

module.exports = {
  listQuestions,
  getQuestionDetail,
  createQuestion,
  updateQuestion,
  deleteQuestion,
};
