const fs = require("fs");
const path = require("path");
const rules = require("./rules");

const SKIP = ["node_modules", ".git"];

function walk(dir) {
  let files = [];
  for (const item of fs.readdirSync(dir)) {
    if (SKIP.includes(item)) continue;
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) {
      files = files.concat(walk(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

function redact(text) {
  return text.slice(0, 4) + "****";
}

function scanFile(file) {
  const findings = [];
  let text;
  try {
    text = fs.readFileSync(file, "utf8");
  } catch {
    return findings;
  }
  text.split("\n").forEach((line, i) => {
    for (const rule of rules) {
      const match = line.match(rule.regex);
      if (match) {
        findings.push({
          file: file,
          line: i + 1,
          rule: rule.name,
          match: redact(match[0]),
        });
      }
    }
  });
  return findings;
}

function scan(target) {
  const isFolder = fs.statSync(target).isDirectory();
  const files = isFolder ? walk(target) : [target];
  return files.flatMap(scanFile);
}

module.exports = { walk, scanFile, scan };