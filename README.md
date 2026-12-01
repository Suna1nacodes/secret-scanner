# Secret Scanner

A tiny command line tool that finds leaked API keys and passwords in your files, like a mini gitleaks.

## Install

```
git clone https://github.com/Suna1nacodes/secret-scanner.git
cd secret-scanner
```

## Use

```
node cli.js <folder-or-file>
```

If it finds something, it prints the file, line number, rule and a hidden preview of the match. It exits with code 1 so it can be used in automation.

## What it detects

| Rule | Example start |
|------|---------------|
| AWS Access Key | AKIA... |
| GitHub Token | ghp_... |
| Google API Key | AIza... |
| Slack Token | xoxb-... |
| Hardcoded Password | password = "..." |

## Run the tests

```
npm test
```

## Planned

- Entropy detection
- JSON output
- More providers
- Pre-commit hook