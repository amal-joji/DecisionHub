// ============================================================
// Sample Dataset: IT Investment Portfolio Selection — 2026
// Comprehensive, realistic, and internally consistent demonstration data
// ============================================================

import {
  DecisionSession,
  ProjectAlternative,
  DecisionCriterion,
  Stakeholder,
  StakeholderEvaluation,
  HistoryEntry,
  GDSSAppState,
} from '@/types';
import { buildDecisionResult } from './algorithms/wsm';

export const SAMPLE_STAKEHOLDERS: Stakeholder[] = [
  {
    id: 's1',
    name: 'Arjun Sharma',
    role: 'Project Manager',
    department: 'PMO & Governance',
    email: 'arjun.sharma@techcorp.internal',
    avatarColor: 'bg-blue-600',
    perspective: 'Prioritizes strategic alignment, timeline predictability, and implementation feasibility.',
    weight: 1.0,
  },
  {
    id: 's2',
    name: 'Priya Mehta',
    role: 'Finance Manager',
    department: 'Corporate Finance',
    email: 'priya.mehta@techcorp.internal',
    avatarColor: 'bg-emerald-600',
    perspective: 'Demands rigorous capital efficiency, high NPV/ROI, and low operational expenditure.',
    weight: 1.0,
  },
  {
    id: 's3',
    name: 'Rahul Verma',
    role: 'Technical Lead',
    department: 'Software Engineering & Architecture',
    email: 'rahul.verma@techcorp.internal',
    avatarColor: 'bg-indigo-600',
    perspective: 'Emphasizes technical feasibility, architectural soundness, and low technical debt/security risk.',
    weight: 1.0,
  },
  {
    id: 's4',
    name: 'Sunita Rao',
    role: 'Operations Manager',
    department: 'Global Operations',
    email: 'sunita.rao@techcorp.internal',
    avatarColor: 'bg-amber-600',
    perspective: 'Focuses on operational resilience, change management impact, and service continuity.',
    weight: 1.0,
  },
  {
    id: 's5',
    name: 'Deepak Nair',
    role: 'Business Analyst',
    department: 'Strategy & Customer Insights',
    email: 'deepak.nair@techcorp.internal',
    avatarColor: 'bg-purple-600',
    perspective: 'Evaluates market differentiation, user satisfaction impact, and business value delivery.',
    weight: 1.0,
  },
];

