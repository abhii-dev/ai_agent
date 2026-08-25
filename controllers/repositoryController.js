const path = require("path");
const { readSourceFile } = require("../services/repositoryService");
const aiService = require("../services/aiService");

exports.uploadRepository = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const filePath = path.join(req.file.destination, req.file.filename);

    const code = await readSourceFile(filePath);

    const review = await aiService.reviewCode(code);

    return res.status(200).json({
      success: true,
      file: req.file.originalname,
      review,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};