import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const rootDir = process.cwd();
const outputDir = join(rootDir, "dist");
const excludedEntries = new Set([
  ".git",
  ".vscode",
  "dist",
  "node_modules",
  "package.json",
  "package-lock.json",
  "scripts",
  "vercel.json",
]);

if (existsSync(outputDir)) {
  rmSync(outputDir, { recursive: true, force: true });
}

mkdirSync(outputDir, { recursive: true });

for (const entry of readdirSync(rootDir, { withFileTypes: true })) {
  if (excludedEntries.has(entry.name)) {
    continue;
  }

  cpSync(join(rootDir, entry.name), join(outputDir, entry.name), {
    recursive: entry.isDirectory(),
    force: true,
  });
}
