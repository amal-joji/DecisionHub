// ============================================================
// Automated Unit Tests: Core MCDA Decision Engine & WSM
// ============================================================

import assert from 'node:assert/strict';

// Replicating algorithm functions for direct independent node test execution
function calculateStats(values) {
  if (values.length === 0) return { mean: 0, variance: 0, stdDev: 0 };
  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / values.length;
  if (values.length === 1) return { mean, variance: 0, stdDev: 0 };
  const variance = values.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (values.length - 1);
  return {
    mean: Number(mean.toFixed(2)),
    variance: Number(variance.toFixed(2)),
    stdDev: Number(Math.sqrt(variance).toFixed(2)),
  };
}

function calculateWSM(projects, criteria, evaluations, stakeholders) {
  const totalWeight = criteria.reduce((sum, c) => sum + (c.weight > 0 ? c.weight : 0), 0);
  const safeTotalWeight = totalWeight > 0 ? totalWeight : 1;

  const rankings = projects.map((project) => {
    let finalScore = 0;
    const criterionScores = {};

    criteria.forEach((criterion) => {
      const normWeight = criterion.weight / safeTotalWeight;
      const matching = evaluations
        .filter((e) => e.projectId === project.id && e.criterionId === criterion.id)
        .map((e) => e.score);

      const stats = calculateStats(matching);
      criterionScores[criterion.id] = stats.mean;

      if (matching.length > 0) {
        finalScore += normWeight * stats.mean;
      }
    });

    return {
      projectId: project.id,
      name: project.name,
      finalScore: Number(finalScore.toFixed(2)),
      criterionScores,
    };
  });

  rankings.sort((a, b) => b.finalScore - a.finalScore);

  let currentRank = 1;
  for (let i = 0; i < rankings.length; i++) {
    if (i > 0 && rankings[i].finalScore < rankings[i - 1].finalScore) {
      currentRank = i + 1;
    }
    rankings[i].rank = currentRank;
  }

  return rankings;
}

function normalizeWeights(criteria) {
  const total = criteria.reduce((sum, c) => sum + (c.weight > 0 ? c.weight : 0), 0);
  if (total === 0) return criteria;

  let runningSum = 0;
  return criteria.map((c, idx) => {
    if (idx === criteria.length - 1) {
      return { ...c, weight: Math.max(0, 100 - runningSum) };
    }
    const prop = Math.round((c.weight / total) * 100);
    runningSum += prop;
    return { ...c, weight: prop };
  });
}

// ── Test Runner ─────────────────────────────────────────────
console.log('Running DECISIONHUB MCDA Decision Engine Unit Tests...\n');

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

// TEST 1: Stats & Arithmetic Mean Aggregation
it('calculates sample arithmetic mean and standard deviation correctly', () => {
  const scores = [8, 9, 7, 8, 10];
  const stats = calculateStats(scores);
  assert.equal(stats.mean, 8.4);
  assert.equal(stats.stdDev, 1.14);
});

// TEST 2: Single-item and Empty Stats
it('handles edge case inputs without NaN or division by zero', () => {
  const emptyStats = calculateStats([]);
  assert.equal(emptyStats.mean, 0);
  assert.equal(emptyStats.stdDev, 0);

  const singleStats = calculateStats([9]);
  assert.equal(singleStats.mean, 9);
  assert.equal(singleStats.stdDev, 0);
});

// TEST 3: Weight Normalization
it('normalizes arbitrary non-zero criteria weights to sum to exactly 100%', () => {
  const rawCriteria = [
    { id: 'c1', weight: 35 },
    { id: 'c2', weight: 45 },
    { id: 'c3', weight: 30 },
  ];
  const normalized = normalizeWeights(rawCriteria);
  const sum = normalized.reduce((acc, c) => acc + c.weight, 0);
  assert.equal(sum, 100);
});

// TEST 4: Missing scores are NOT treated as zero
it('excludes missing ratings from denominator instead of penalizing as zero', () => {
  const projects = [{ id: 'p1', name: 'Project Alpha' }];
  const criteria = [{ id: 'c1', weight: 100 }];
  // Only 1 of 5 stakeholders submitted a score of 8
  const evaluations = [
    { projectId: 'p1', criterionId: 'c1', stakeholderId: 's1', score: 8 },
  ];
  const stakeholders = [{ id: 's1' }, { id: 's2' }, { id: 's3' }];

  const rankings = calculateWSM(projects, criteria, evaluations, stakeholders);
  assert.equal(rankings[0].finalScore, 8.0); // If missing were zero, it would be 8/3 = 2.67
});

