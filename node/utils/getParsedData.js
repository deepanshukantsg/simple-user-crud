import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

export const getParsedData = async (filePath) => {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const dbPath = path.join(__dirname, filePath);

  const raw = await fs.readFile(dbPath, "utf-8");
  const parsed = raw ? JSON.parse(raw) : [];

  return parsed;
};