export const SAMPLE_PROJECTS: ProjectAlternative[] = [
  {
    id: 'p1',
    projectId: 'PRJ-001',
    name: 'Project Alpha: AI-Powered Customer Support',
    description:
      'Deploy autonomous AI agents and conversational LLM pipelines integrated with the CRM to resolve Tier-1 customer queries 24/7 and route complex issues.',
    businessObjective:
      'Reduce customer ticket resolution time by 55%, improve CSAT from 74% to 91%, and lower customer support OPEX by $420k annually.',
    budget: 1200000,
    roi: 185,
    durationMonths: 12,
    expectedImpact: 'high',
    feasibilityScore: 7,
    riskLevel: 'medium',
    strategicAlignment: 9,
    owner: 'Arjun Sharma',
    department: 'Customer Experience & AI',
    status: 'under_review',
    tags: ['GenAI', 'Automation', 'Customer Success', 'High ROI'],
  },
  {
    id: 'p2',
    projectId: 'PRJ-002',
    name: 'Project Beta: Enterprise Resource Planning Modernization',
    description:
      'Migrate monolithic on-premise SAP ERP to cloud-native SAP S/4HANA with automated supply-chain reconciliation and real-time ledger accounting.',
    businessObjective:
      'Consolidate 14 legacy departmental ledgers into a unified financial reporting core, cutting monthly close cycle from 12 days to 3 days.',
    budget: 2500000,
    roi: 120,
    durationMonths: 18,
    expectedImpact: 'very_high',
    feasibilityScore: 8,
    riskLevel: 'medium',
    strategicAlignment: 8,
    owner: 'Sunita Rao',
    department: 'Global Operations',
    status: 'under_review',
    tags: ['ERP', 'Cloud Migration', 'Core Systems', 'High Budget'],
  },
  {
    id: 'p3',
    projectId: 'PRJ-003',
    name: 'Project Gamma: Cybersecurity Infrastructure Upgrade',
    description:
      'Implement Zero Trust Network Access (ZTNA), Automated Privileged Access Management (PAM), SIEM anomaly detection, and achieve ISO 27001 / SOC-2 Type II audit certification.',
    businessObjective:
      'Eliminate perimeter vulnerabilities, satisfy enterprise client compliance mandates, and mitigate catastrophic regulatory breach liabilities.',
    budget: 800000,
    roi: 95,
    durationMonths: 9,
    expectedImpact: 'high',
    feasibilityScore: 9,
    riskLevel: 'low',
    strategicAlignment: 7,
    owner: 'Rahul Verma',
    department: 'Information Security & Compliance',
    status: 'under_review',
    tags: ['Zero Trust', 'Cybersecurity', 'Compliance', 'SOC-2'],
  },
  {
    id: 'p4',
    projectId: 'PRJ-004',
    name: 'Project Delta: Customer Analytics & Business Intelligence',
    description:
      'Build a modern real-time data lakehouse and executive analytics intelligence portal uniting telemetry, churn prediction, and dynamic customer segment profiling.',
    businessObjective:
      'Empower leadership and product teams with automated real-time KPI alerts, reducing customer churn by 4.2% and unlocking cross-sell upsell opportunities.',
    budget: 950000,
    roi: 210,
    durationMonths: 14,
    expectedImpact: 'very_high',
    feasibilityScore: 7,
    riskLevel: 'medium',
    strategicAlignment: 9,
    owner: 'Deepak Nair',
    department: 'Data & Corporate Strategy',
    status: 'under_review',
    tags: ['Lakehouse', 'BI Analytics', 'Machine Learning', 'High Value'],
  },
  {
    id: 'p5',
    projectId: 'PRJ-005',
    name: 'Project Epsilon: Cloud Infrastructure Migration',
    description:
      'Re-platform surviving on-prem bare-metal server clusters to AWS & GCP multi-cloud infrastructure with Terraform Infrastructure as Code (IaC) and Kubernetes orchestration.',
    businessObjective:
      'Achieve 99.99% system uptime SLA, cut hardware refresh cycle expenses, and scale infrastructure elasticity seamlessly during seasonal demand peaks.',
    budget: 1800000,
    roi: 140,
    durationMonths: 16,
    expectedImpact: 'high',
    feasibilityScore: 8,
    riskLevel: 'low',
    strategicAlignment: 7,
    owner: 'Rahul Verma',
    department: 'DevOps & Cloud Engineering',
    status: 'under_review',
    tags: ['DevOps', 'Kubernetes', 'Multi-Cloud', 'Infrastructure'],
  },
];

