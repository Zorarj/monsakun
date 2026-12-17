const express = require("express");
const adminQuestionController = require("../controllers/adminQuestion.controller");
const {
  authenticate,
  authorizeRoles,
} = require("../middlewares/auth.middleware");

const router = express.Router();

// Semua endpoint admin wajib login & role = 'admin'
router.use(authenticate, authorizeRoles("admin"));

router.get("/", adminQuestionController.getAll);
router.get("/:id", adminQuestionController.getById);
router.post("/", adminQuestionController.create);
router.put("/:id", adminQuestionController.update);
router.delete("/:id", adminQuestionController.remove);

module.exports = router;
