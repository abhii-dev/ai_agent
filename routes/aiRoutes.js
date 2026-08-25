const express = require("express");
const router = express.Router();

const protect = require("../middlewares/authMiddleware");

const {
    chat,
    reviewCode,
    explainCode,
    generateTests,
    generateDocs,
    generateCommitMessage
} = require("../controllers/aiController");

router.post("/chat", protect, chat);

router.post("/code-review", protect, reviewCode);

router.post("/explain-code", protect, explainCode);

router.post("/generate-tests", protect, generateTests);

router.post("/generate-docs", protect, generateDocs);

router.post("/commit-message", protect, generateCommitMessage);
module.exports = router;