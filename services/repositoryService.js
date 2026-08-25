const fs = require("fs").promises;
const path = require("path");

const readSourceFile = async (filePath) => {
  try {
    const absolutePath = path.resolve(filePath);

    const code = await fs.readFile(absolutePath, "utf-8");

    return code;
  } catch (error) {
    throw new Error("Failed to read uploaded file");
  }
};

module.exports = { readSourceFile };