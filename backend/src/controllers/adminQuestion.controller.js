const adminQuestionService = require("../services/adminQuestion.service");

const getAll = async (req, res, next) => {
  try {
    const data = await adminQuestionService.listQuestions({
      grade: req.query.grade,
      level: req.query.level,
      subject: req.query.subject,
    });
    res.status(200).json({
      success: true,
      message: "Daftar soal admin berhasil diambil",
      total: data.length,
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const data = await adminQuestionService.getQuestionDetail(req.params.id);
    res.status(200).json({
      success: true,
      message: "Detail soal berhasil diambil",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const data = await adminQuestionService.createQuestion(req.body);
    res.status(201).json({
      success: true,
      message: "Soal berhasil ditambahkan",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const data = await adminQuestionService.updateQuestion(
      req.params.id,
      req.body,
    );
    res.status(200).json({
      success: true,
      message: "Soal berhasil diperbarui",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const data = await adminQuestionService.deleteQuestion(req.params.id);
    res.status(200).json({
      success: true,
      message: "Soal berhasil dihapus",
      data,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
