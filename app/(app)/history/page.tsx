'use client';

// ============================================================
// DECISIONHUB - Decision History & Audit Log
// Chronological tracking of evaluations, criteria adjustments, and rankings
// ============================================================

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  History,
  FolderPlus,
  Plus,
  Sliders,
  CheckCircle2,
  RefreshCw,
  BarChart3,
  FileText,
  Trophy,
  Filter,
  ShieldCheck,
  Search,
  Calendar,
  User,
  Info,
} from 'lucide-react';
import { useGDSS } from '@/lib/store';
import { HistoryEntry, HistoryEventType } from '@/types';
import { Card, CardHeader } from '@/components/ui/Cards';
import { StatusBadge } from '@/components/ui/Badges';

export default function HistoryPage() {
  const { state } = useGDSS();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredHistory = useMemo(() => {
    return state.history.filter((entry) => {
      const matchesSearch =
        entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.actor.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = filterType === 'all' || entry.eventType === filterType;

      return matchesSearch && matchesType;
    });
  }, [state.history, searchTerm, filterType]);

  const getEventIcon = (type: HistoryEventType) => {
    switch (type) {
      case 'session_created':
        return <FolderPlus className="h-4 w-4 text-blue-600" />;
      case 'project_added':
      case 'project_updated':
        return <Plus className="h-4 w-4 text-indigo-600" />;
      case 'criterion_added':
      case 'weights_normalized':
        return <Sliders className="h-4 w-4 text-amber-600" />;
      case 'evaluation_submitted':
        return <CheckCircle2 className="h-4 w-4 text-emerald-600" />;
      case 'evaluation_updated':
        return <RefreshCw className="h-4 w-4 text-cyan-600" />;
      case 'calculation_run':
        return <BarChart3 className="h-4 w-4 text-purple-600" />;
      case 'session_finalized':
        return <Trophy className="h-4 w-4 text-amber-500" />;
      case 'report_exported':
        return <FileText className="h-4 w-4 text-indigo-500" />;
      default:
        return <History className="h-4 w-4 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* ── Page Header ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Decision History & Activity Log
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Complete traceability of session modifications, stakeholder score submissions, and mathematical calculations
          </p>
        </div>
      </div>

      {/* ── Academic & Governance Disclaimer ────────────────── */}
      <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs flex items-start gap-3">
        <Info className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong>Demonstration Activity Log Notice:</strong> This log records all runtime session interactions,
          stakeholder rating submissions, and algorithm executions within your local session environment.
          In academic MIS architectures, this functions as the prototype data trail supporting institutional transparency
          and auditability without pretending to be a cryptographic tamper-proof blockchain ledger.
        </div>
      </div>

      {/* ── Filter Bar ──────────────────────────────────────── */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by description or actor name..."
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-semibold text-slate-500">Event:</span>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-white"
            >
              <option value="all">All Events</option>
              <option value="session_created">Session Created</option>
              <option value="evaluation_submitted">Evaluations Submitted</option>
              <option value="calculation_run">Calculations Run</option>
              <option value="weights_normalized">Weights Normalized</option>
              <option value="project_added">Project Added</option>
              <option value="session_finalized">Session Finalized</option>
              <option value="report_exported">Report Exported</option>
            </select>
          </div>
        </div>
      </Card>

      {/* ── Timeline of Activity ────────────────────────────── */}
      <Card>
        <CardHeader
          title={`Recorded Decision Milestones (${filteredHistory.length})`}
          subtitle="Ordered chronologically (latest actions at top)"
        />
        <div className="relative border-l-2 border-slate-200 ml-4 pl-6 space-y-6 py-2">
          {filteredHistory.map((entry) => (
            <div key={entry.id} className="relative group">
              {/* Dot icon */}
              <div className="absolute -left-[35px] top-1 w-8 h-8 rounded-full bg-white border-2 border-slate-200 group-hover:border-indigo-500 flex items-center justify-center shadow-xs transition">
                {getEventIcon(entry.eventType)}
              </div>

              {/* Content box */}
              <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 hover:border-slate-300 hover:bg-slate-50 transition">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 w-fit">
                    {entry.eventType.replace(/_/g, ' ')}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {new Date(entry.timestamp).toLocaleString()}
                  </span>
                </div>

                <p className="text-xs font-semibold text-slate-900 leading-relaxed">
                  {entry.description}
                </p>

                <div className="flex items-center gap-4 mt-2 pt-2 border-t border-slate-200/60 text-[11px] text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-slate-400" />
                    <span>{entry.actor}</span>
                  </div>
                  {entry.sessionName && (
                    <div className="flex items-center gap-1.5 truncate">
                      <FolderPlus className="h-3.5 w-3.5 text-slate-400" />
                      <span className="truncate">{entry.sessionName}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredHistory.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-400">
              No history entries match the active search filter.
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
