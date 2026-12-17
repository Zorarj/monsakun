const learningService = require("../services/learning.service");

const getLevels = async (req, res, next) => {
  try {
    const data = await learningService.getLevels({
      grade: req.query.grade,
      subject: req.query.subject,
    });
    res.status(200).json({
      success: true,
      message: "Daftar level berhasil diambil",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getQuestions = async (req, res, next) => {
  try {
    const data = await learningService.getQuestionsByFilter({
      grade: req.query.grade,
      level: req.query.level,
      subject: req.query.subject,
    });
    res.status(200).json({
      success: true,
      message: "Daftar soal berhasil diambil",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const checkQuestionAnswer = async (req, res, next) => {
  try {
    const data = await learningService.checkAnswer({
      userId: req.user.id,
      questionId: req.params.id,
      cardSequence: req.body.card_sequence,
      usedHint: req.body.used_hint,
    });
    res.status(200).json({
      success: true,
      message: data.is_correct ? "Jawaban benar!" : "Jawaban belum tepat",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getProgress = async (req, res, next) => {
  try {
    const data = await learningService.getStudentProgress({
      userId: req.user.id,
      grade: req.query.grade,
      subject: req.query.subject,
    });
    res.status(200).json({
      success: true,
      message: "Progres siswa berhasil diambil",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getHistory = async (req, res, next) => {
  try {
    const data = await learningService.getStudentHistory({
      userId: req.user.id,
      limit: req.query.limit,
      page: req.query.page,
    });
    res.status(200).json({
      success: true,
      message: "Riwayat pengerjaan berhasil diambil",
      data,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLevels,
  getQuestions,
  checkQuestionAnswer,
  getProgress,
  getHistory,
};
