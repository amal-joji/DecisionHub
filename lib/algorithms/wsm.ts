// ============================================================
// Weighted Sum Model (WSM) & Group Aggregation Engine
// Deterministic Multi-Criteria Decision Analysis (MCDA)
// ============================================================

import {
  ProjectAlternative,
  DecisionCriterion,
  StakeholderEvaluation,
  Stakeholder,
  ProjectRanking,
  CriterionGroupScore,
  ConfidenceMetrics,
  DecisionResult,
} from '@/types';

/**
 * Calculates the arithmetic mean and sample standard deviation of an array of numbers.
 */
export function calculateStats(values: number[]): {
  mean: number;
  variance: number;
  stdDev: number;
  min: number;
  max: number;
} {
  if (values.length === 0) {
    return { mean: 0, variance: 0, stdDev: 0, min: 0, max: 0 };
  }
  const sum = values.reduce((acc, v) => acc + v, 0);
  const mean = sum / values.length;

  if (values.length === 1) {
    return { mean, variance: 0, stdDev: 0, min: values[0], max: values[0] };
  }

  const squaredDiffs = values.map((v) => Math.pow(v - mean, 2));
  const variance = squaredDiffs.reduce((acc, v) => acc + v, 0) / (values.length - 1);
  const stdDev = Math.sqrt(variance);

  return {
    mean: Number(mean.toFixed(2)),
    variance: Number(variance.toFixed(2)),
    stdDev: Number(stdDev.toFixed(2)),
    min: Math.min(...values),
    max: Math.max(...values),
  };
}

/**
 * Aggregates individual stakeholder scores into group ratings using the arithmetic mean.
 * Missing evaluations are strictly excluded from the divisor (NOT treated as zero).
 */
export function aggregateCriterionScores(
  projectId: string,
  criterion: DecisionCriterion,
  evaluations: StakeholderEvaluation[],
  totalNormalizedWeight: number
): CriterionGroupScore {
  const matchingScores = evaluations
    .filter((e) => e.projectId === projectId && e.criterionId === criterion.id)
    .map((e) => e.score);

  const stats = calculateStats(matchingScores);

  return {
    criterionId: criterion.id,
    criterionName: criterion.name,
    weight: criterion.weight,
    normalizedWeight: Number(totalNormalizedWeight.toFixed(4)),
    groupMean: stats.mean,
    ratingsCount: matchingScores.length,
    standardDeviation: stats.stdDev,
    variance: stats.variance,
    minScore: stats.min,
    maxScore: stats.max,
    isContentious: stats.stdDev > 2.0 && matchingScores.length >= 2,
  };
}

/**
 * Calculates WSM Rankings for a set of projects and criteria.
 * Formula:
 *   FinalScore(P) = Sum[ (NormalizedWeight_c) * GroupScore(P, c) ]
 * Where NormalizedWeight_c = Weight_c / Sum(AllWeights)
 */
export function calculateWSMRankings(
  projects: ProjectAlternative[],
  criteria: DecisionCriterion[],
  evaluations: StakeholderEvaluation[],
  stakeholders: Stakeholder[]
): ProjectRanking[] {
  if (projects.length === 0 || criteria.length === 0) return [];

  // 1. Calculate sum of criteria weights for normalization
  const totalWeight = criteria.reduce((sum, c) => sum + (c.weight > 0 ? c.weight : 0), 0);
  const safeTotalWeight = totalWeight > 0 ? totalWeight : 1;

  // 2. Compute project scores
  const rawRankings = projects.map((project) => {
    let finalWeightedScore = 0;
    const criterionScores: Record<string, number> = {};
    const detailedCriteria: CriterionGroupScore[] = [];

    // Track unique stakeholders who evaluated this project
    const projectEvaluations = evaluations.filter((e) => e.projectId === project.id);
    const uniqueEvaluators = new Set(projectEvaluations.map((e) => e.stakeholderId));

    criteria.forEach((criterion) => {
      const normWeight = (criterion.weight > 0 ? criterion.weight : 0) / safeTotalWeight;
      const groupScore = aggregateCriterionScores(
        project.id,
        criterion,
        evaluations,
        normWeight
      );

      detailedCriteria.push(groupScore);
      criterionScores[criterion.id] = groupScore.groupMean;

      // Add to final score if we have valid ratings
      if (groupScore.ratingsCount > 0) {
        finalWeightedScore += normWeight * groupScore.groupMean;
      }
    });

    // Determine strongest and weakest criteria
    let strongest = { name: 'None', score: -Infinity };
    let weakest = { name: 'None', score: Infinity };

    detailedCriteria.forEach((dc) => {
      if (dc.ratingsCount > 0) {
        if (dc.groupMean > strongest.score) {
          strongest = { name: dc.criterionName, score: dc.groupMean };
        }
        if (dc.groupMean < weakest.score) {
          weakest = { name: dc.criterionName, score: dc.groupMean };
        }
      }
    });

    if (strongest.score === -Infinity) strongest = { name: 'N/A', score: 0 };
    if (weakest.score === Infinity) weakest = { name: 'N/A', score: 0 };

    const totalPossibleSlots = criteria.length * stakeholders.length;
    const actualSlots = projectEvaluations.length;
    const completeness = totalPossibleSlots > 0 ? (actualSlots / totalPossibleSlots) * 100 : 0;

    return {
      rank: 1, // temporary placeholder
      projectId: project.id,
      projectCode: project.projectId,
      projectName: project.name,
      finalScore: Number(finalWeightedScore.toFixed(2)),
      gapFromTop: 0,
      criterionScores,
      detailedCriteria,
      contributingStakeholders: uniqueEvaluators.size,
      totalPossibleStakeholders: stakeholders.length,
      completenessPercentage: Math.round(completeness),
      strongestCriterion: strongest,
      weakestCriterion: weakest,
    };
  });

  // 3. Sort descending by finalScore
  rawRankings.sort((a, b) => b.finalScore - a.finalScore);

  // 4. Assign ranks (handle ties deterministically)
  const topScore = rawRankings.length > 0 ? rawRankings[0].finalScore : 0;
  let currentRank = 1;

  for (let i = 0; i < rawRankings.length; i++) {
    if (i > 0) {
      if (rawRankings[i].finalScore < rawRankings[i - 1].finalScore) {
        currentRank = i + 1;
      }
    }
    rawRankings[i].rank = currentRank;
    rawRankings[i].gapFromTop = Number((topScore - rawRankings[i].finalScore).toFixed(2));
  }

  return rawRankings;
}

