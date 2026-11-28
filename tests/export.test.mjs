import assert from 'node:assert/strict';

function formatCsvCell(value) {
  return `"${value.replace(/"/g, '""')}"`;
}

let passed = 0;
let failed = 0;

function it(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${err.message}`);
    failed++;
  }
}

console.log('Running DECISIONHUB Export Utility Tests...\n');

it('wraps plain strings in double quotes', () => {
  assert.equal(formatCsvCell('Project Alpha'), '"Project Alpha"');
});

it('escapes embedded double quotes per RFC 4180', () => {
  assert.equal(formatCsvCell('Phase "One"'), '"Phase ""One"""');
});

it('handles commas and empty strings safely', () => {
  assert.equal(formatCsvCell('Cost, Risk'), '"Cost, Risk"');
  assert.equal(formatCsvCell(''), '""');
});

console.log(`\nTest Results: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
