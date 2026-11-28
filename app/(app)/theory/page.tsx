'use client';

// ============================================================
// DECISIONHUB - MIS Educational Foundation & Viva Guide
// In-depth theoretical grounding in Group Decision Support Systems
// ============================================================

import React, { useState } from 'react';
import {
  BookOpen,
  Cpu,
  Database,
  Users,
  Workflow,
  CheckCircle2,
  AlertTriangle,
  Scale,
  ShieldCheck,
  Building,
  GraduationCap,
  Sparkles,
  HelpCircle,
  FileCode,
} from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Cards';

export default function TheoryPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'simon' | 'wsm' | 'comparison' | 'governance'>('overview');

  return (
    <div className="space-y-6">
      {/* ── Page Header ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-bold uppercase tracking-wider mb-1">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>B.Tech MIS Curriculum & Viva Preparation Guide</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            MIS Theory & Decision Science
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Theoretical architecture, Simon&apos;s decision-making model, MCDA mathematical formulas, and governance principles
          </p>
        </div>
      </div>

      {/* ── Navigation Tabs ─────────────────────────────────── */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-1">
        {[
          { id: 'overview', label: 'GDSS Fundamentals & Subsystems' },
          { id: 'simon', label: "Simon's 4-Phase Decision Model" },
          { id: 'wsm', label: 'WSM Algorithm & Worked Numerical Proof' },
          { id: 'comparison', label: 'GDSS vs. DSS vs. MIS Matrix' },
          { id: 'governance', label: 'Ethics, Benefits & Viva Questions' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-t-lg text-xs font-bold transition flex-shrink-0 ${
              activeTab === tab.id
                ? 'bg-white text-indigo-600 border-t-2 border-indigo-600 border-x border-slate-200 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── TAB 1: GDSS Fundamentals ────────────────────────── */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Definition */}
          <Card>
            <CardHeader
              title="A. What is a Group Decision Support System (GDSS)?"
              subtitle="Formal definition and organizational context in Management Information Systems"
            />
            <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
              <p>
                A <strong>Group Decision Support System (GDSS)</strong> is an interactive computer-based information system
                that facilitates the solution of <strong>unstructured or semi-structured problems</strong> by a set of
                decision-makers working together as a team. While a traditional Decision Support System (DSS) aids a single
                analyst or manager, a GDSS is designed explicitly to aggregate divergent stakeholder perspectives, foster
                consensus, and mitigate cognitive biases.
              </p>
              <div className="p-3.5 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-900 font-medium">
                <strong>Core GDSS Goal in Project Selection:</strong> Capital allocation decisions cannot rely on pure financial
                calculations alone (e.g. NPV) or purely qualitative executive intuition. A GDSS merges quantitative financial
                hurdles with qualitative organizational alignment, technological feasibility, and operational risk.
              </div>
            </div>
          </Card>

          {/* 6 Subsystems */}
          <Card>
            <CardHeader
              title="B. The Six Structural Subsystems of a GDSS"
              subtitle="How this application maps directly to the classical academic architecture"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
                <div className="flex items-center gap-2 text-indigo-700 font-bold">
                  <Database className="h-4 w-4" />
                  <span>1. Data Management Subsystem</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  Stores project proposals, stakeholder credentials, criteria hierarchies, weights, and evaluation logs in
                  a relational schema (persisted in local storage / SQLite).
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
                <div className="flex items-center gap-2 text-cyan-700 font-bold">
                  <Cpu className="h-4 w-4" />
                  <span>2. Model Management Subsystem</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  Houses the Multi-Criteria Decision Analysis (MCDA) mathematical solvers: Weighted Sum Model (WSM),
                  arithmetic mean aggregation, and sensitivity curves.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-700 font-bold">
                  <Workflow className="h-4 w-4" />
                  <span>3. Dialogue / User Interface Subsystem</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  Provides interactive graphical dashboards, radar charts, sliders, and heatmaps that allow non-technical
                  executives to interact seamlessly with quantitative models.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
                <div className="flex items-center gap-2 text-amber-700 font-bold">
                  <Users className="h-4 w-4" />
                  <span>4. Collaboration Subsystem</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  Enables multi-stakeholder participation across distinct departments (PMO, Finance, Engineering, Operations,
                  Analytics) with equal voting parity and divergence tracking.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
                <div className="flex items-center gap-2 text-purple-700 font-bold">
                  <Scale className="h-4 w-4" />
                  <span>5. Decision Procedures & Rules</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  The formal organizational rules: criteria normalization (∑w = 100%), 1–10 preference scale directionality,
                  and consensus variance thresholds (σ &gt; 2.0).
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
                <div className="flex items-center gap-2 text-rose-700 font-bold">
                  <ShieldCheck className="h-4 w-4" />
                  <span>6. Decision-Makers & Facilitator</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  The human actors who supply expertise, interpret trade-offs, and carry organizational accountability for the
                  final project execution.
                </p>
              </div>
            </div>
          </Card>

          {/* Practical Use Cases */}
          <Card>
            <CardHeader
              title="C. Five Real-World Organizational Use Cases for GDSS"
              subtitle="Where group decision support delivers measurable business value"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {[
                { title: 'IT Investment Portfolio Selection', desc: 'Prioritizing ERP, Cloud, and AI initiatives within a fixed capital budget envelope.' },
                { title: 'Hospital Technology Procurement', desc: 'Evaluating medical imaging hardware balancing clinical efficacy, FDA risk, and budget.' },
                { title: 'University Campus Infrastructure', desc: 'Allocating endowment funds across research laboratories, housing, and digital platforms.' },
                { title: 'Software Product Roadmap Prioritization', desc: 'Engineering vs Product vs Sales balancing tech debt, new features, and compliance.' },
                { title: 'Corporate M&A / Business Expansion', desc: 'Selecting strategic regional expansion targets or corporate acquisition candidates.' },
              ].map((uc, i) => (
                <div key={i} className="p-3 rounded-lg border border-slate-200 bg-slate-50/50">
                  <div className="font-bold text-slate-900 mb-1">{uc.title}</div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{uc.desc}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* ── TAB 2: Simon's 4-Phase Model ────────────────────── */}
      {activeTab === 'simon' && (
        <Card>
          <CardHeader
            title="Herbert Simon's Classical Decision-Making Process"
            subtitle="Mapping the 4 phases (Intelligence, Design, Choice, Implementation) directly to DECISIONHUB"
          />
          <div className="space-y-6 text-xs text-slate-700 leading-relaxed">
            <p>
              Nobel laureate Herbert A. Simon formulated that organizational decision-making is not a single instantaneous
              event, but a sequential, iterative four-stage cognitive process. DECISIONHUB models every phase:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Phase 1 */}
              <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-indigo-950">Phase 1: Intelligence</span>
                  <span className="text-[10px] font-mono font-bold bg-indigo-200 text-indigo-900 px-2 py-0.5 rounded">
                    Problem Sensing
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 leading-relaxed">
                  <strong>Theory:</strong> Identifying the organizational problem, environmental constraints, capital
                  scarcity, and strategic opportunity.
                </p>
                <div className="pt-2 border-t border-indigo-200/80 text-[11px] text-indigo-900 font-semibold">
                  Applied in DECISIONHUB: &quot;Decision Sessions&quot; creation wizard, setting budget constraints, framing the
                  problem statement, and assigning deadlines.
                </div>
              </div>

              {/* Phase 2 */}
              <div className="p-4 rounded-xl border border-cyan-200 bg-cyan-50/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-cyan-950">Phase 2: Design</span>
                  <span className="text-[10px] font-mono font-bold bg-cyan-200 text-cyan-900 px-2 py-0.5 rounded">
                    Alternatives & Criteria
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 leading-relaxed">
                  <strong>Theory:</strong> Inventing, developing, and analyzing possible courses of action (alternatives) and
                  establishing evaluation criteria.
                </p>
                <div className="pt-2 border-t border-cyan-200/80 text-[11px] text-cyan-900 font-semibold">
                  Applied in DECISIONHUB: Defining Project Alternatives (budget, ROI, risk), establishing Criteria & Weights
                  (25% Strategic, 20% ROI), and gathering ratings in the Evaluation Grid.
                </div>
              </div>

              {/* Phase 3 */}
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-emerald-950">Phase 3: Choice</span>
                  <span className="text-[10px] font-mono font-bold bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded">
                    Evaluation & Selection
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 leading-relaxed">
                  <strong>Theory:</strong> Selecting a specific alternative from among those evaluated using a model, and
                  performing sensitivity tests.
                </p>
                <div className="pt-2 border-t border-emerald-200/80 text-[11px] text-emerald-900 font-semibold">
                  Applied in DECISIONHUB: Weighted Sum Model (WSM) score aggregation, ranking generation, and real-time
                  sensitivity analysis testing weight fluctuations.
                </div>
              </div>

              {/* Phase 4 */}
              <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-purple-950">Phase 4: Implementation</span>
                  <span className="text-[10px] font-mono font-bold bg-purple-200 text-purple-900 px-2 py-0.5 rounded">
                    Action & Documentation
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 leading-relaxed">
                  <strong>Theory:</strong> Putting the selected decision into effect, securing institutional consensus, and
                  maintaining historical auditability.
                </p>
                <div className="pt-2 border-t border-purple-200/80 text-[11px] text-purple-900 font-semibold">
                  Applied in DECISIONHUB: Formal Selection Dossier Report export (PDF/CSV), executive justification summaries,
                  and chronological audit trail tracking.
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* ── TAB 3: WSM Algorithm & Worked Numerical Proof ───── */}
      {activeTab === 'wsm' && (
        <Card>
          <CardHeader
            title="Weighted Sum Model (WSM) Mathematical Proof"
            subtitle="Step-by-step formula derivation with a worked numerical example from the demo data"
          />
          <div className="space-y-5 text-xs text-slate-700 leading-relaxed">
            <div>
              <h3 className="font-bold text-slate-900 text-sm mb-1">1. The WSM Formula</h3>
              <p>
                Given $m$ project alternatives $P_1, P_2, \dots, P_m$ evaluated against $n$ criteria $C_1, C_2, \dots, C_n$
                by $K$ stakeholders:
              </p>
              <div className="p-4 bg-slate-900 text-emerald-400 font-mono text-xs rounded-xl my-2 space-y-2">
                <div>
                  <strong>Step 1: Group Criterion Score (Arithmetic Mean)</strong>
                  <br />
                  GroupScore(P_i, C_j) = (1 / K_valid) · ∑_(k=1)^(K_valid) Score_k(P_i, C_j)
                </div>
                <div>
                  <strong>Step 2: Criteria Weight Normalization</strong>
                  <br />
                  w_norm(C_j) = Weight(C_j) / ∑_(l=1)^n Weight(C_l)
                </div>
                <div>
                  <strong>Step 3: Final Composite WSM Project Score</strong>
                  <br />
                  FinalScore(P_i) = ∑_(j=1)^n [ w_norm(C_j) × GroupScore(P_i, C_j) ]
                </div>
              </div>
            </div>

            {/* Worked Example */}
            <div className="p-5 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-3">
              <h3 className="font-bold text-indigo-950 text-sm">
                2. Worked Numerical Example: Calculating PRJ-004 (Project Delta)
              </h3>
              <p className="text-slate-700 text-xs">
                Let us trace the exact arithmetic for <strong>Project Delta (Customer Analytics &amp; BI)</strong> across all
                6 criteria using the ratings submitted by our 5 stakeholders:
              </p>

              <table className="w-full text-left text-[11px] border border-indigo-200 bg-white rounded overflow-hidden">
                <thead className="bg-indigo-100 text-indigo-900 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="p-2">Criterion</th>
                    <th className="p-2 text-center">Weight ($w_j$)</th>
                    <th className="p-2 text-center">5 Stakeholder Ratings</th>
                    <th className="p-2 text-center">Mean Group Score</th>
                    <th className="p-2 text-right">Weighted Product</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-indigo-100 font-mono">
                  <tr>
                    <td className="p-2 font-sans font-semibold">Strategic Alignment</td>
                    <td className="p-2 text-center">0.25 (25%)</td>
                    <td className="p-2 text-center">[9, 8, 9, 8, 9]</td>
                    <td className="p-2 text-center">8.60</td>
                    <td className="p-2 text-right text-indigo-700 font-bold">0.25 × 8.60 = 2.150</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-sans font-semibold">Expected ROI</td>
                    <td className="p-2 text-center">0.20 (20%)</td>
                    <td className="p-2 text-center">[9, 10, 8, 9, 10]</td>
                    <td className="p-2 text-center">9.20</td>
                    <td className="p-2 text-right text-indigo-700 font-bold">0.20 × 9.20 = 1.840</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-sans font-semibold">Implementation Feasibility</td>
                    <td className="p-2 text-center">0.20 (20%)</td>
                    <td className="p-2 text-center">[7, 7, 7, 7, 7]</td>
                    <td className="p-2 text-center">7.00</td>
                    <td className="p-2 text-right text-indigo-700 font-bold">0.20 × 7.00 = 1.400</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-sans font-semibold">Business Impact</td>
                    <td className="p-2 text-center">0.15 (15%)</td>
                    <td className="p-2 text-center">[9, 9, 9, 9, 10]</td>
                    <td className="p-2 text-center">9.20</td>
                    <td className="p-2 text-right text-indigo-700 font-bold">0.15 × 9.20 = 1.380</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-sans font-semibold">Cost Efficiency</td>
                    <td className="p-2 text-center">0.10 (10%)</td>
                    <td className="p-2 text-center">[7, 8, 7, 7, 8]</td>
                    <td className="p-2 text-center">7.40</td>
                    <td className="p-2 text-right text-indigo-700 font-bold">0.10 × 7.40 = 0.740</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-sans font-semibold">Risk Management</td>
                    <td className="p-2 text-center">0.10 (10%)</td>
                    <td className="p-2 text-center">[7, 7, 6, 6, 7]</td>
                    <td className="p-2 text-center">6.60</td>
                    <td className="p-2 text-right text-indigo-700 font-bold">0.10 × 6.60 = 0.660</td>
                  </tr>
                  <tr className="bg-indigo-100/70 font-bold font-sans">
                    <td colSpan={4} className="p-2 text-indigo-950">
                      Total Composite Final WSM Score for Project Delta:
                    </td>
                    <td className="p-2 text-right font-mono text-indigo-950 text-sm">
                      8.17 / 10.00
                    </td>
                  </tr>
                </tbody>
              </table>

              <p className="text-[11px] text-slate-600">
                Notice that Project Delta ranks #1 because of its outstanding strength on high-weight criteria: Expected ROI
                (9.20 × 0.20) and Strategic Alignment (8.60 × 0.25). This proves the deterministic integrity of our algorithm.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* ── TAB 4: GDSS vs DSS vs MIS Comparison ────────────── */}
      {activeTab === 'comparison' && (
        <Card>
          <CardHeader
            title="Comparison: MIS vs. DSS vs. GDSS"
            subtitle="Standard academic classification matrix across organizational decision levels"
          />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200">
              <thead className="bg-slate-100 text-slate-800 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-3">Attribute</th>
                  <th className="p-3 text-slate-700">Management Information System (MIS)</th>
                  <th className="p-3 text-blue-700">Decision Support System (DSS)</th>
                  <th className="p-3 text-indigo-700 font-bold">Group DSS (GDSS)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-[11px] leading-relaxed">
                <tr>
                  <td className="p-3 font-bold text-slate-900 bg-slate-50">Primary Target Users</td>
                  <td className="p-3 text-slate-600">Middle and operational managers</td>
                  <td className="p-3 text-slate-600">Individual business analysts / executives</td>
                  <td className="p-3 text-indigo-950 font-semibold bg-indigo-50/30">
                    Cross-functional committees, board members, project teams
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 bg-slate-50">Decision Structure</td>
                  <td className="p-3 text-slate-600">Structured routine reporting (monthly sales, inventory)</td>
                  <td className="p-3 text-slate-600">Semi-structured individual ad-hoc analysis (what-if)</td>
                  <td className="p-3 text-indigo-950 font-semibold bg-indigo-50/30">
                    Semi-structured to unstructured group dilemmas (capital portfolio allocation)
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 bg-slate-50">Collaboration Feature</td>
                  <td className="p-3 text-slate-600">None (individual consumption of reports)</td>
                  <td className="p-3 text-slate-600">Minimal / single-user workstation model</td>
                  <td className="p-3 text-indigo-950 font-semibold bg-indigo-50/30">
                    Core feature: voting, consensus detection, divergence analysis, parity
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 bg-slate-50">Key Analytical Model</td>
                  <td className="p-3 text-slate-600">Standard aggregation, summaries, drill-down SQL</td>
                  <td className="p-3 text-slate-600">Optimization, goal-seeking, linear programming</td>
                  <td className="p-3 text-indigo-950 font-semibold bg-indigo-50/30">
                    Multi-Criteria Decision Analysis (WSM, AHP, TOPSIS, Borda Count)
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 bg-slate-50">Primary Outcome</td>
                  <td className="p-3 text-slate-600">Status reporting and variance alerts</td>
                  <td className="p-3 text-slate-600">Individual forecast or recommendation</td>
                  <td className="p-3 text-indigo-950 font-semibold bg-indigo-50/30">
                    Collective consensus, defensible audit trail, executive prioritization dossier
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* ── TAB 5: Governance & Viva Prep ───────────────────── */}
      {activeTab === 'governance' && (
        <div className="space-y-6">
          {/* Benefits & Limitations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <div className="flex items-center gap-2 font-bold text-emerald-800 text-sm mb-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>Documented Benefits of GDSS</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Mitigates &quot;Loudest Voice&quot; Bias:</strong> Ensures equal voting weight among Finance, Engineering,
                  and PMO leads.
                </li>
                <li>
                  <strong>Transparent Prioritization:</strong> Criteria weights are public, avoiding hidden agendas.
                </li>
                <li>
                  <strong>Objective Multi-Factor Comparison:</strong> Projects compete on unified multi-criteria dimensions.
                </li>
                <li>
                  <strong>Institutional Memory:</strong> Decisions are permanently logged in history for post-implementation audit.
                </li>
              </ul>
            </Card>

            <Card>
              <div className="flex items-center gap-2 font-bold text-amber-800 text-sm mb-3">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                <span>Limitations & Behavioral Vulnerabilities</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed list-disc list-inside">
                <li>
                  <strong>Subjective Scoring:</strong> Stakeholder ratings depend on individual perception and optimism bias.
                </li>
                <li>
                  <strong>Criterion Weight Vulnerability:</strong> Manipulating weights can deliberately advantage favorite projects.
                </li>
                <li>
                  <strong>Groupthink Hazard:</strong> If stakeholders collude or mimic senior authority before scoring.
                </li>
                <li>
                  <strong>Linearity Assumption:</strong> WSM assumes criteria are independent and additive without synergy effects.
                </li>
              </ul>
            </Card>
          </div>

          {/* Top Viva Questions */}
          <Card>
            <CardHeader
              title="Anticipated MIS Viva Questions & Model Answers"
              subtitle="Quick reference for oral examination and faculty demonstrations"
            />
            <div className="space-y-4 text-xs text-slate-700">
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-1">
                  Q1: Why use Weighted Sum Model instead of just selecting the project with highest ROI?
                </h4>
                <p className="leading-relaxed text-slate-600">
                  <em>Answer:</em> ROI only measures short-term financial return. A high-ROI project may carry unacceptable
                  cybersecurity risk, zero strategic synergy, or extreme technical infeasibility. GDSS enforces a balanced
                  multi-criteria lens across 6 dimensions.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-1">
                  Q2: How does your system treat missing evaluations from absent stakeholders?
                </h4>
                <p className="leading-relaxed text-slate-600">
                  <em>Answer:</em> Missing evaluations are strictly excluded from the divisor during arithmetic mean aggregation.
                  They are NEVER treated as zero, which would artificially penalize a candidate project. Furthermore, the report
                  is flagged as &quot;Preliminary&quot; until 100% participation is achieved.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-1">
                  Q3: What purpose does Sensitivity Analysis serve in executive decision-making?
                </h4>
                <p className="leading-relaxed text-slate-600">
                  <em>Answer:</em> Sensitivity analysis determines whether the winning project is robust or fragile. By varying a
                  criterion weight from 0% to 100%, executives discover if minor priority shifts flip the winning project, thereby
                  preventing hasty capital allocations based on arbitrary weighting.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
