#!/usr/bin/env node
/**
 * Генерує зведений текстовий файл docs/PROJECT_CONTEXT.txt для синхронізації з Google Диском.
 * Містить: актуальну структуру файлів, git commit/tag, дизайн-токени, перелік модулів, статус етапів.
 */

import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();

function safeExec(cmd) {
  try {
    return execSync(cmd, { cwd: ROOT, encoding: "utf8" }).trim();
  } catch {
    return "n/a";
  }
}

function walkTree(dir, prefix = "") {
  const ignore = new Set(["node_modules", "dist", ".git", ".vite"]);
  const entries = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter(e => !ignore.has(e.name))
    .sort((a, b) => {
      if (a.isDirectory() !== b.isDirectory()) return a.isDirectory() ? -1 : 1;
      return a.name.localeCompare(b.name);
    });

  let out = "";
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    const last = i === entries.length - 1;
    const branch = last ? "└── " : "├── ";
    out += `${prefix}${branch}${e.name}\n`;
    if (e.isDirectory()) {
      out += walkTree(path.join(dir, e.name), prefix + (last ? "    " : "│   "));
    }
  }
  return out;
}

function readDoc(rel) {
  const full = path.join(ROOT, rel);
  return fs.existsSync(full) ? fs.readFileSync(full, "utf8").trim() : "(відсутній)";
}

const branch = safeExec("git rev-parse --abbrev-ref HEAD");
const commit = safeExec("git log -1 --oneline");
const tags = safeExec("git tag --sort=-creatordate") || "(немає)";
const now = new Date().toISOString();

const sections = [
  "=========================================================================",
  "PIPEFITTER 3D PRO — ЗВЕДЕНИЙ КОНТЕКСТ ПРОЄКТУ (GOOGLE DRIVE SYNC)",
  "=========================================================================",
  `Згенеровано: ${now}`,
  `Git гілка:   ${branch}`,
  `Останній коміт: ${commit}`,
  `Git теги:    ${tags.split("\n").join(", ")}`,
  "",
  "-------------------------------------------------------------------------",
  "1. АКТУАЛЬНА СТРУКТУРА ФАЙЛІВ",
  "-------------------------------------------------------------------------",
  walkTree(ROOT).trim(),
  "",
  "-------------------------------------------------------------------------",
  "2. СТАТУС ЕТАПІВ ТА ВІДОМІ ЗАДАЧІ (docs/STATUS.md)",
  "-------------------------------------------------------------------------",
  readDoc("docs/STATUS.md"),
  "",
  "-------------------------------------------------------------------------",
  "3. АРХІТЕКТУРА (docs/ARCHITECTURE.md)",
  "-------------------------------------------------------------------------",
  readDoc("docs/ARCHITECTURE.md"),
  "",
  "-------------------------------------------------------------------------",
  "4. ДИЗАЙН-СИСТЕМА І ТОКЕНИ (docs/DESIGN_SYSTEM.md)",
  "-------------------------------------------------------------------------",
  readDoc("docs/DESIGN_SYSTEM.md"),
  "",
  "-------------------------------------------------------------------------",
  "5. АУДИТ МОДУЛІВ (docs/MODULE_AUDIT.md)",
  "-------------------------------------------------------------------------",
  readDoc("docs/MODULE_AUDIT.md"),
  ""
];

const target = path.join(ROOT, "docs", "PROJECT_CONTEXT.txt");
fs.writeFileSync(target, sections.join("\n"), "utf8");
console.log(`Generated ${target} (${fs.statSync(target).size} bytes)`);
