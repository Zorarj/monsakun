const express = require("express");
const learningController = require("../controllers/learning.controller");
const { authenticate } = require("../middlewares/auth.middleware");

const router = express.Router();

// Publik (tanpa kunci jawaban)
router.get("/levels", learningController.getLevels);
router.get("/questions", learningController.getQuestions);

// Wajib Login (Bearer Token)
router.post(
  "/questions/:id/check",
  authenticate,
  learningController.checkQuestionAnswer,
);
router.get("/progress", authenticate, learningController.getProgress);
router.get("/history", authenticate, learningController.getHistory);

module.exports = router;
