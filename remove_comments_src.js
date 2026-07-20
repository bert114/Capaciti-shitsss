const fs = require("fs");
const path = require("path");

const root = process.cwd();
const allowedExts = new Set([
  ".js",
  ".jsx",
  ".css",
  ".scss",
  ".sass",
  ".html",
  ".htm",
  ".sql",
]);
const skipDirNames = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  "coverage",
]);
const skipFileNames = new Set([
  "package.json",
  "package-lock.json",
  "vite.config.js",
  "eslint.config.js",
]);
const skipPathParts = new Set(["config"]);

const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirNames.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else if (allowedExts.has(path.extname(entry.name).toLowerCase())) {
      const rel = path.relative(root, fullPath);
      const parts = rel.split(path.sep);
      if (skipFileNames.has(entry.name)) continue;
      if (parts.some((p) => skipPathParts.has(p))) continue;
      files.push(fullPath);
    }
  }
}

function stripJsComments(text) {
  let out = "";
  let i = 0;
  let state = "code";
  let quote = null;
  let escape = false;

  while (i < text.length) {
    const ch = text[i];
    const next = text[i + 1] || "";

    if (state === "code") {
      if (ch === '"' || ch === "'" || ch === "`") {
        quote = ch;
        state = "string";
        out += ch;
        i += 1;
        continue;
      }
      if (ch === "/" && next === "/") {
        const end = text.indexOf("\n", i);
        if (end === -1) break;
        out += "\n";
        i = end + 1;
        continue;
      }
      if (ch === "/" && next === "*") {
        const end = text.indexOf("*/", i + 2);
        if (end === -1) break;
        out += "\n".repeat(text.slice(i, end + 2).split("\n").length - 1);
        i = end + 2;
        continue;
      }
      out += ch;
      i += 1;
    } else {
      out += ch;
      if (escape) {
        escape = false;
      } else if (ch === "\\") {
        escape = true;
      } else if (ch === quote) {
        state = "code";
        quote = null;
      }
      i += 1;
    }
  }

  return out;
}

function stripCssComments(text) {
  let out = "";
  let i = 0;
  while (i < text.length) {
    if (text.startsWith("/*", i)) {
      const end = text.indexOf("*/", i + 2);
      if (end === -1) break;
      out += "\n".repeat(text.slice(i, end + 2).split("\n").length - 1);
      i = end + 2;
    } else {
      out += text[i];
      i += 1;
    }
  }
  return out;
}

function stripHtmlComments(text) {
  let out = "";
  let i = 0;
  while (i < text.length) {
    if (text.startsWith("<!--", i)) {
      const end = text.indexOf("-->", i + 4);
      if (end === -1) break;
      out += "\n".repeat(text.slice(i, end + 3).split("\n").length - 1);
      i = end + 3;
    } else {
      out += text[i];
      i += 1;
    }
  }
  return out;
}

function stripSqlComments(text) {
  let out = "";
  let i = 0;
  while (i < text.length) {
    if (text.startsWith("--", i)) {
      const end = text.indexOf("\n", i + 2);
      if (end === -1) break;
      out += "\n";
      i = end + 1;
    } else if (text.startsWith("/*", i)) {
      const end = text.indexOf("*/", i + 2);
      if (end === -1) break;
      out += "\n".repeat(text.slice(i, end + 2).split("\n").length - 1);
      i = end + 2;
    } else {
      out += text[i];
      i += 1;
    }
  }
  return out;
}

walk(root);
let updated = 0;
for (const file of files) {
  try {
    const original = fs.readFileSync(file, "utf8");
    let next = original;
    const ext = path.extname(file).toLowerCase();
    if (ext === ".js" || ext === ".jsx") next = stripJsComments(original);
    else if (ext === ".css" || ext === ".scss" || ext === ".sass")
      next = stripCssComments(original);
    else if (ext === ".html" || ext === ".htm")
      next = stripHtmlComments(original);
    else if (ext === ".sql") next = stripSqlComments(original);

    if (next !== original) {
      fs.writeFileSync(file, next, "utf8");
      updated += 1;
      console.log(path.relative(root, file));
    }
  } catch (err) {}
}

console.log(`Updated files: ${updated}`);
