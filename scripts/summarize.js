const r = require('../results/results.json');
const rows = (r.results.results || r.results || []);
const sev = {};
for (const t of rows) {
  const m = (t.testCase && t.testCase.metadata) || {};
  const s = m.severity || 'functional';
  sev[s] = sev[s] || { pass: 0, fail: 0 };
  t.success ? sev[s].pass++ : sev[s].fail++;
}
console.log('## LLM Eval Summary\n\n| Severity | Pass | Fail |\n|---|---|---|');
for (const [k, v] of Object.entries(sev)) console.log(`| ${k} | ${v.pass} | ${v.fail} |`);