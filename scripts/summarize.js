const fs = require('fs');
const path = require('path');

const resultsPath = path.join(__dirname, '..', 'results', 'results.json');

let report;
try {
  report = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
} catch (error) {
  console.error(`Unable to read ${resultsPath}: ${error.message}`);
  process.exit(1);
}

function findRows(value) {
  if (Array.isArray(value)) {
    if (value.some((item) => item && typeof item === 'object' && ('success' in item || 'testCase' in item))) {
      return value;
    }
    for (const item of value) {
      const rows = findRows(item);
      if (rows) return rows;
    }
  } else if (value && typeof value === 'object') {
    for (const item of Object.values(value)) {
      const rows = findRows(item);
      if (rows) return rows;
    }
  }
  return null;
}

const rows = findRows(report);
if (!rows) {
  console.error(`No evaluation rows found in ${resultsPath}.`);
  process.exit(1);
}

const severity = {};
for (const test of rows) {
  const metadata = test.testCase?.metadata || test.metadata || {};
  const key = metadata.severity || metadata.category || 'functional';
  severity[key] ||= { pass: 0, fail: 0 };
  test.success ? severity[key].pass++ : severity[key].fail++;
}

console.log('## LLM Eval Summary\n');
console.log('| Severity | Pass | Fail |');
console.log('|---|---:|---:|');
for (const [key, counts] of Object.entries(severity)) {
  console.log(`| ${key} | ${counts.pass} | ${counts.fail} |`);
}