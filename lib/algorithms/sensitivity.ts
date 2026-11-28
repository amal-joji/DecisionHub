// ============================================================
// Sensitivity Analysis Engine
// Evaluates ranking stability under criteria weight adjustments
// ============================================================

import {
  ProjectAlternative,
  DecisionCriterion,
  StakeholderEvaluation,
  Stakeholder,
  SensitivityAnalysisResult,
  SensitivityRankChange,
} from '@/types';
import { calculateWSMRankings } from './wsm';

/**
 * Runs sensitivity analysis on a single criterion by adjusting its weight to `testedWeight`
 * and proportionally redistributing the remaining weight across other criteria.
 */
export function runSensitivityAnalysis(
  criterionId: string,
  testedWeight: number, // 0 to 100
  projects: ProjectAlternative[],
  criteria: DecisionCriterion[],
  evaluations: StakeholderEvaluation[],
  stakeholders: Stakeholder[]
): SensitivityAnalysisResult {
  const targetCrit = criteria.find((c) => c.id === criterionId);
  if (!targetCrit) {
    throw new Error(`Criterion with ID ${criterionId} not found`);
  }

  // 1. Calculate baseline original rankings
  const originalRankings = calculateWSMRankings(projects, criteria, evaluations, stakeholders);
  const originalWinner = originalRankings[0];

  // 2. Adjust target weight and proportionally rescale other criteria
  const otherCriteria = criteria.filter((c) => c.id !== criterionId);
  const otherOriginalSum = otherCriteria.reduce((sum, c) => sum + (c.weight > 0 ? c.weight : 0), 0);

  const remainingWeight = Math.max(0, 100 - testedWeight);

  const adjustedCriteria: DecisionCriterion[] = criteria.map((c) => {
    if (c.id === criterionId) {
      return { ...c, weight: testedWeight };
    }
    if (otherOriginalSum === 0) {
      return { ...c, weight: remainingWeight / (otherCriteria.length || 1) };
    }
    // Proportional scaling
    const rescaled = (c.weight / otherOriginalSum) * remainingWeight;
    return { ...c, weight: Number(rescaled.toFixed(2)) };
  });

  // 3. Compute new rankings with adjusted criteria
  const newRankings = calculateWSMRankings(projects, adjustedCriteria, evaluations, stakeholders);
  const newWinner = newRankings[0];

  // 4. Determine rank changes
  const rankChanges: SensitivityRankChange[] = originalRankings.map((orig) => {
    const updated = newRankings.find((n) => n.projectId === orig.projectId);
    const newRank = updated ? updated.rank : orig.rank;
    const newScore = updated ? updated.finalScore : orig.finalScore;

    return {
      projectId: orig.projectId,
      projectName: orig.projectName,
      originalRank: orig.rank,
      newRank,
      originalScore: orig.finalScore,
      newScore,
      rankDelta: orig.rank - newRank, // positive = climbed rank, negative = dropped rank
    };
  });

  return {
    criterionId,
    criterionName: targetCrit.name,
    originalWeight: targetCrit.weight,
    testedWeight,
    newRankings,
    rankChanges,
    winnerChanged: originalWinner?.projectId !== newWinner?.projectId,
    newWinnerName: newWinner?.projectName || 'N/A',
  };
}

/**
 * Generates data points for a Sensitivity Curve chart:
 * Evaluates rankings across weight range [0%, 10%, 20%, ..., 100%] for a given criterion.
 */
export function generateSensitivityCurveData(
  criterionId: string,
  projects: ProjectAlternative[],
  criteria: DecisionCriterion[],
  evaluations: StakeholderEvaluation[],
  stakeholders: Stakeholder[]
): Array<{ weight: number; [projectName: string]: number }> {
  const steps = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

  return steps.map((w) => {
    const result = runSensitivityAnalysis(criterionId, w, projects, criteria, evaluations, stakeholders);
    const point: { weight: number; [projectName: string]: number } = { weight: w };

    result.newRankings.forEach((r) => {
      point[r.projectName] = r.finalScore;
    });

    return point;
  });
}
