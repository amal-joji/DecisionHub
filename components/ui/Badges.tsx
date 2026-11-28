import React from 'react';
import { RiskLevel, BusinessImpact, SessionStatus, ProjectStatus } from '@/types';

export function StatusBadge({ status }: { status: SessionStatus | ProjectStatus | string }) {
  const styles: Record<string, string> = {
    completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    open: 'bg-blue-50 text-blue-700 border-blue-200',
    under_review: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    analysis: 'bg-amber-50 text-amber-700 border-amber-200',
    draft: 'bg-slate-100 text-slate-700 border-slate-200',
    proposed: 'bg-slate-100 text-slate-700 border-slate-200',
    rejected: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  const currentStyle = styles[status] || 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border capitalize ${currentStyle}`}
    >
      {status.replace(/_/g, ' ')}
    </span>
  );
}

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  const styles: Record<RiskLevel, string> = {
    low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    medium: 'bg-amber-50 text-amber-700 border-amber-200',
    high: 'bg-rose-50 text-rose-700 border-rose-200',
    critical: 'bg-red-100 text-red-800 border-red-300 font-bold',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold border uppercase tracking-wider ${styles[risk]}`}
    >
      {risk} Risk
    </span>
  );
}

export function ImpactBadge({ impact }: { impact: BusinessImpact }) {
  const labels: Record<BusinessImpact, string> = {
    low: 'Low Impact',
    medium: 'Medium Impact',
    high: 'High Impact',
    very_high: 'Very High Impact',
  };

  const styles: Record<BusinessImpact, string> = {
    low: 'bg-slate-100 text-slate-600 border-slate-200',
    medium: 'bg-blue-50 text-blue-700 border-blue-200',
    high: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    very_high: 'bg-purple-50 text-purple-700 border-purple-200 font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium border ${styles[impact]}`}
    >
      {labels[impact]}
    </span>
  );
}
