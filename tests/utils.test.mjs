import assert from 'node:assert/strict';

function formatPercentage(value, decimals = 1) {
  return `${(value * 100).toFixed(decimals)}%`;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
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

console.log('Running DECISIONHUB Utils Tests...\n');

it('clamps values within inclusive bounds', () => {
  assert.equal(clamp(5, 1, 10), 5);
  assert.equal(clamp(-3, 1, 10), 1);
  assert.equal(clamp(15, 1, 10), 10);
});

it('formats 0-1 ratios as percentages', () => {
  assert.equal(formatPercentage(0.25), '25.0%');
  assert.equal(formatPercentage(0.6667, 2), '66.67%');
});

console.log(`\nTest Results: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
