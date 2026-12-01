const fs = require('fs');
const path = 'results/results.json';

let r;
try {
  const raw = fs.readFileSync(path, 'utf8');
  if (!raw.trim()) throw new Error('results.json is empty');
  r = JSON.parse(raw);
} catch (e) {
  console.log('## LLM Eval Summary\n\nNo results produced: ' + e.message);
  process.exit(0);
}

const rows = (r.results && r.results.results) || r.results || [];
const sev = {};
for (const t of rows) {
  const m = (t.testCase && t.testCase.metadata) || (t.vars && {}) || {};
  const s = m.severity || 'functional';
  sev[s] = sev[s] || { pass: 0, fail: 0 };
  t.success ? sev[s].pass++ : sev[s].fail++;
}
console.log('## LLM Eval Summary\n\n| Severity | Pass | Fail |\n|---|---|---|');
for (const [k, v] of Object.entries(sev)) console.log(`| ${k} | ${v.pass} | ${v.fail} |`);