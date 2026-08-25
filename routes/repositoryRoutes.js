const express = require("express");

const router = express.Router();

const protect = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");

const {
    uploadRepository
} = require("../controllers/repositoryController");

router.post(
    "/upload",
    protect,
    upload.single("repository"),
    uploadRepository
);

module.exports = router;