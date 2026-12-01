const { scan } = require("./scanner");

const target = process.argv[2] || ".";
const findings = scan(target);

if (findings.length === 0) {
  console.log("No secrets found.");
  process.exit(0);
}

for (const f of findings) {
  console.log(`${f.file}:${f.line}  ${f.rule}  ${f.match}`);
}
console.log(`\nFound ${findings.length} possible secret(s).`);
process.exit(1);