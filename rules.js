const rules = [
  { name: "AWS Access Key", regex: /AKIA[0-9A-Z]{16}/ },
  { name: "GitHub Token", regex: /ghp_[A-Za-z0-9]{36}/ },
  { name: "Google API Key", regex: /AIza[0-9A-Za-z_-]{35}/ },
  { name: "Slack Token", regex: /xox[baprs]-[0-9A-Za-z-]{10,}/ },
  { name: "Hardcoded Password", regex: /password\s*[=:]\s*['"][^'"]{4,}['"]/i },
];

module.exports = rules;