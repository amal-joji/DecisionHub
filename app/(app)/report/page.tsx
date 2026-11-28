'use client';

// ============================================================
// DECISIONHUB - Decision Report Generation
// Formal executive decision dossier with PDF Print and CSV Export
// ============================================================

import React from 'react';
import {
  Printer,
  Download,
  FileSpreadsheet,
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Building,
  Calendar,
  Users,
  Trophy,
  Scale,
} from 'lucide-react';
import { useGDSS } from '@/lib/store';
import { exportRankingsToCSV, exportEvaluationsToCSV, printReport } from '@/lib/export';
import { useToast } from '@/components/ui/Toast';

export default function ReportPage() {
  const { state, activeSession, rankings, currentDecisionResult } = useGDSS();
  const { toast } = useToast();

  const handleExportRankingsCSV = () => {
    exportRankingsToCSV(activeSession, rankings, state.criteria);
    toast('Project rankings CSV downloaded', 'success');
  };

  const handleExportEvaluationsCSV = () => {
    exportEvaluationsToCSV(
      activeSession,
      state.evaluations,
      state.projects,
      state.criteria,
      state.stakeholders
    );
    toast('Detailed stakeholder evaluations CSV downloaded', 'success');
  };

  const topProject = rankings[0];
  const topProjectMeta = state.projects.find((p) => p.id === topProject?.projectId);

  const isComplete = currentDecisionResult.isComplete;

  return (
    <div className="space-y-6">
      {/* ── Action Toolbar (Hidden during print) ─────────────── */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">
            Decision Report Dossier
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Formal project selection report for executive leadership and board governance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportRankingsCSV}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs transition"
          >
            <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
            <span>Export CSV (Rankings)</span>
          </button>

          <button
            onClick={handleExportEvaluationsCSV}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs transition"
          >
            <Download className="h-4 w-4 text-indigo-600" />
            <span>Export CSV (Evaluations)</span>
          </button>

          <button
            onClick={printReport}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* ── Status Banner ───────────────────────────────────── */}
      {!isComplete && (
        <div className="no-print p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-3 text-xs">
          <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0" />
          <div>
            <strong>Preliminary Report Notice:</strong> Not all configured stakeholders have submitted evaluations.
            Rankings and recommendations displayed below represent provisional group scores based on available inputs.
          </div>
        </div>
      )}

      {/* ── FORMAL REPORT DOCUMENT (Printable) ────────────────── */}
      <div className="report-container bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 shadow-sm text-slate-900 max-w-5xl mx-auto space-y-8 font-serif">
        {/* Document Header */}
        <div className="border-b-2 border-slate-900 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="text-xs font-sans font-bold uppercase tracking-widest text-indigo-700">
                DECISIONHUB · Group Decision Support System
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-sans tracking-tight mt-1">
                Project Selection & Prioritization Dossier
              </h1>
              <p className="text-xs font-sans text-slate-500 mt-1">
                Formal Multi-Criteria Decision Analysis (MCDA) Academic & Executive Report
              </p>
            </div>

            <div className="text-right font-sans text-xs">
              <span
                className={`inline-block px-3 py-1 rounded-full font-bold uppercase tracking-wider text-[10px] ${
                  isComplete
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}
              >
                {isComplete ? 'Official Final Decision' : 'Preliminary Evaluation Draft'}
              </span>
              <div className="text-slate-500 mt-1 text-[11px]">
                Generated on: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>
          </div>
        </div>

        {/* 1. Executive Summary & Recommendation */}
        <section className="space-y-3 font-sans">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1">
            1. Executive Summary & Recommendation
          </h2>
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              <h3 className="text-base font-bold text-slate-900">
                Selected Priority Alternative: {topProject?.projectName} ({topProject?.projectCode})
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Based on empirical Multi-Criteria Decision Analysis utilizing the{' '}
              <strong>Weighted Sum Model (WSM)</strong> across {state.criteria.length} decision dimensions and{' '}
              {state.stakeholders.length} cross-functional stakeholders, the platform recommends approval and capital
              funding for <strong>{topProject?.projectName}</strong>. The project achieved a final weighted score of{' '}
              <span className="font-mono font-bold text-indigo-700 text-sm">
                {topProject?.finalScore.toFixed(2)} / 10.00
              </span>
              , establishing a +{topProject ? (topProject.finalScore - (rankings[1]?.finalScore || 0)).toFixed(2) : 0} point
              margin above the runner-up initiative.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Approved Budget</span>
                <span className="font-bold text-slate-900 font-mono">
                  ${topProjectMeta ? (topProjectMeta.budget / 1000).toLocaleString() + 'k' : 'N/A'}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Projected ROI</span>
                <span className="font-bold text-emerald-600 font-mono">
                  {topProjectMeta ? `${topProjectMeta.roi}%` : 'N/A'}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Implementation</span>
                <span className="font-bold text-slate-900 font-mono">
                  {topProjectMeta ? `${topProjectMeta.durationMonths} Months` : 'N/A'}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Decision Confidence</span>
                <span className="font-bold text-indigo-600 font-mono">
                  {currentDecisionResult.confidence.label} ({currentDecisionResult.confidence.overallScore}%)
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Decision Problem & Objectives */}
        <section className="space-y-3 font-sans">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1">
            2. Decision Problem Statement & Scope
          </h2>
          <div className="text-xs text-slate-700 space-y-2 leading-relaxed">
            <p>
              <strong>Session Name:</strong> {activeSession?.name}
            </p>
            <p>
              <strong>Organization / Sponsoring Unit:</strong> {activeSession?.organization}
            </p>
            <p>
              <strong>Session Facilitator / Owner:</strong> {activeSession?.owner}
            </p>
            <p>
              <strong>Problem Formulation:</strong> {activeSession?.description}
            </p>
          </div>
        </section>

        {/* 3. Participating Decision-Makers */}
        <section className="space-y-3 font-sans">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1">
            3. Participating Decision-Makers (Stakeholders)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {state.stakeholders.map((s) => (
              <div key={s.id} className="p-3 rounded-lg border border-slate-100 bg-slate-50/70">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{s.name}</span>
                  <span className="text-[10px] font-semibold uppercase bg-slate-200/70 px-1.5 py-0.5 rounded text-slate-700">
                    {s.role}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">{s.department}</div>
                <p className="text-[11px] text-slate-600 mt-1 italic leading-tight">
                  &quot;{s.perspective}&quot;
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Decision Criteria & Weights */}
        <section className="space-y-3 font-sans">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1">
            4. Multi-Criteria Framework & Assigned Weights
          </h2>
          <table className="w-full text-left text-xs border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-700 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-2.5 px-3">Criterion Name</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Description</th>
                <th className="py-2.5 px-3 text-right">Normalized Weight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {state.criteria.map((c) => (
                <tr key={c.id}>
                  <td className="py-2.5 px-3 font-bold text-slate-900">{c.name}</td>
                  <td className="py-2.5 px-3 text-[11px] text-slate-600 capitalize">
                    {c.isBenefit ? 'Benefit' : 'Cost (Preference scale)'}
                  </td>
                  <td className="py-2.5 px-3 text-slate-600 text-[11px]">{c.description}</td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold text-indigo-700">
                    {c.weight}%
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-bold">
                <td colSpan={3} className="py-2.5 px-3 text-slate-800">
                  Total Criteria Weight Sum
                </td>
                <td className="py-2.5 px-3 text-right font-mono text-indigo-700">
                  {state.criteria.reduce((sum, c) => sum + c.weight, 0)}%
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* 5. MCDA Methodology & Mathematical Formula */}
        <section className="space-y-3 font-sans">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1">
            5. Decision Methodology: Weighted Sum Model (WSM)
          </h2>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs leading-relaxed text-slate-700">
            <p>
              The system computes project suitability using the classical <strong>Weighted Sum Model (WSM)</strong>,
              an axiomatic Multi-Criteria Decision Analysis (MCDA) technique.
            </p>
            <div className="p-3 bg-white rounded border border-slate-200 font-mono text-[11px] text-slate-900 space-y-1">
              <div>
                <strong>Group Score:</strong> GroupScore(P, c) = (1 / |K_valid|) · ∑_(k ∈ K_valid) Score_k(P, c)
              </div>
              <div>
                <strong>Final Project Score:</strong> FinalScore(P) = ∑_(c ∈ Criteria) [ w_norm(c) · GroupScore(P, c) ]
              </div>
              <div className="text-slate-500 text-[10px]">
                where w_norm(c) = Weight(c) / ∑ Weight. Missing stakeholder evaluations are strictly excluded from the
                denominator and never treated as zero.
              </div>
            </div>
          </div>
        </section>

        {/* 6. Complete Project Rankings Table */}
        <section className="space-y-3 font-sans">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1">
            6. Project Alternatives Final Rankings
          </h2>
          <table className="w-full text-left text-xs border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-700 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-2.5 px-3 text-center">Rank</th>
                <th className="py-2.5 px-3">Project Code & Name</th>
                <th className="py-2.5 px-3 text-right">Budget</th>
                <th className="py-2.5 px-3 text-right">Exp. ROI</th>
                <th className="py-2.5 px-3 text-right">Final Score (1–10)</th>
                <th className="py-2.5 px-3 text-right">Gap to #1</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono">
              {rankings.map((r) => {
                const p = state.projects.find((proj) => proj.id === r.projectId);
                return (
                  <tr key={r.projectId} className={r.rank === 1 ? 'bg-indigo-50/50 font-bold' : ''}>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`inline-block w-5 h-5 rounded-full text-center leading-5 text-[11px] ${
                          r.rank === 1
                            ? 'bg-amber-400 text-slate-950 font-black'
                            : r.rank === 2
                            ? 'bg-slate-300 text-slate-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {r.rank}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-sans">
                      <span className="font-mono text-indigo-700 mr-2">{r.projectCode}</span>
                      <span className="text-slate-900">{r.projectName}</span>
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-800">
                      ${p ? (p.budget / 1000).toLocaleString() + 'k' : '—'}
                    </td>
                    <td className="py-2.5 px-3 text-right text-emerald-700 font-semibold">
                      {p?.roi}%
                    </td>
                    <td className="py-2.5 px-3 text-right text-sm font-black text-indigo-700">
                      {r.finalScore.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-500">
                      {r.gapFromTop === 0 ? '—' : `-${r.gapFromTop.toFixed(2)}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* 7. Criterion-Level Group Score Matrix */}
        <section className="space-y-3 font-sans">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1">
            7. Group Performance Matrix by Criterion
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200">
              <thead className="bg-slate-100 text-slate-700 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-2 px-3">Project</th>
                  {state.criteria.map((c) => (
                    <th key={c.id} className="py-2 px-2 text-center">
                      {c.name.split(' ')[0]} ({c.weight}%)
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono text-[11px]">
                {rankings.map((r) => (
                  <tr key={r.projectId}>
                    <td className="py-2 px-3 font-sans font-semibold text-slate-900">{r.projectCode}</td>
                    {state.criteria.map((c) => {
                      const sc = r.criterionScores[c.id];
                      return (
                        <td key={c.id} className="py-2 px-2 text-center text-slate-800">
                          {sc !== undefined ? sc.toFixed(1) : '—'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 8. Areas of Consensus vs Divergence */}
        <section className="space-y-3 font-sans">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1">
            8. Stakeholder Consensus & Contentious Areas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50">
              <div className="flex items-center gap-2 font-bold text-emerald-800 mb-2">
                <CheckCircle2 className="h-4 w-4" />
                <span>Strong Stakeholder Agreement (Low σ)</span>
              </div>
              <ul className="space-y-1 text-slate-700 list-disc list-inside text-[11px]">
                {currentDecisionResult.areasOfAgreement.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/50">
              <div className="flex items-center gap-2 font-bold text-amber-800 mb-2">
                <AlertTriangle className="h-4 w-4" />
                <span>Areas of Strategic Divergence (High σ)</span>
              </div>
              <ul className="space-y-1 text-slate-700 list-disc list-inside text-[11px]">
                {currentDecisionResult.areasOfDisagreement.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 9. Assumptions and Limitations */}
        <section className="space-y-2 font-sans text-xs text-slate-600 leading-relaxed">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1">
            9. Assumptions & Methodological Limitations
          </h2>
          <ul className="list-disc list-inside space-y-1 text-[11px]">
            <li>Stakeholder ratings reflect individual expert judgment and qualitative estimation.</li>
            <li>WSM assumes additive linearity and criterion independence (no inter-criteria coupling).</li>
            <li>Cost and Risk criteria use normalized preference ratings where 10 = optimal.</li>
            <li>This evaluation serves as a group decision aid, not an autonomous authorization.</li>
          </ul>
        </section>

        {/* Signatures & Certification block */}
        <div className="pt-8 border-t border-slate-300 font-sans text-xs">
          <div className="grid grid-cols-3 gap-8 pt-4">
            <div>
              <div className="border-b border-slate-400 h-8" />
              <div className="font-bold text-slate-900 mt-1">Arjun Sharma</div>
              <div className="text-[11px] text-slate-500">Session Owner / PMO Lead</div>
            </div>
            <div>
              <div className="border-b border-slate-400 h-8" />
              <div className="font-bold text-slate-900 mt-1">Priya Mehta</div>
              <div className="text-[11px] text-slate-500">Corporate Finance Manager</div>
            </div>
            <div>
              <div className="border-b border-slate-400 h-8" />
              <div className="font-bold text-slate-900 mt-1">Rahul Verma</div>
              <div className="text-[11px] text-slate-500">Technical Lead & Architecture</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