export const SAMPLE_CRITERIA: DecisionCriterion[] = [
  {
    id: 'c1',
    name: 'Strategic Alignment',
    description: 'Degree of synergy with corporate multi-year digital transformation vision and core OKRs.',
    weight: 25,
    isBenefit: true,
    category: 'strategic',
    scoringScale: '1 = Negligible alignment, 5 = Moderate tactical alignment, 10 = Direct execution of core board objectives.',
    examples: 'Direct contribution to top-tier enterprise strategy, brand equity, and multi-year positioning.',
  },
  {
    id: 'c2',
    name: 'Expected ROI',
    description: 'Projected financial return, net present value (NPV), and capital payback period velocity.',
    weight: 20,
    isBenefit: true,
    category: 'financial',
    scoringScale: '1 = Negative/sub-hurdle ROI (<50%), 5 = Satisfactory return (100%), 10 = Outstanding (>200% ROI, payback <12 mo).',
    examples: 'Quantifiable cash flow generation, cost deflection, or measurable revenue expansion.',
  },
  {
    id: 'c3',
    name: 'Implementation Feasibility',
    description: 'Internal execution capability, architectural readiness, vendor maturity, and timeline realism.',
    weight: 20,
    isBenefit: true,
    category: 'feasibility',
    scoringScale: '1 = Extreme engineering barrier / unknown tech, 5 = Standard delivery risk, 10 = Proven tech stack, immediate team readiness.',
    examples: 'Availability of required specialized skills, existing tooling, and validated milestone plans.',
  },
  {
    id: 'c4',
    name: 'Business Impact',
    description: 'Breadth of transformational impact on operational speed, customer satisfaction, and stakeholder value.',
    weight: 15,
    isBenefit: true,
    category: 'impact',
    scoringScale: '1 = Minimal local effect, 5 = Meaningful departmental enhancement, 10 = Enterprise-wide seismic improvement.',
    examples: 'Direct uplift in customer retention, workforce productivity, and service level delivery.',
  },
  {
    id: 'c5',
    name: 'Cost Efficiency',
    description: 'Prudence of total cost of ownership (TCO) relative to deliverable scope and resource consumption.',
    weight: 10,
    isBenefit: true,
    category: 'financial',
    scoringScale: '1 = Poor capital efficiency / runaway cost risk, 5 = Fair market cost, 10 = Highly lean capital utilization.',
    examples: 'Evaluation of capital expenditure (CAPEX) and recurring maintenance burden.',
  },
  {
    id: 'c6',
    name: 'Risk Management',
    description: 'Favorability of the project risk profile (regulatory, technical failure, and vendor lock-in).',
    weight: 10,
    isBenefit: true,
    category: 'risk',
    scoringScale: '1 = Severe operational/legal hazard, 5 = Manageable known risks, 10 = Minimal risk, robust containment.',
    examples: 'Security compliance, disaster recovery resilience, and failure blast radius.',
  },
];

// Helper to generate 150 deterministic, realistic evaluations
function generateSampleEvaluations(): StakeholderEvaluation[] {
  // Raw scores structured by stakeholder -> project -> criteria [c1..c6]
  const scoresMatrix: Record<string, Record<string, number[]>> = {
    // Arjun Sharma (PM - Strategic & Feasibility focused)
    s1: {
      p1: [9, 8, 7, 8, 6, 7], // PRJ-001
      p2: [8, 7, 8, 9, 5, 7], // PRJ-002
      p3: [7, 5, 9, 7, 8, 9], // PRJ-003
      p4: [9, 9, 7, 9, 7, 7], // PRJ-004
      p5: [7, 6, 8, 7, 6, 8], // PRJ-005
    },
    // Priya Mehta (Finance - ROI & Cost efficiency focused)
    s2: {
      p1: [8, 9, 7, 8, 7, 6],
      p2: [7, 6, 8, 9, 4, 7],
      p3: [6, 5, 9, 6, 9, 9],
      p4: [8, 10, 7, 9, 8, 7],
      p5: [6, 7, 8, 7, 5, 8],
    },
    // Rahul Verma (Tech Lead - Feasibility & Risk focused)
    s3: {
      p1: [8, 7, 8, 8, 6, 7],
      p2: [8, 6, 9, 8, 5, 7],
      p3: [7, 5, 10, 7, 9, 10],
      p4: [9, 8, 7, 9, 7, 6],
      p5: [7, 6, 9, 7, 6, 9],
    },
    // Sunita Rao (Operations - Impact & Operational continuity focused)
    s4: {
      p1: [9, 8, 7, 9, 6, 7],
      p2: [9, 7, 8, 10, 5, 7],
      p3: [6, 5, 9, 6, 8, 9],
      p4: [8, 9, 7, 9, 7, 6],
      p5: [7, 7, 8, 8, 6, 8],
    },
    // Deepak Nair (Business Analyst - Business value & Market impact focused)
    s5: {
      p1: [9, 9, 7, 9, 7, 7],
      p2: [8, 7, 8, 8, 5, 7],
      p3: [7, 5, 8, 7, 8, 9],
      p4: [9, 10, 7, 10, 8, 7],
      p5: [7, 7, 8, 7, 6, 8],
    },
  };

  const rationales: Record<string, string> = {
    c1: 'Alignment evaluated against executive multi-year transformation targets.',
    c2: 'Based on projected net benefit over 36 months vs capital outlay.',
    c3: 'Assessed delivery team competence, technical readiness, and vendor delivery risks.',
    c4: 'Reflects anticipated impact across customer and internal operational workflows.',
    c5: 'Evaluated unit cost efficiency and budget conservation value.',
    c6: 'Assessed cybersecurity, operational failure, and regulatory breach risks.',
  };

  const critKeys = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
  const evals: StakeholderEvaluation[] = [];
  const baseTime = new Date('2026-11-01T09:00:00Z').getTime();
  let counter = 0;

  for (const sId of Object.keys(scoresMatrix)) {
    for (const pId of Object.keys(scoresMatrix[sId])) {
      const scores = scoresMatrix[sId][pId];
      scores.forEach((score, idx) => {
        counter++;
        const cId = critKeys[idx];
        evals.push({
          id: `eval-${sId}-${pId}-${cId}`,
          sessionId: 'sess-001',
          projectId: pId,
          criterionId: cId,
          stakeholderId: sId,
          score,
          confidence: score >= 8 ? 5 : 4,
          rationale: rationales[cId],
          submittedAt: new Date(baseTime + counter * 3600000).toISOString(),
        });
      });
    }
  }

  return evals;
}

