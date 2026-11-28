'use client';

// ============================================================
// DECISIONHUB - Group Evaluation Workspace
// Stakeholder scoring grid, consensus analysis, and preference inputs
// ============================================================

import React, { useState, useMemo } from 'react';
import {
  ClipboardCheck,
  Users,
  CheckCircle2,
  AlertTriangle,
  Save,
  RotateCcw,
  ShieldAlert,
  ChevronRight,
  Info,
  Sliders,
  Sparkles,
  BarChart2,
  FileCheck,
} from 'lucide-react';
import { useGDSS } from '@/lib/store';
import { StakeholderEvaluation } from '@/types';
import { Card, CardHeader } from '@/components/ui/Cards';
import { useToast } from '@/components/ui/Toast';

export default function EvaluationPage() {
  const { state, dispatch, activeSession, currentStakeholder } = useGDSS();
  const { toast } = useToast();

  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    state.projects[0]?.id || ''
  );

  // Active project
  const currentProject = state.projects.find((p) => p.id === selectedProjectId) || state.projects[0];

  // Evaluations by current stakeholder for current project
  const existingEvaluations = useMemo(() => {
    return state.evaluations.filter(
      (e) =>
        e.sessionId === state.activeSessionId &&
        e.stakeholderId === state.currentStakeholderId &&
        e.projectId === selectedProjectId
    );
  }, [state.evaluations, state.activeSessionId, state.currentStakeholderId, selectedProjectId]);

  // Local draft scores state: Map criterionId -> { score: number, rationale: string }
  const [draftScores, setDraftScores] = useState<Record<string, { score: number; rationale: string }>>(() => {
    const initial: Record<string, { score: number; rationale: string }> = {};
    state.criteria.forEach((c) => {
      const match = state.evaluations.find(
        (e) =>
          e.sessionId === state.activeSessionId &&
          e.stakeholderId === state.currentStakeholderId &&
          e.projectId === (state.projects[0]?.id || '') &&
          e.criterionId === c.id
      );
      initial[c.id] = {
        score: match ? match.score : 7,
        rationale: match?.rationale || '',
      };
    });
    return initial;
  });

  // When selected project or current stakeholder changes, sync draftScores
  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    const newDraft: Record<string, { score: number; rationale: string }> = {};
    state.criteria.forEach((c) => {
      const match = state.evaluations.find(
        (e) =>
          e.sessionId === state.activeSessionId &&
          e.stakeholderId === state.currentStakeholderId &&
          e.projectId === projectId &&
          e.criterionId === c.id
      );
      newDraft[c.id] = {
        score: match ? match.score : 7,
        rationale: match?.rationale || '',
      };
    });
    setDraftScores(newDraft);
  };

  const handleScoreChange = (criterionId: string, val: number) => {
    setDraftScores((prev) => ({
      ...prev,
      [criterionId]: {
        score: Math.max(1, Math.min(10, val)),
        rationale: prev[criterionId]?.rationale || '',
      },
    }));
  };

  const handleRationaleChange = (criterionId: string, text: string) => {
    setDraftScores((prev) => ({
      ...prev,
      [criterionId]: {
        score: prev[criterionId]?.score || 7,
        rationale: text,
      },
    }));
  };

  const handleSaveEvaluations = () => {
    if (!currentProject || !currentStakeholder) return;

    const evaluationsToSave: StakeholderEvaluation[] = state.criteria.map((c) => {
      const draft = draftScores[c.id] || { score: 7, rationale: '' };
      return {
        id: `eval-${currentStakeholder.id}-${currentProject.id}-${c.id}`,
        sessionId: state.activeSessionId,
        projectId: currentProject.id,
        criterionId: c.id,
        stakeholderId: currentStakeholder.id,
        score: draft.score,
        confidence: draft.score >= 8 ? 5 : 4,
        rationale: draft.rationale || `Evaluated by ${currentStakeholder.role} on ${c.name}.`,
        submittedAt: new Date().toISOString(),
      };
    });

    dispatch({ type: 'BATCH_UPSERT_EVALUATIONS', evaluations: evaluationsToSave });
    toast(`Saved evaluations for "${currentProject.name}" as ${currentStakeholder.role}!`, 'success');
  };

  // Calculate stakeholder completion stats
  const stakeholderEvaluatedProjects = state.projects.filter((p) => {
    const scores = state.evaluations.filter(
      (e) =>
        e.sessionId === state.activeSessionId &&
        e.stakeholderId === state.currentStakeholderId &&
        e.projectId === p.id
    );
    return scores.length === state.criteria.length;
  });

  return (
    <div className="space-y-6">
      {/* ── Demo Mode Header Notice ─────────────────────────── */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-amber-900 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider block">
              Demonstration Mode: Multi-Stakeholder Evaluation Workspace
            </span>
            <p className="text-[11px] text-amber-800 mt-0.5">
              Switch stakeholder personas via the top-bar dropdown to experience how different
              organizational departments submit scores from their unique strategic perspectives.
            </p>
          </div>
        </div>
      </div>

      {/* ── Active Stakeholder Persona Card ─────────────────── */}
      <div className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-base font-bold shadow-xs ${
              currentStakeholder?.avatarColor || 'bg-indigo-600'
            }`}
          >
            {currentStakeholder?.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900 leading-tight">
                {currentStakeholder?.name}
              </h2>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-100">
                {currentStakeholder?.role}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              <strong>Department:</strong> {currentStakeholder?.department} ·{' '}
              <strong>Perspective:</strong> {currentStakeholder?.perspective}
            </p>
          </div>
        </div>

        {/* Evaluator Progress */}
        <div className="flex items-center gap-3 self-end md:self-center border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-5 text-right">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">
              Your Scoring Progress
            </span>
            <span className="text-xs font-bold text-indigo-600 font-mono">
              {stakeholderEvaluatedProjects.length} / {state.projects.length} Projects Scored
            </span>
          </div>
          {stakeholderEvaluatedProjects.length === state.projects.length ? (
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5" />
            </div>
          )}
        </div>
      </div>

      {/* ── Project Selection Tabs ──────────────────────────── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {state.projects.map((p) => {
          const isSelected = p.id === selectedProjectId;
          const isDone = state.evaluations.some(
            (e) =>
              e.sessionId === state.activeSessionId &&
              e.stakeholderId === state.currentStakeholderId &&
              e.projectId === p.id
          );

          return (
            <button
              key={p.id}
              onClick={() => handleSelectProject(p.id)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-xs font-bold transition flex-shrink-0 ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span className="font-mono text-[11px] opacity-90">{p.projectId}</span>
              <span>{p.name.replace(/Project [A-Za-z]+:\s*/, '')}</span>
              {isDone && (
                <CheckCircle2
                  className={`h-3.5 w-3.5 ${isSelected ? 'text-cyan-300' : 'text-emerald-500'}`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ── Active Project Summary Header ───────────────────── */}
      {currentProject && (
        <div className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                {currentProject.projectId}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-1 leading-snug">
                {currentProject.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                {currentProject.businessObjective}
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase">Budget</span>
                <span className="font-bold text-slate-900">
                  ${(currentProject.budget / 1000).toLocaleString()}k
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase">Exp. ROI</span>
                <span className="font-bold text-emerald-600">{currentProject.roi}%</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase">Duration</span>
                <span className="font-bold text-slate-700">{currentProject.durationMonths} mo</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Evaluation Scoring Grid ─────────────────────────── */}
      <div className="bg-white border border-slate-200/90 rounded-xl shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Evaluator Scoring Matrix (1–10 Scale)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              1 = Very Poor / Least Desirable · 5 = Acceptable / Baseline · 10 = Outstanding / Most Desirable
            </p>
          </div>
          <button
            onClick={handleSaveEvaluations}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition transform active:scale-95 flex-shrink-0"
          >
            <Save className="h-4 w-4" />
            <span>Save Evaluations</span>
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {state.criteria.map((criterion) => {
            const currentScore = draftScores[criterion.id]?.score || 7;
            const currentRationale = draftScores[criterion.id]?.rationale || '';

            // Calculate group average for this project and criterion from submitted scores
            const allSubmittedForCell = state.evaluations.filter(
              (e) =>
                e.sessionId === state.activeSessionId &&
                e.projectId === selectedProjectId &&
                e.criterionId === criterion.id
            );
            const groupAverage =
              allSubmittedForCell.length > 0
                ? (
                    allSubmittedForCell.reduce((acc, v) => acc + v.score, 0) /
                    allSubmittedForCell.length
                  ).toFixed(1)
                : '—';

            return (
              <div key={criterion.id} className="p-5 hover:bg-slate-50/50 transition">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  {/* Criterion details */}
                  <div className="lg:w-1/3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">{criterion.name}</span>
                      <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.2 rounded border border-indigo-100">
                        {criterion.weight}%
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {criterion.description}
                    </p>
                    <div className="mt-2 text-[11px] text-slate-400">
                      <strong>Group Mean:</strong> {groupAverage}/10 ({allSubmittedForCell.length} ratings)
                    </div>
                  </div>

                  {/* Score Slider & Value Display */}
                  <div className="lg:w-1/3 flex flex-col justify-center space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-600">Your Assigned Rating:</span>
                      <span
                        className={`font-mono text-base font-black px-2 py-0.5 rounded-lg border ${
                          currentScore >= 8
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : currentScore >= 5
                            ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        {currentScore} / 10
                      </span>
                    </div>

                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={currentScore}
                      onChange={(e) => handleScoreChange(criterion.id, Number(e.target.value))}
                      className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />

                    <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                      <span>1 (Very Poor)</span>
                      <span>5 (Acceptable)</span>
                      <span>10 (Outstanding)</span>
                    </div>
                  </div>

                  {/* Rationale input */}
                  <div className="lg:w-1/3">
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                      Evaluator Qualitative Rationale (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={currentRationale}
                      onChange={(e) => handleRationaleChange(criterion.id, e.target.value)}
                      placeholder="Explain your score reasoning for this alternative..."
                      className="w-full p-2 rounded-lg border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer save bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Ratings will be saved persistently to your local browser storage for session demonstration.
          </span>
          <button
            onClick={handleSaveEvaluations}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition"
          >
            <Save className="h-4 w-4" />
            <span>Confirm & Save Scores</span>
          </button>
        </div>
      </div>

      {/* ── Cross-Stakeholder Transparency Matrix ───────────── */}
      <Card>
        <CardHeader
          title="Consensus & Cross-Stakeholder Ratings Breakdown"
          subtitle={`Ratings submitted across all 5 stakeholders for "${currentProject?.name}"`}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-2.5 px-3">Criterion</th>
                <th className="py-2.5 px-3 text-center">Weight</th>
                {state.stakeholders.map((s) => (
                  <th key={s.id} className="py-2.5 px-3 text-center truncate max-w-[100px]">
                    {s.role}
                  </th>
                ))}
                <th className="py-2.5 px-3 text-center">Group Mean</th>
                <th className="py-2.5 px-3 text-center">Consensus (σ)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {state.criteria.map((c) => {
                const cellRatings = state.stakeholders.map((s) => {
                  const ev = state.evaluations.find(
                    (e) =>
                      e.sessionId === state.activeSessionId &&
                      e.projectId === selectedProjectId &&
                      e.criterionId === c.id &&
                      e.stakeholderId === s.id
                  );
                  return ev ? ev.score : null;
                });

                const validScores = cellRatings.filter((sc): sc is number => sc !== null);
                const mean =
                  validScores.length > 0
                    ? validScores.reduce((a, b) => a + b, 0) / validScores.length
                    : 0;

                // Sample standard deviation
                let stdDev = 0;
                if (validScores.length >= 2) {
                  const variance =
                    validScores.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) /
                    (validScores.length - 1);
                  stdDev = Math.sqrt(variance);
                }

                const isContentious = stdDev > 2.0 && validScores.length >= 2;

                return (
                  <tr key={c.id} className="hover:bg-slate-50/60">
                    <td className="py-2.5 px-3 font-semibold text-slate-900">{c.name}</td>
                    <td className="py-2.5 px-3 text-center font-mono font-bold text-indigo-600">
                      {c.weight}%
                    </td>
                    {cellRatings.map((rating, sIdx) => (
                      <td key={sIdx} className="py-2.5 px-3 text-center">
                        {rating !== null ? (
                          <span
                            className={`font-mono font-bold px-2 py-0.5 rounded text-xs ${
                              rating >= 8
                                ? 'bg-emerald-50 text-emerald-700'
                                : rating >= 5
                                ? 'bg-slate-100 text-slate-700'
                                : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {rating}
                          </span>
                        ) : (
                          <span className="text-slate-300 font-mono">—</span>
                        )}
                      </td>
                    ))}
                    <td className="py-2.5 px-3 text-center font-mono font-bold text-slate-900 bg-slate-50">
                      {validScores.length > 0 ? mean.toFixed(1) : '—'}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {validScores.length >= 2 ? (
                        <span
                          className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold ${
                            isContentious
                              ? 'bg-rose-100 text-rose-700 border border-rose-200'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          σ={stdDev.toFixed(2)} {isContentious ? '⚠️ Divergent' : '✓ Consensus'}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400">Single evaluator</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