// TEST 5: WSM Correct Ranking Order
it('ranks projects in strictly descending order of final weighted score', () => {
  const projects = [
    { id: 'p1', name: 'Low Performer' },
    { id: 'p2', name: 'High Performer' },
  ];
  const criteria = [
    { id: 'c1', weight: 60 },
    { id: 'c2', weight: 40 },
  ];
  const evaluations = [
    // p1: 5 on c1, 4 on c2 => 0.6*5 + 0.4*4 = 3.0 + 1.6 = 4.6
    { projectId: 'p1', criterionId: 'c1', score: 5 },
    { projectId: 'p1', criterionId: 'c2', score: 4 },
    // p2: 9 on c1, 8 on c2 => 0.6*9 + 0.4*8 = 5.4 + 3.2 = 8.6
    { projectId: 'p2', criterionId: 'c1', score: 9 },
    { projectId: 'p2', criterionId: 'c2', score: 8 },
  ];
  const stakeholders = [{ id: 's1' }];

  const rankings = calculateWSM(projects, criteria, evaluations, stakeholders);
  assert.equal(rankings[0].projectId, 'p2');
  assert.equal(rankings[0].rank, 1);
  assert.equal(rankings[0].finalScore, 8.6);
  assert.equal(rankings[1].projectId, 'p1');
  assert.equal(rankings[1].rank, 2);
  assert.equal(rankings[1].finalScore, 4.6);
});

// TEST 6: Consistent Tie-Breaking
it('assigns equal rank to tied projects deterministically', () => {
  const projects = [
    { id: 'p1', name: 'Project 1' },
    { id: 'p2', name: 'Project 2' },
    { id: 'p3', name: 'Project 3' },
  ];
  const criteria = [{ id: 'c1', weight: 100 }];
  const evaluations = [
    { projectId: 'p1', criterionId: 'c1', score: 9 },
    { projectId: 'p2', criterionId: 'c1', score: 9 }, // tied with p1
    { projectId: 'p3', criterionId: 'c1', score: 6 },
  ];

  const rankings = calculateWSM(projects, criteria, evaluations, [{ id: 's1' }]);
  assert.equal(rankings[0].rank, 1);
  assert.equal(rankings[1].rank, 1); // Equal tie
  assert.equal(rankings[2].rank, 3); // Jumps to rank 3
});

// TEST 7: Sensitivity Analysis Trigger
it('detects when weight shift causes rank 1 project to switch', () => {
  const projects = [
    { id: 'p1', name: 'Project Tech' },
    { id: 'p2', name: 'Project Finance' },
  ];
  // At initial weights: Tech weight = 80, Finance weight = 20
  // p1 scores: c1 (Tech)=10, c2 (Finance)=2 -> 0.8*10 + 0.2*2 = 8.4
  // p2 scores: c1 (Tech)=4, c2 (Finance)=10 -> 0.8*4 + 0.2*10 = 5.2
  // p1 wins.
  // When Tech weight reduced to 10 and Finance to 90:
  // p1: 0.1*10 + 0.9*2 = 1.0 + 1.8 = 2.8
  // p2: 0.1*4 + 0.9*10 = 0.4 + 9.0 = 9.4
  // p2 wins!
  const evals = [
    { projectId: 'p1', criterionId: 'c1', score: 10 },
    { projectId: 'p1', criterionId: 'c2', score: 2 },
    { projectId: 'p2', criterionId: 'c1', score: 4 },
    { projectId: 'p2', criterionId: 'c2', score: 10 },
  ];

  const baseline = calculateWSM(
    projects,
    [{ id: 'c1', weight: 80 }, { id: 'c2', weight: 20 }],
    evals,
    [{ id: 's1' }]
  );
  assert.equal(baseline[0].projectId, 'p1');

  const simulated = calculateWSM(
    projects,
    [{ id: 'c1', weight: 10 }, { id: 'c2', weight: 90 }],
    evals,
    [{ id: 's1' }]
  );
  assert.equal(simulated[0].projectId, 'p2');
});

// TEST 8: Zero-weight criteria edge case
it('handles all-zero criteria weights without producing NaN scores', () => {
  const projects = [{ id: 'p1', name: 'Project Zero' }];
  const criteria = [
    { id: 'c1', weight: 0 },
    { id: 'c2', weight: 0 },
  ];
  const evaluations = [
    { projectId: 'p1', criterionId: 'c1', score: 8 },
  ];
  const rankings = calculateWSM(projects, criteria, evaluations, [{ id: 's1' }]);
  assert.equal(rankings[0].finalScore, 0);
  assert.equal(Number.isNaN(rankings[0].finalScore), false);
});

console.log(`\nTest Results: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
