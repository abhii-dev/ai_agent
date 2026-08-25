const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDir = "./uploads";

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, uploadDir);
    },

    filename(req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage,

   fileFilter(req, file, cb) {
    const allowedExtensions = [
        ".zip",
        ".js",
        ".ts",
        ".java",
        ".py",
        ".cpp",
        ".c",
        ".cs",
        ".jsx",
        ".tsx"
    ];

    const ext = path.extname(file.originalname).toLowerCase();

    if (!allowedExtensions.includes(ext)) {
        return cb(new Error("Unsupported file type"));
    }

    cb(null, true);
}
});

module.exports = upload;