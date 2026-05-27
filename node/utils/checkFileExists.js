import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const checkFileExists = (filePath) => {
  return fs.existsSync(path.join(__dirname, filePath));
};
