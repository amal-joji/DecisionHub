'use client';

// ============================================================
// DECISIONHUB - Analytics & MCDA Visualizations
// Interactive charts, radar comparisons, heatmap & sensitivity analysis
// ============================================================

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  BarChart3,
  Sliders,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Trophy,
  RotateCcw,
  Sparkles,
  HelpCircle,
  FileText,
  Activity,
  Layers,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Legend,
  LineChart,
  Line,
  CartesianGrid,
  PieChart,
  Pie,
} from 'recharts';
import { useGDSS } from '@/lib/store';
import { Card, CardHeader } from '@/components/ui/Cards';
import {
  runSensitivityAnalysis,
  generateSensitivityCurveData,
} from '@/lib/algorithms/sensitivity';

const RADAR_COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];
const PALETTE = ['#4f46e5', '#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#8b5cf6'];

export default function AnalyticsPage() {
  const { state, rankings, currentDecisionResult } = useGDSS();

  // Selected criterion for sensitivity analysis
  const [selectedSensitivityCritId, setSelectedSensitivityCritId] = useState<string>(
    state.criteria[0]?.id || ''
  );

  const activeCritObj =
    state.criteria.find((c) => c.id === selectedSensitivityCritId) || state.criteria[0];

  // Dynamic sensitivity weight slider (initialized to original weight)
  const [customWeight, setCustomWeight] = useState<number>(activeCritObj?.weight || 25);

  // Sync customWeight when criterion changes
  const handleSelectCrit = (id: string) => {
    setSelectedSensitivityCritId(id);
    const cr = state.criteria.find((c) => c.id === id);
    if (cr) setCustomWeight(cr.weight);
  };

  // Run dynamic sensitivity calculation
  const sensitivityResult = useMemo(() => {
    if (!selectedSensitivityCritId || state.projects.length === 0) return null;
    return runSensitivityAnalysis(
      selectedSensitivityCritId,
      customWeight,
      state.projects,
      state.criteria,
      state.evaluations,
      state.stakeholders
    );
  }, [selectedSensitivityCritId, customWeight, state.projects, state.criteria, state.evaluations, state.stakeholders]);

  // Sensitivity curve data for line chart
  const sensitivityCurveData = useMemo(() => {
    if (!selectedSensitivityCritId || state.projects.length === 0) return [];
    return generateSensitivityCurveData(
      selectedSensitivityCritId,
      state.projects,
      state.criteria,
      state.evaluations,
      state.stakeholders
    );
  }, [selectedSensitivityCritId, state.projects, state.criteria, state.evaluations, state.stakeholders]);

  // Selected criterion for stakeholder comparison grouped bar chart
  const [selectedCompareCritId, setSelectedCompareCritId] = useState<string>(
    state.criteria[0]?.id || ''
  );

  // Format data for Radar chart (top 3 projects)
  const radarData = useMemo(() => {
    const topProjects = rankings.slice(0, 3);
    return state.criteria.map((c) => {
      const entry: { criterion: string; [key: string]: any } = {
        criterion: c.name,
      };
      topProjects.forEach((p) => {
        const score = p.criterionScores[c.id] || 0;
        entry[p.projectCode] = Number(score.toFixed(1));
      });
      return entry;
    });
  }, [state.criteria, rankings]);

  // Format data for Average Criterion Performance across all projects
  const avgCriterionData = useMemo(() => {
    return state.criteria.map((c) => {
      const scores = state.evaluations
        .filter((e) => e.criterionId === c.id && e.sessionId === state.activeSessionId)
        .map((e) => e.score);
      const avg = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
      return {
        name: c.name,
        average: Number(avg.toFixed(2)),
        weight: c.weight,
      };
    });
  }, [state.criteria, state.evaluations, state.activeSessionId]);

  // Format data for Stakeholder Comparison Chart on selected criterion
  const stakeholderCompareData = useMemo(() => {
    return state.projects.map((p) => {
      const entry: { project: string; [stakeholderName: string]: any } = {
        project: p.projectId,
      };
      state.stakeholders.forEach((s) => {
        const ev = state.evaluations.find(
          (e) =>
            e.sessionId === state.activeSessionId &&
            e.projectId === p.id &&
            e.criterionId === selectedCompareCritId &&
            e.stakeholderId === s.id
        );
        entry[s.role] = ev ? ev.score : 0;
      });
      return entry;
    });
  }, [state.projects, state.stakeholders, state.evaluations, state.activeSessionId, selectedCompareCritId]);

  // Stakeholder Participation breakdown
  const participationData = useMemo(() => {
    return state.stakeholders.map((s) => {
      const submitted = state.evaluations.filter(
        (e) => e.stakeholderId === s.id && e.sessionId === state.activeSessionId
      ).length;
      return {
        name: s.role,
        value: submitted,
      };
    });
  }, [state.stakeholders, state.evaluations, state.activeSessionId]);

  const topProject = rankings[0];

  return (
    <div className="space-y-6">
      {/* ── Page Header ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Decision Analytics & MCDA Intelligence
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Empirical Weighted Sum Model (WSM) diagnostics, radar multi-criteria trade-offs, and sensitivity models
          </p>
        </div>
        <Link
          href="/report"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition"
        >
          <FileText className="h-4 w-4" />
          <span>Export Final Report</span>
        </Link>
      </div>

      {/* ── Group Decision Intelligence Summary ──────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Winner Justification Card */}
        <div className="lg:col-span-2 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white rounded-xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/20 border border-cyan-400/30 text-cyan-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Deterministic GDSS Selection</span>
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400">
                Score: {topProject?.finalScore.toFixed(2)} / 10
              </span>
            </div>

            <h2 className="text-xl font-bold mt-3 leading-snug">
              Why was &quot;{topProject?.projectName}&quot; Ranked #1?
            </h2>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              {currentDecisionResult.topRecommendationReason}
            </p>

            {/* Top criteria scores */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-indigo-800/60 text-xs">
              {topProject?.detailedCriteria.slice(0, 3).map((dc) => (
                <div key={dc.criterionId} className="bg-slate-900/60 p-2.5 rounded-lg border border-indigo-800/40">
                  <span className="text-[10px] text-slate-400 block truncate">{dc.criterionName}</span>
                  <span className="text-sm font-bold text-white font-mono">
                    {dc.groupMean.toFixed(1)}/10
                  </span>
                  <span className="text-[10px] text-cyan-400 block mt-0.5">Weight: {dc.weight}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-indigo-800/60 flex items-center justify-between text-xs text-slate-400">
            <span>Methodology: Weighted Sum Model (WSM)</span>
            <span className="text-indigo-300">Deterministic · No Randomness</span>
          </div>
        </div>

        {/* Confidence Heuristic Card */}
        <Card className="flex flex-col justify-between">
          <div>
            <CardHeader
              title="Decision Confidence Index"
              subtitle="Algorithmic confidence heuristic based on 3 empirical factors"
            />
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl font-black text-slate-900 font-mono">
                {currentDecisionResult.confidence.overallScore}%
              </span>
              <span
                className={`text-xs font-bold uppercase px-2 py-0.5 rounded-md ${
                  currentDecisionResult.confidence.label === 'Very High' ||
                  currentDecisionResult.confidence.label === 'High'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}
              >
                {currentDecisionResult.confidence.label} Confidence
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              {currentDecisionResult.confidence.explanation}
            </p>

            <div className="space-y-2 mt-4 pt-4 border-t border-slate-100 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Evaluation Completion:</span>
                <span className="font-mono font-bold text-slate-800">
                  {currentDecisionResult.confidence.completionRate}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Evaluator Score Agreement:</span>
                <span className="font-mono font-bold text-slate-800">
                  {currentDecisionResult.confidence.scoreConsistency}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Rank #1 Separation Gap:</span>
                <span className="font-mono font-bold text-indigo-600">
                  +{currentDecisionResult.confidence.rankSeparation.toFixed(2)} pts
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 text-[11px] text-slate-400">
            Rule-based transparent confidence indicator.
          </div>
        </Card>
      </div>

      {/* ── Visualizations Row 1: Bar Chart & Radar Comparison ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Horizontal Project Ranking Bar Chart */}
        <Card>
          <CardHeader
            title="Final Project Ranking (Weighted Sum Model)"
            subtitle="Overall final scores (1–10 preference scale) across all alternatives"
          />
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={rankings.map((r) => ({
                  name: r.projectCode,
                  fullName: r.projectName,
                  score: r.finalScore,
                  rank: r.rank,
                }))}
                margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
              >
                <XAxis type="number" domain={[0, 10]} tickCount={6} tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={80} />
                <Tooltip
                  formatter={(val: number) => [`${val.toFixed(2)} / 10`, 'Final Score']}
                  labelFormatter={(name, items) => {
                    const item = items?.[0]?.payload;
                    return item?.fullName || name;
                  }}
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                  {rankings.map((r, i) => (
                    <Cell key={i} fill={r.rank === 1 ? '#4f46e5' : PALETTE[i % PALETTE.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
            <span>Higher score denotes superior multidimensional performance</span>
            <span>Rank 1: {topProject?.projectCode}</span>
          </div>
        </Card>

        {/* Multi-Criteria Radar Comparison of Top 3 Projects */}
        <Card>
          <CardHeader
            title="Multi-Criteria Performance Radar"
            subtitle={`Dimension-by-dimension comparison of top 3 initiatives: ${rankings
              .slice(0, 3)
              .map((r) => r.projectCode)
              .join(', ')}`}
          />
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="criterion" tick={{ fontSize: 10, fill: '#475569' }} />
                <PolarRadiusAxis angle={30} domain={[0, 10]} tick={{ fontSize: 9 }} />
                {rankings.slice(0, 3).map((r, i) => (
                  <Radar
                    key={r.projectId}
                    name={r.projectCode}
                    dataKey={r.projectCode}
                    stroke={RADAR_COLORS[i % RADAR_COLORS.length]}
                    fill={RADAR_COLORS[i % RADAR_COLORS.length]}
                    fillOpacity={0.25}
                  />
                ))}
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
            <span>Balanced polygon area indicates versatile performance across criteria</span>
            <span>Scale: 0–10</span>
          </div>
        </Card>
      </div>

      {/* ── Heatmap Table: Project vs. Criteria Group Scores ──── */}
      <Card>
        <CardHeader
          title="Project vs. Criteria Group Score Matrix"
          subtitle="Arithmetic mean ratings (1–10) across all contributing stakeholders. Green = Strong (8+), Blue = Moderate (5-7), Red = Weak (<5)"
        />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Project Alternative</th>
                <th className="py-3 px-4 text-center">Rank</th>
                <th className="py-3 px-4 text-center font-bold">Final Score</th>
                {state.criteria.map((c) => (
                  <th key={c.id} className="py-3 px-3 text-center">
                    <span className="block truncate max-w-[120px]">{c.name}</span>
                    <span className="text-[10px] text-indigo-600 font-mono">({c.weight}%)</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {rankings.map((project) => (
                <tr key={project.projectId} className="hover:bg-slate-50/70 transition">
                  <td className="py-3 px-4 font-sans">
                    <span className="font-mono text-[11px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded mr-2">
                      {project.projectCode}
                    </span>
                    <span className="font-bold text-slate-900">{project.projectName}</span>
                  </td>
                  <td className="py-3 px-4 text-center font-bold">
                    <span
                      className={`inline-block w-6 h-6 rounded-full text-center leading-6 text-xs ${
                        project.rank === 1
                          ? 'bg-amber-400 text-slate-950 font-black shadow-xs'
                          : project.rank === 2
                          ? 'bg-slate-300 text-slate-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {project.rank}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center font-black text-sm text-indigo-600 bg-indigo-50/30">
                    {project.finalScore.toFixed(2)}
                  </td>
                  {state.criteria.map((c) => {
                    const cellScore = project.criterionScores[c.id];
                    const numScore = cellScore !== undefined ? cellScore : null;

                    let bgClass = 'bg-slate-50 text-slate-400';
                    if (numScore !== null) {
                      if (numScore >= 8.0) bgClass = 'bg-emerald-100 text-emerald-900 font-bold';
                      else if (numScore >= 6.5) bgClass = 'bg-blue-100 text-blue-900 font-semibold';
                      else if (numScore >= 5.0) bgClass = 'bg-amber-50 text-amber-900';
                      else bgClass = 'bg-rose-100 text-rose-900 font-bold';
                    }

                    return (
                      <td key={c.id} className="py-3 px-3 text-center">
                        <span className={`inline-block px-2.5 py-1 rounded text-xs ${bgClass}`}>
                          {numScore !== null ? numScore.toFixed(1) : '—'}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ── Interactive Sensitivity Analysis Section ──────────── */}
      <Card>
        <CardHeader
          title="Interactive Sensitivity Analysis"
          subtitle="Test ranking resilience by dynamically modifying individual criteria weights (0% to 100%)"
          action={
            <button
              onClick={() => {
                if (activeCritObj) setCustomWeight(activeCritObj.weight);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Weight</span>
            </button>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls Column */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Select Criterion to Test:
              </label>
              <select
                value={selectedSensitivityCritId}
                onChange={(e) => handleSelectCrit(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-800 bg-white"
              >
                {state.criteria.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} (Original: {c.weight}%)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700">Simulated Weight:</span>
                <span className="font-mono text-base font-bold text-indigo-600">
                  {customWeight}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={customWeight}
                onChange={(e) => setCustomWeight(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>0% (Ignore)</span>
                <span>50%</span>
                <span>100% (Sole Factor)</span>
              </div>
            </div>

            {/* Winner Change Alert */}
            {sensitivityResult && (
              <div
                className={`p-3 rounded-lg border text-xs leading-relaxed ${
                  sensitivityResult.winnerChanged
                    ? 'bg-amber-50 border-amber-200 text-amber-900 font-semibold'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                {sensitivityResult.winnerChanged ? (
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>Winner Switch!</strong> At {customWeight}% weight for &quot;
                      {activeCritObj?.name}&quot;, the top-ranked project changes to{' '}
                      <strong>{sensitivityResult.newWinnerName}</strong>.
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>Rank 1 Remains Stable:</strong> &quot;{topProject?.projectName}
                      &quot; maintains leadership even at {customWeight}% weight.
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Line Chart: Sensitivity Curve */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-slate-800 mb-2">
              Sensitivity Trajectory for &quot;{activeCritObj?.name}&quot; (0% – 100%)
            </h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={sensitivityCurveData}
                  margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey="weight"
                    tick={{ fontSize: 10 }}
                    tickFormatter={(w) => `${w}%`}
                  />
                  <YAxis domain={[0, 10]} tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '11px',
                    }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                  {state.projects.map((p, idx) => (
                    <Line
                      key={p.id}
                      type="monotone"
                      dataKey={p.name}
                      stroke={PALETTE[idx % PALETTE.length]}
                      strokeWidth={p.id === topProject?.projectId ? 3 : 1.5}
                      dot={false}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Updated rankings table from sensitivity adjustment */}
        {sensitivityResult && (
          <div className="mt-6 pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-800 mb-2">
              Simulated Rank Shifts vs. Baseline
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
              {sensitivityResult.rankChanges.map((change) => (
                <div
                  key={change.projectId}
                  className="p-3 rounded-lg border border-slate-200 bg-white"
                >
                  <div className="font-bold text-slate-900 truncate">{change.projectName}</div>
                  <div className="flex items-center justify-between mt-2 text-[11px]">
                    <span className="text-slate-500">Rank:</span>
                    <span className="font-bold font-mono">
                      {change.originalRank} → {change.newRank}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px]">
                    <span className="text-slate-500">Score:</span>
                    <span className="font-mono text-indigo-600 font-bold">
                      {change.newScore.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* ── Visualizations Row 3: Stakeholder Comparison & Criterion Averages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stakeholder Perspective Comparison on a specific criterion */}
        <Card>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Stakeholder Rating Comparison</h3>
              <p className="text-xs text-slate-500">
                Compare ratings assigned by each role for a chosen criterion
              </p>
            </div>
            <select
              value={selectedCompareCritId}
              onChange={(e) => setSelectedCompareCritId(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 bg-white"
            >
              {state.criteria.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={stakeholderCompareData}
                margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
              >
                <XAxis dataKey="project" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '11px',
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                {state.stakeholders.map((s, idx) => (
                  <Bar
                    key={s.id}
                    dataKey={s.role}
                    fill={PALETTE[idx % PALETTE.length]}
                    radius={[4, 4, 0, 0]}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Average Scores by Criterion Bar Chart */}
        <Card>
          <CardHeader
            title="Portfolio-Wide Criterion Averages"
            subtitle="Overall average ratings across all 5 projects for each decision dimension"
          />
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={avgCriterionData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(val: number) => [`${val} / 10`, 'Portfolio Average']}
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '11px',
                  }}
                />
                <Bar dataKey="average" fill="#4f46e5" radius={[6, 6, 0, 0]}>
                  {avgCriterionData.map((entry, index) => (
                    <Cell key={index} fill={PALETTE[index % PALETTE.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
