const questionRepository = require("../repositories/question.repository");
const progressRepository = require("../repositories/progress.repository");

const createHttpError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Fisher-Yates Shuffle agar urutan kartu acak dan tidak membocorkan kunci
const shuffleArray = (items) => {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const getLevels = async ({ grade, subject = "matematika" }) => {
  let gradeNumber = null;
  if (grade !== undefined && grade !== "") {
    gradeNumber = Number(grade);
    if (![4, 5, 6].includes(gradeNumber)) {
      throw createHttpError(400, "Parameter grade harus 4, 5, atau 6");
    }
  }

  return questionRepository.findLevels({
    gradeNumber,
    subjectSlug: String(subject).toLowerCase(),
  });
};

const getQuestionsByFilter = async ({
  grade,
  level,
  subject = "matematika",
}) => {
  const gradeNumber = Number(grade);
  const levelNumber = Number(level);

  if (![4, 5, 6].includes(gradeNumber)) {
    throw createHttpError(
      400,
      "Query parameter grade wajib diisi (4, 5, atau 6)",
    );
  }

  if (!Number.isInteger(levelNumber) || levelNumber < 1) {
    throw createHttpError(
      400,
      "Query parameter level wajib berupa angka bulat >= 1",
    );
  }

  const levelInfo = await questionRepository.findLevelByGradeAndNumber({
    gradeNumber,
    levelNumber,
    subjectSlug: String(subject).toLowerCase(),
  });

  if (!levelInfo) {
    throw createHttpError(
      404,
      `Level ${levelNumber} untuk Kelas ${gradeNumber} tidak ditemukan`,
    );
  }

  const questions = await questionRepository.findPublishedQuestionsByLevelId(
    levelInfo.id,
  );

  // Acak kartu kalimat pada setiap soal
  const shuffledQuestions = questions.map((q) => ({
    ...q,
    cards: shuffleArray(q.cards),
  }));

  return {
    level: levelInfo,
    total_questions: shuffledQuestions.length,
    questions: shuffledQuestions,
  };
};

const checkAnswer = async ({
  userId,
  questionId,
  cardSequence,
  usedHint = false,
}) => {
  const parsedQuestionId = Number(questionId);
  if (!Number.isInteger(parsedQuestionId) || parsedQuestionId <= 0) {
    throw createHttpError(400, "ID soal tidak valid");
  }

  if (!Array.isArray(cardSequence) || cardSequence.length === 0) {
    throw createHttpError(
      400,
      "card_sequence wajib berupa array ID kartu yang tidak kosong",
    );
  }

  const submittedSequence = cardSequence.map(Number);
  if (submittedSequence.some((id) => !Number.isInteger(id) || id <= 0)) {
    throw createHttpError(
      400,
      "Semua elemen card_sequence harus berupa angka ID kartu yang valid",
    );
  }

  // Pastikan tidak ada kartu duplikat dalam satu susunan
  if (new Set(submittedSequence).size !== submittedSequence.length) {
    throw createHttpError(
      400,
      "Susunan tidak boleh menggunakan kartu yang sama lebih dari satu kali",
    );
  }

  const question =
    await questionRepository.findQuestionForEvaluation(parsedQuestionId);
  if (!question || !question.is_published) {
    throw createHttpError(404, "Soal tidak ditemukan");
  }

  // Pastikan seluruh ID kartu memang milik soal ini
  const validCardIds = new Set(question.cards.map((c) => c.id));
  const hasForeignCard = submittedSequence.some((id) => !validCardIds.has(id));
  if (hasForeignCard) {
    throw createHttpError(400, "Terdapat ID kartu yang bukan milik soal ini");
  }

  // Cocokkan dengan semua kombinasi jawaban benar (multiple correct answers)
  const matchedCombination = question.combinations.find(
    (combo) =>
      combo.card_sequence.length === submittedSequence.length &&
      combo.card_sequence.every(
        (cardId, idx) => cardId === submittedSequence[idx],
      ),
  );

  const isCorrect = Boolean(matchedCombination);
  const score = isCorrect ? (usedHint ? 85 : 100) : 0;

  // Simpan riwayat & perbarui progres level
  const attempt = await progressRepository.createAttempt({
    userId,
    questionId: parsedQuestionId,
    submittedSequence,
    isCorrect,
    score,
    usedHint: Boolean(usedHint),
  });

  const levelProgress = await progressRepository.recalculateAndUpsertProgress(
    userId,
    question.level_id,
  );

  // Beri feedback spesifik jika ada pengecoh atau jumlah kartu kurang/lebih
  let feedbackMessage = matchedCombination?.feedback_message || null;
  if (!isCorrect) {
    const distractorIds = new Set(
      question.cards.filter((c) => c.is_distractor).map((c) => c.id),
    );
    const usedDistractor = submittedSequence.some((id) =>
      distractorIds.has(id),
    );
    const expectedLength = question.combinations[0]?.card_sequence.length || 3;

    if (submittedSequence.length !== expectedLength) {
      feedbackMessage = `Susunan soal ini membutuhkan tepat ${expectedLength} kartu kalimat.`;
    } else if (usedDistractor) {
      feedbackMessage =
        "Ada kartu pengecoh yang tidak sesuai dengan masalah matematika ini. Coba periksa kembali angkanya!";
    } else {
      feedbackMessage =
        "Kartu yang dipilih sudah tepat, tetapi urutannya belum membentuk alur cerita matematika yang logis. Coba susun ulang!";
    }
  } else if (!feedbackMessage) {
    feedbackMessage = "Hebat! Susunan soal ceritamu sudah benar dan logis.";
  }

  return {
    attempt_id: attempt.id,
    question_id: parsedQuestionId,
    is_correct: isCorrect,
    score,
    feedback_message: feedbackMessage,
    explanation: question.explanation,
    progress: levelProgress,
  };
};

const getStudentProgress = async ({
  userId,
  grade,
  subject = "matematika",
}) => {
  let gradeNumber = null;
  if (grade !== undefined && grade !== "") {
    gradeNumber = Number(grade);
    if (![4, 5, 6].includes(gradeNumber)) {
      throw createHttpError(400, "Parameter grade harus 4, 5, atau 6");
    }
  }

  const levels = await progressRepository.findProgressByUser({
    userId,
    gradeNumber,
    subjectSlug: String(subject).toLowerCase(),
  });

  const totalLevels = levels.length;
  const completedLevels = levels.filter((l) => l.is_completed).length;
  const totalQuestionsAll = levels.reduce(
    (acc, l) => acc + l.total_questions,
    0,
  );
  const completedQuestionsAll = levels.reduce(
    (acc, l) => acc + l.completed_questions,
    0,
  );

  return {
    summary: {
      total_levels: totalLevels,
      completed_levels: completedLevels,
      total_questions: totalQuestionsAll,
      completed_questions: completedQuestionsAll,
      completion_percentage:
        totalQuestionsAll > 0
          ? Math.round((completedQuestionsAll / totalQuestionsAll) * 100)
          : 0,
    },
    levels,
  };
};

const getStudentHistory = async ({ userId, limit = 50, page = 1 }) => {
  const parsedLimit = Math.min(Math.max(Number(limit) || 50, 1), 100);
  const parsedPage = Math.max(Number(page) || 1, 1);
  const offset = (parsedPage - 1) * parsedLimit;

  const items = await progressRepository.findHistoryByUser({
    userId,
    limit: parsedLimit,
    offset,
  });

  return {
    page: parsedPage,
    limit: parsedLimit,
    count: items.length,
    history: items,
  };
};

module.exports = {
  getLevels,
  getQuestionsByFilter,
  checkAnswer,
  getStudentProgress,
  getStudentHistory,
};
