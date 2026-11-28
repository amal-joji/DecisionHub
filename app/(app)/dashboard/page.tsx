'use client';

// ============================================================
// DECISIONHUB - Executive Dashboard
// High-level decision intelligence, KPI cards, and MCDA metrics
// ============================================================

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  FolderKanban,
  Users,
  CheckCircle2,
  Trophy,
  ArrowRight,
  Plus,
  AlertTriangle,
  TrendingUp,
  Sliders,
  FileText,
  Calendar,
  Building,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
  Legend,
} from 'recharts';
import { useGDSS } from '@/lib/store';
import { StatCard } from '@/components/ui/StatCard';
import { Card, CardHeader } from '@/components/ui/Cards';
import { StatusBadge } from '@/components/ui/Badges';

const PIE_COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
const RANK_COLORS = ['#4f46e5', '#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe'];

export default function DashboardPage() {
  const { state, activeSession, rankings, currentDecisionResult } = useGDSS();

  const totalPossible =
    state.projects.length * state.criteria.length * state.stakeholders.length;
  const actualEvaluations = state.evaluations.length;
  const completionPct =
    totalPossible > 0 ? Math.round((actualEvaluations / totalPossible) * 100) : 0;

  const topProject = rankings[0];
  const topProjectMeta = state.projects.find((p) => p.id === topProject?.projectId);

  // Criteria data for pie chart
  const criteriaChartData = state.criteria.map((c) => ({
    name: c.name,
    weight: c.weight,
  }));

  // Rankings data for bar chart
  const rankingBarData = rankings.map((r, idx) => ({
    name: r.projectCode || r.projectName.slice(0, 15),
    fullName: r.projectName,
    score: r.finalScore,
    rank: r.rank,
    gap: r.gapFromTop,
  }));

  // Calculate pending evaluations count per stakeholder
  const pendingByStakeholder = state.stakeholders.map((s) => {
    const submittedCount = state.evaluations.filter(
      (e) => e.stakeholderId === s.id && e.sessionId === state.activeSessionId
    ).length;
    const requiredCount = state.projects.length * state.criteria.length;
    return {
      stakeholder: s,
      submitted: submittedCount,
      required: requiredCount,
      pending: Math.max(0, requiredCount - submittedCount),
      pct: requiredCount > 0 ? Math.round((submittedCount / requiredCount) * 100) : 100,
    };
  });

  return (
    <div className="space-y-6">
      {/* ── Page Header ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Executive Dashboard</h1>
          <p className="text-xs text-slate-500 mt-1">
            Group Multi-Criteria Decision Support & Evaluation Overview
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/sessions"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition"
          >
            <Plus className="h-4 w-4" />
            <span>Create New Decision</span>
          </Link>
          <Link
            href="/report"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold shadow-xs transition"
          >
            <FileText className="h-4 w-4" />
            <span>View Dossier</span>
          </Link>
        </div>
      </div>

      {/* ── Summary KPI Cards ───────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Project Alternatives"
          value={state.projects.length}
          subtitle="Proposed candidate options"
          icon={Briefcase}
          color="indigo"
        />
        <StatCard
          title="Decision Sessions"
          value={state.sessions.length}
          subtitle={`${state.sessions.filter((s) => s.status === 'open' || s.status === 'completed').length} Active / Final`}
          icon={FolderKanban}
          color="cyan"
        />
        <StatCard
          title="Decision Makers"
          value={state.stakeholders.length}
          subtitle="Cross-functional evaluators"
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Evaluation Progress"
          value={`${completionPct}%`}
          subtitle={`${actualEvaluations} / ${totalPossible} submitted`}
          icon={CheckCircle2}
          color={completionPct === 100 ? 'emerald' : 'amber'}
        />
        <StatCard
          title="Top Ranked Winner"
          value={topProject ? topProject.projectCode : '—'}
          subtitle={topProject ? `Score: ${topProject.finalScore.toFixed(2)}/10` : 'Pending'}
          icon={Trophy}
          color="emerald"
        />
      </div>

      {/* ── Active Session Snapshot & Winner Highlight ───────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Session Overview */}
        <div className="lg:col-span-2 bg-white border border-slate-200/90 rounded-xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                Current Active Session
              </span>
              <StatusBadge status={activeSession?.status || 'open'} />
            </div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              {activeSession?.name || 'IT Investment Portfolio Selection — 2026'}
            </h2>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {activeSession?.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-100 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <Building className="h-4 w-4 text-slate-400" />
                <span className="truncate">{activeSession?.organization}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Users className="h-4 w-4 text-slate-400" />
                <span>Owner: {activeSession?.owner}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span>Deadline: {activeSession?.deadline ? new Date(activeSession.deadline).toLocaleDateString() : 'N/A'}</span>
              </div>
            </div>

            {/* Completion Progress Bar */}
            <div className="mt-5 space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-700">Consensus Scoring Completion</span>
                <span className="text-indigo-600 font-bold">{completionPct}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    completionPct === 100
                      ? 'bg-emerald-500'
                      : 'bg-gradient-to-r from-indigo-500 to-cyan-500'
                  }`}
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              {rankings.length} alternatives ranked via Weighted Sum Model
            </span>
            <Link
              href="/sessions"
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
            >
              <span>Manage Sessions</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Top Recommendation Highlight Card */}
        <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Trophy className="h-3 w-3" />
                <span>Rank 1 Recommendation</span>
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400">
                Score: {topProject?.finalScore.toFixed(2)}/10
              </span>
            </div>

            <div className="mt-4">
              <div className="text-xs text-indigo-300 font-mono font-semibold">
                {topProject?.projectCode}
              </div>
              <h3 className="text-base font-bold text-white mt-0.5 leading-snug">
                {topProject?.projectName || 'No Project Ranked'}
              </h3>
              <p className="text-xs text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                {topProjectMeta?.description}
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-indigo-800/60 text-xs">
              <div>
                <span className="text-slate-400 text-[10px] block">Expected ROI</span>
                <span className="text-sm font-bold text-emerald-400">
                  {topProjectMeta ? `${topProjectMeta.roi}%` : 'N/A'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block">Estimated Budget</span>
                <span className="text-sm font-bold text-white">
                  ${topProjectMeta ? (topProjectMeta.budget / 1000).toLocaleString() + 'k' : 'N/A'}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-indigo-800/60">
            <Link
              href="/analytics"
              className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition"
            >
              <span>Inspect MCDA Analytics</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Charts Grid ─────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Horizontal Project Rankings Bar Chart */}
        <Card>
          <CardHeader
            title="Project Rankings (Weighted Sum Model)"
            subtitle="Overall final scores (1–10 preference scale) aggregated across all criteria"
            action={
              <Link
                href="/analytics"
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Deep Dive →
              </Link>
            }
          />
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={rankingBarData}
                margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
              >
                <XAxis type="number" domain={[0, 10]} tickCount={6} tick={{ fontSize: 11 }} />
                <YAxis
                  dataKey="name"
                  type="category"
                  tick={{ fontSize: 11, fill: '#475569' }}
                  width={80}
                />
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
                  {rankingBarData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.rank === 1 ? '#4f46e5' : RANK_COLORS[index % RANK_COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
            <span>Rank 1: {topProject?.projectName}</span>
            <span>Total Criteria: {state.criteria.length}</span>
          </div>
        </Card>

        {/* Criteria Weight Distribution (Donut Chart) */}
        <Card>
          <CardHeader
            title="Criteria Weight Distribution"
            subtitle="Relative prioritization of decision criteria (Total = 100%)"
            action={
              <Link
                href="/criteria"
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Adjust Weights →
              </Link>
            }
          />
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={criteriaChartData}
                  dataKey="weight"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={3}
                >
                  {criteriaChartData.map((_, index) => (
                    <Cell
                      key={`crit-cell-${index}`}
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: number) => [`${val}%`, 'Weight']}
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  iconType="circle"
                  formatter={(value) => (
                    <span className="text-[11px] text-slate-600 font-medium">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
            <span>Primary Driver: {state.criteria[0]?.name} ({state.criteria[0]?.weight}%)</span>
            <span>Scale: 100% Normalized</span>
          </div>
        </Card>
      </div>

      {/* ── Stakeholder Participation & Recent History ──────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stakeholder Completion Table */}
        <Card>
          <CardHeader
            title="Decision-Maker Participation"
            subtitle="Status of individual scoring submissions per stakeholder"
            action={
              <Link
                href="/evaluation"
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Score Alternatives →
              </Link>
            }
          />
          <div className="space-y-3">
            {pendingByStakeholder.map((item) => (
              <div
                key={item.stakeholder.id}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/60"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${item.stakeholder.avatarColor}`}
                  >
                    {item.stakeholder.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 leading-tight">
                      {item.stakeholder.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      {item.stakeholder.role} · {item.stakeholder.department}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-2 justify-end">
                    <span
                      className={`text-xs font-bold ${
                        item.pct === 100 ? 'text-emerald-600' : 'text-amber-600'
                      }`}
                    >
                      {item.submitted}/{item.required} ({item.pct}%)
                    </span>
                    {item.pct === 100 ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <span className="text-[10px] text-amber-600 font-semibold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                        {item.pending} Pending
                      </span>
                    )}
                  </div>
                  <div className="w-24 bg-slate-200 h-1.5 rounded-full mt-1.5 ml-auto overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.pct === 100 ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Decision Activity Log */}
        <Card>
          <CardHeader
            title="Recent Decision Activity"
            subtitle="Audit log of evaluations, criteria updates, and calculations"
            action={
              <Link
                href="/history"
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                View Full Audit Log →
              </Link>
            }
          />
          <div className="space-y-3">
            {state.history.slice(0, 5).map((entry) => (
              <div
                key={entry.id}
                className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50/70 transition"
              >
                <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 leading-tight">
                    {entry.description}
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                    <span>{entry.actor}</span>
                    <span>·</span>
                    <span>{new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
