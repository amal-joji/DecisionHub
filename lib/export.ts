// ============================================================
// Report & CSV Export Service
// Generates formatted CSVs and formal downloadable HTML reports
// ============================================================

import {
  DecisionSession,
  ProjectAlternative,
  DecisionCriterion,
  Stakeholder,
  StakeholderEvaluation,
  ProjectRanking,
  DecisionResult,
} from '@/types';

/**
 * Downloads a text or CSV string as a file in the browser.
 */
export function downloadFile(content: string, filename: string, mimeType: string = 'text/csv;charset=utf-8;'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Escapes and wraps a string value for safe CSV cell inclusion.
 */
export function formatCsvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

/**
 * Generates and downloads a CSV of the final project rankings and criterion group scores.
 */
export function exportRankingsToCSV(
  session: DecisionSession | undefined,
  rankings: ProjectRanking[],
  criteria: DecisionCriterion[]
): void {
  const headers = ['Rank', 'Project ID', 'Project Name', 'Final WSM Score (1-10)', 'Gap from Top'];
  criteria.forEach((c) => {
    headers.push(`${c.name} (${c.weight}%)`);
  });
  headers.push('Evaluators Count', 'Completeness %');

  const rows: (string | number)[][] = rankings.map((r) => {
    const row: (string | number)[] = [
      r.rank,
      r.projectCode,
      formatCsvCell(r.projectName),
      r.finalScore.toFixed(2),
      r.gapFromTop.toFixed(2),
    ];
    criteria.forEach((c) => {
      const score = r.criterionScores[c.id] !== undefined ? r.criterionScores[c.id].toFixed(2) : 'N/A';
      row.push(score);
    });
    row.push(r.contributingStakeholders, `${r.completenessPercentage}%`);
    return row;
  });

  const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\r\n');
  const sessionPrefix = session?.name.toLowerCase().replace(/[^a-z0-9]/g, '_') || 'decisionhub';
  downloadFile(csvContent, `${sessionPrefix}_rankings.csv`);
}

/**
 * Generates and downloads a CSV of all raw stakeholder evaluations.
 */
export function exportEvaluationsToCSV(
  session: DecisionSession | undefined,
  evaluations: StakeholderEvaluation[],
  projects: ProjectAlternative[],
  criteria: DecisionCriterion[],
  stakeholders: Stakeholder[]
): void {
  const headers = [
    'Evaluation ID',
    'Stakeholder Name',
    'Stakeholder Role',
    'Stakeholder Department',
    'Project ID',
    'Project Name',
    'Criterion Name',
    'Criterion Weight %',
    'Score (1-10)',
    'Confidence',
    'Rationale',
    'Submitted Timestamp',
  ];

  const rows = evaluations.map((e) => {
    const s = stakeholders.find((st) => st.id === e.stakeholderId);
    const p = projects.find((pr) => pr.id === e.projectId);
    const c = criteria.find((cr) => cr.id === e.criterionId);

    return [
      e.id,
      formatCsvCell(s?.name || e.stakeholderId),
      formatCsvCell(s?.role || 'Evaluator'),
      formatCsvCell(s?.department || 'N/A'),
      p?.projectId || e.projectId,
      formatCsvCell(p?.name || ''),
      formatCsvCell(c?.name || ''),
      c?.weight || 0,
      e.score,
      e.confidence || 4,
      formatCsvCell(e.rationale || ''),
      e.submittedAt,
    ].join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\r\n');
  const sessionPrefix = session?.name.toLowerCase().replace(/[^a-z0-9]/g, '_') || 'decisionhub';
  downloadFile(csvContent, `${sessionPrefix}_detailed_evaluations.csv`);
}

/**
 * Triggers standard browser window print dialog for PDF generation.
 */
export function printReport(): void {
  if (typeof window !== 'undefined') {
    window.print();
  }
}