/**
 * Calculates a transparent confidence heuristic based on:
 * 1. Completeness rate of stakeholder evaluations
 * 2. Stakeholder score consistency (lower average stdDev gives higher consistency)
 * 3. Rank separation (gap between rank 1 and rank 2)
 */
export function calculateConfidence(
  rankings: ProjectRanking[],
  totalPossibleEvaluations: number,
  actualEvaluationsCount: number
): ConfidenceMetrics {
  // 1. Completion rate (0 - 100%)
  const completionRate =
    totalPossibleEvaluations > 0
      ? Math.min(100, Math.round((actualEvaluationsCount / totalPossibleEvaluations) * 100))
      : 0;

  // 2. Score consistency across all evaluated criteria
  let totalStdDev = 0;
  let countCells = 0;

  rankings.forEach((r) => {
    r.detailedCriteria.forEach((dc) => {
      if (dc.ratingsCount >= 2) {
        totalStdDev += dc.standardDeviation;
        countCells++;
      }
    });
  });

  const avgStdDev = countCells > 0 ? totalStdDev / countCells : 0;
  // Scale: 0 stdDev -> 100% consistency; >= 3.0 stdDev -> 0% consistency
  const scoreConsistency = Math.max(0, Math.min(100, Math.round((1 - avgStdDev / 3.0) * 100)));

  // 3. Rank separation between #1 and #2
  const separation =
    rankings.length >= 2 ? rankings[0].finalScore - rankings[1].finalScore : 1.0;
  // 0.50 score difference or higher is considered clear separation (100%)
  const separationScore = Math.min(100, Math.round((separation / 0.8) * 100));

  // Overall heuristic weighted score
  const overall = Math.round(
    completionRate * 0.5 + scoreConsistency * 0.3 + separationScore * 0.2
  );

  let label: ConfidenceMetrics['label'] = 'Low';
  if (overall >= 80) label = 'Very High';
  else if (overall >= 65) label = 'High';
  else if (overall >= 45) label = 'Medium';

  const explanation =
    `Confidence is ${label} (${overall}%) based on ${completionRate}% evaluation completion, ` +
    `an average stakeholder divergence of σ=${avgStdDev.toFixed(2)}, and a score gap of ` +
    `${separation.toFixed(2)} between the top project and runner-up.`;

  return {
    completionRate,
    scoreConsistency,
    rankSeparation: Number(separation.toFixed(2)),
    overallScore: overall,
    label,
    explanation,
  };
}

/**
 * Builds the complete DecisionResult object with diagnostic summaries.
 */
export function buildDecisionResult(
  sessionId: string,
  projects: ProjectAlternative[],
  criteria: DecisionCriterion[],
  evaluations: StakeholderEvaluation[],
  stakeholders: Stakeholder[]
): DecisionResult {
  const rankings = calculateWSMRankings(projects, criteria, evaluations, stakeholders);

  const totalPossible = projects.length * criteria.length * stakeholders.length;
  const isComplete = evaluations.length >= totalPossible && totalPossible > 0;
  const confidence = calculateConfidence(rankings, totalPossible, evaluations.length);

  // Identify consensus & contention
  const agreementSet: string[] = [];
  const disagreementSet: string[] = [];

  rankings.forEach((r) => {
    r.detailedCriteria.forEach((dc) => {
      if (dc.ratingsCount >= 2) {
        if (dc.standardDeviation <= 0.6) {
          agreementSet.push(`${r.projectName} on "${dc.criterionName}" (mean: ${dc.groupMean}, σ=${dc.standardDeviation})`);
        } else if (dc.standardDeviation >= 1.5) {
          disagreementSet.push(`${r.projectName} on "${dc.criterionName}" (mean: ${dc.groupMean}, σ=${dc.standardDeviation})`);
        }
      }
    });
  });

  const winner = rankings[0];
  let topReason = 'No evaluations submitted yet.';
  if (winner) {
    const topCrit = winner.detailedCriteria
      .slice()
      .sort((a, b) => b.groupMean * b.normalizedWeight - a.groupMean * a.normalizedWeight)[0];

    topReason =
      `"${winner.projectName}" achieved Rank 1 with a weighted score of ${winner.finalScore.toFixed(2)}/10. ` +
      `Its highest weighted contribution came from "${topCrit?.criterionName || 'Primary Criteria'}" ` +
      `(Group Mean: ${topCrit?.groupMean.toFixed(2) || 0}/10, Weight: ${topCrit?.weight || 0}%).`;
  }

  return {
    sessionId,
    calculatedAt: new Date().toISOString(),
    methodology: 'Weighted Sum Model (WSM) with Arithmetic Mean Aggregation',
    isComplete,
    rankings,
    confidence,
    topRecommendationReason: topReason,
    areasOfAgreement: agreementSet.slice(0, 5),
    areasOfDisagreement: disagreementSet.slice(0, 5),
  };
}
