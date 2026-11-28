// ============================================================
// DECISIONHUB - Types Definition
// Group Decision Support System (GDSS) for Project Selection
// ============================================================

export type SessionStatus = 'draft' | 'open' | 'analysis' | 'completed';

export interface Stakeholder {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  avatarColor: string;
  perspective: string; // e.g., 'Prioritizes cost efficiency and high ROI'
  weight?: number; // relative voting weight if applicable (default 1.0)
}

export interface DecisionCriterion {
  id: string;
  name: string;
  description: string;
  weight: number; // 0 to 100 (sum across active criteria = 100)
  isBenefit: boolean; // true = benefit (higher is better), false = cost (lower is better, but evaluated on preference scale 10=best)
  category: 'strategic' | 'financial' | 'feasibility' | 'impact' | 'risk' | 'governance';
  scoringScale: string; // e.g. "1 = Poor, 10 = Exceptional"
  examples: string;
}

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type BusinessImpact = 'low' | 'medium' | 'high' | 'very_high';
export type ProjectStatus = 'proposed' | 'under_review' | 'approved' | 'rejected';

export interface ProjectAlternative {
  id: string;
  projectId: string; // e.g. "PRJ-001"
  name: string;
  description: string;
  businessObjective: string;
  budget: number; // in USD or INR
  roi: number; // ROI percentage e.g. 185%
  durationMonths: number;
  expectedImpact: BusinessImpact;
  feasibilityScore: number; // 1-10
  riskLevel: RiskLevel;
  strategicAlignment: number; // 1-10
  owner: string;
  department: string;
  status: ProjectStatus;
  tags: string[];
}

export interface StakeholderEvaluation {
  id: string;
  sessionId: string;
  projectId: string;
  criterionId: string;
  stakeholderId: string;
  score: number; // 1 to 10 preference scale
  rationale?: string;
  confidence?: number; // 1 to 5
  submittedAt: string; // ISO string
  updatedAt?: string;
}

export interface CriterionGroupScore {
  criterionId: string;
  criterionName: string;
  weight: number;
  normalizedWeight: number;
  groupMean: number;
  ratingsCount: number;
  standardDeviation: number;
  variance: number;
  minScore: number;
  maxScore: number;
  isContentious: boolean; // stdDev > 2.0
}

export interface ProjectRanking {
  rank: number;
  projectId: string;
  projectCode: string;
  projectName: string;
  finalScore: number; // 1.00 - 10.00
  gapFromTop: number;
  criterionScores: Record<string, number>; // criterionId -> group average
  detailedCriteria: CriterionGroupScore[];
  contributingStakeholders: number;
  totalPossibleStakeholders: number;
  completenessPercentage: number;
  strongestCriterion: { name: string; score: number };
  weakestCriterion: { name: string; score: number };
}

export interface ConfidenceMetrics {
  completionRate: number; // 0-100%
  scoreConsistency: number; // 0-100% (based on standard deviations)
  rankSeparation: number; // score gap between #1 and #2
  overallScore: number; // 0-100%
  label: 'Low' | 'Medium' | 'High' | 'Very High';
  explanation: string;
}

export interface DecisionResult {
  sessionId: string;
  calculatedAt: string;
  methodology: string; // "Weighted Sum Model (WSM)"
  isComplete: boolean; // all required stakeholders submitted all ratings
  rankings: ProjectRanking[];
  confidence: ConfidenceMetrics;
  topRecommendationReason: string;
  areasOfAgreement: string[];
  areasOfDisagreement: string[];
}

export interface DecisionSession {
  id: string;
  name: string;
  description: string;
  organization: string;
  owner: string;
  createdAt: string;
  deadline: string;
  status: SessionStatus;
  stakeholderIds: string[];
  projectIds: string[];
  criteriaIds: string[];
  finalResult?: DecisionResult;
}

export type HistoryEventType =
  | 'session_created'
  | 'session_updated'
  | 'project_added'
  | 'project_updated'
  | 'project_deleted'
  | 'criterion_added'
  | 'criterion_updated'
  | 'weights_normalized'
  | 'evaluation_submitted'
  | 'evaluation_updated'
  | 'calculation_run'
  | 'session_finalized'
  | 'report_exported'
  | 'data_reset';

export interface HistoryEntry {
  id: string;
  sessionId: string;
  sessionName?: string;
  eventType: HistoryEventType;
  description: string;
  actor: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface SensitivityAdjustment {
  criterionId: string;
  newWeight: number; // 0-100
}

export interface SensitivityRankChange {
  projectId: string;
  projectName: string;
  originalRank: number;
  newRank: number;
  originalScore: number;
  newScore: number;
  rankDelta: number; // originalRank - newRank (positive means improved rank)
}

export interface SensitivityAnalysisResult {
  criterionId: string;
  criterionName: string;
  originalWeight: number;
  testedWeight: number;
  newRankings: ProjectRanking[];
  rankChanges: SensitivityRankChange[];
  winnerChanged: boolean;
  newWinnerName: string;
}

export interface GDSSAppState {
  sessions: DecisionSession[];
  activeSessionId: string;
  projects: ProjectAlternative[];
  criteria: DecisionCriterion[];
  stakeholders: Stakeholder[];
  evaluations: StakeholderEvaluation[];
  history: HistoryEntry[];
  currentStakeholderId: string; // for demonstration stakeholder persona switching
  theme: 'light' | 'dark';
}
