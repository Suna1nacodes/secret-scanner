const test = require("node:test");
const assert = require("node:assert");
const rules = require("../rules");

function matches(ruleName, text) {
  const rule = rules.find((r) => r.name === ruleName);
  return rule.regex.test(text);
}

test("finds an AWS key", () => {
  const fake = "AKIA" + "IOSFODNN7EXAMPLE";
  assert.ok(matches("AWS Access Key", fake));
});

test("finds a GitHub token", () => {
  const fake = "ghp_" + "a".repeat(36);
  assert.ok(matches("GitHub Token", fake));
});

test("finds a Google API key", () => {
  const fake = "AIza" + "a".repeat(35);
  assert.ok(matches("Google API Key", fake));
});

test("finds a Slack token", () => {
  const fake = "xoxb-" + "1234567890-abcdef";
  assert.ok(matches("Slack Token", fake));
});

test("finds a hardcoded password", () => {
  assert.ok(matches("Hardcoded Password", 'password = "hunter22"'));
});

test("ignores normal text", () => {
  assert.ok(!matches("AWS Access Key", "hello world"));
});