export const SAMPLE_EVALUATIONS = generateSampleEvaluations();

export const SAMPLE_SESSION: DecisionSession = {
  id: 'sess-001',
  name: 'IT Investment Portfolio Selection — 2026',
  description:
    'Collaborative multi-criteria evaluation of five strategic IT initiatives to allocate FY2026 enterprise capital expenditure ($7.25M pool) among competing corporate priorities.',
  organization: 'TechCorp Solutions International Ltd.',
  owner: 'Arjun Sharma',
  createdAt: '2026-10-20T10:00:00.000Z',
  deadline: '2026-11-15T18:00:00.000Z',
  status: 'completed',
  stakeholderIds: ['s1', 's2', 's3', 's4', 's5'],
  projectIds: ['p1', 'p2', 'p3', 'p4', 'p5'],
  criteriaIds: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'],
  finalResult: buildDecisionResult(
    'sess-001',
    SAMPLE_PROJECTS,
    SAMPLE_CRITERIA,
    SAMPLE_EVALUATIONS,
    SAMPLE_STAKEHOLDERS
  ),
};

export const SAMPLE_HISTORY: HistoryEntry[] = [
  {
    id: 'hist-001',
    sessionId: 'sess-001',
    sessionName: 'IT Investment Portfolio Selection — 2026',
    eventType: 'session_created',
    description: 'Decision session "IT Investment Portfolio Selection — 2026" established by session owner.',
    actor: 'Arjun Sharma (Project Manager)',
    timestamp: '2026-10-20T10:00:00.000Z',
  },
  {
    id: 'hist-002',
    sessionId: 'sess-001',
    sessionName: 'IT Investment Portfolio Selection — 2026',
    eventType: 'project_added',
    description: '5 project alternatives (Alpha, Beta, Gamma, Delta, Epsilon) submitted into evaluation pool.',
    actor: 'Arjun Sharma (Project Manager)',
    timestamp: '2026-10-20T11:15:00.000Z',
  },
  {
    id: 'hist-003',
    sessionId: 'sess-001',
    sessionName: 'IT Investment Portfolio Selection — 2026',
    eventType: 'criterion_added',
    description: 'Defined 6 decision criteria and normalized weights to exactly 100%.',
    actor: 'Arjun Sharma (Project Manager)',
    timestamp: '2026-10-20T12:00:00.000Z',
  },
  {
    id: 'hist-004',
    sessionId: 'sess-001',
    sessionName: 'IT Investment Portfolio Selection — 2026',
    eventType: 'evaluation_submitted',
    description: 'Project Manager Arjun Sharma completed evaluations for all 5 project alternatives (30 ratings).',
    actor: 'Arjun Sharma (Project Manager)',
    timestamp: '2026-11-01T11:00:00.000Z',
  },
  {
    id: 'hist-005',
    sessionId: 'sess-001',
    sessionName: 'IT Investment Portfolio Selection — 2026',
    eventType: 'evaluation_submitted',
    description: 'Finance Manager Priya Mehta submitted all financial & operational ratings (30 ratings).',
    actor: 'Priya Mehta (Finance Manager)',
    timestamp: '2026-11-01T15:30:00.000Z',
  },
  {
    id: 'hist-006',
    sessionId: 'sess-001',
    sessionName: 'IT Investment Portfolio Selection — 2026',
    eventType: 'evaluation_submitted',
    description: 'Technical Lead Rahul Verma submitted architectural feasibility and risk ratings (30 ratings).',
    actor: 'Rahul Verma (Technical Lead)',
    timestamp: '2026-11-02T10:15:00.000Z',
  },
  {
    id: 'hist-007',
    sessionId: 'sess-001',
    sessionName: 'IT Investment Portfolio Selection — 2026',
    eventType: 'evaluation_submitted',
    description: 'Operations Manager Sunita Rao completed all operational continuity ratings (30 ratings).',
    actor: 'Sunita Rao (Operations Manager)',
    timestamp: '2026-11-02T14:45:00.000Z',
  },
  {
    id: 'hist-008',
    sessionId: 'sess-001',
    sessionName: 'IT Investment Portfolio Selection — 2026',
    eventType: 'evaluation_submitted',
    description: 'Business Analyst Deepak Nair completed all business value and market ratings (30 ratings).',
    actor: 'Deepak Nair (Business Analyst)',
    timestamp: '2026-11-02T17:00:00.000Z',
  },
  {
    id: 'hist-009',
    sessionId: 'sess-001',
    sessionName: 'IT Investment Portfolio Selection — 2026',
    eventType: 'calculation_run',
    description: 'Group decision engine aggregated 150 evaluations via Weighted Sum Model (WSM). Rank #1 assigned to PRJ-004.',
    actor: 'System Decision Engine',
    timestamp: '2026-11-03T09:00:00.000Z',
  },
  {
    id: 'hist-010',
    sessionId: 'sess-001',
    sessionName: 'IT Investment Portfolio Selection — 2026',
    eventType: 'session_finalized',
    description: 'Decision session reached 100% stakeholder participation and was marked as Completed.',
    actor: 'Arjun Sharma (Project Manager)',
    timestamp: '2026-11-03T10:30:00.000Z',
  },
  {
    id: 'hist-011',
    sessionId: 'sess-001',
    sessionName: 'IT Investment Portfolio Selection — 2026',
    eventType: 'report_exported',
    description: 'Formal Comprehensive Project Selection Report previewed and exported.',
    actor: 'Arjun Sharma (Project Manager)',
    timestamp: '2026-11-03T11:00:00.000Z',
  },
];

export const INITIAL_APP_STATE: GDSSAppState = {
  sessions: [SAMPLE_SESSION],
  activeSessionId: 'sess-001',
  projects: SAMPLE_PROJECTS,
  criteria: SAMPLE_CRITERIA,
  stakeholders: SAMPLE_STAKEHOLDERS,
  evaluations: SAMPLE_EVALUATIONS,
  history: SAMPLE_HISTORY,
  currentStakeholderId: 's1', // Arjun Sharma active by default
  theme: 'light',
};
