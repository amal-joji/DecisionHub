'use client';

// ============================================================
// DECISIONHUB - Settings & Data Management
// System preferences, persistence controls, and sample data restoration
// ============================================================

import React, { useState, useEffect } from 'react';
import {
  Settings,
  RotateCcw,
  Database,
  Cpu,
  ShieldAlert,
  Info,
  CheckCircle2,
  Trash2,
  HardDrive,
  Layers,
  GraduationCap,
} from 'lucide-react';
import { useGDSS } from '@/lib/store';
import { Card, CardHeader } from '@/components/ui/Cards';
import { ConfirmModal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';

export default function SettingsPage() {
  const { state, dispatch } = useGDSS();
  const { toast } = useToast();

  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [storageSize, setStorageSize] = useState<string>('~45 KB');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('decisionhub_app_state_v2');
      if (saved) {
        const bytes = new Blob([saved]).size;
        setStorageSize(`${(bytes / 1024).toFixed(1)} KB`);
      }
    }
  }, [state]);

  const handleReset = () => {
    dispatch({ type: 'RESET_TO_DEMO' });
    toast('Application state reset to complete demonstration dataset!', 'success');
  };

  return (
    <div className="space-y-6">
      {/* ── Page Header ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Settings & Data Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            System configuration, demonstration data restoration, and storage inspection
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ── Data Management Card ──────────────────────────── */}
        <Card>
          <CardHeader
            title="Demonstration Dataset Management"
            subtitle="Restore default state for classroom demonstrations and faculty evaluation"
          />
          <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
            <p>
              The application comes pre-loaded with the complete <strong>&quot;IT Investment Portfolio Selection — 2026&quot;</strong>{' '}
              decision session containing 5 project alternatives, 5 diverse stakeholder perspectives, 6 decision criteria,
              and all 150 verified evaluation scores.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex justify-between font-medium">
                <span className="text-slate-500">Active Decision Sessions:</span>
                <span className="font-bold text-slate-900">{state.sessions.length}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span className="text-slate-500">Project Alternatives:</span>
                <span className="font-bold text-slate-900">{state.projects.length}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span className="text-slate-500">Decision Criteria:</span>
                <span className="font-bold text-slate-900">{state.criteria.length}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span className="text-slate-500">Recorded Evaluations:</span>
                <span className="font-bold text-indigo-600">{state.evaluations.length} Ratings</span>
              </div>
              <div className="flex justify-between font-medium">
                <span className="text-slate-500">Audit History Events:</span>
                <span className="font-bold text-slate-900">{state.history.length}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsResetConfirmOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset to Demonstration Dataset</span>
              </button>
            </div>
          </div>
        </Card>

        {/* ── Storage Architecture ──────────────────────────── */}
        <Card>
          <CardHeader
            title="Data Persistence & Storage Subsystem"
            subtitle="Local browser sandbox architecture for offline classroom reliability"
          />
          <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
            <p>
              DECISIONHUB uses reactive, client-side relational state synchronized to{' '}
              <strong className="text-slate-900 font-mono">window.localStorage</strong>. This ensures the application runs
              smoothly on any laptop without requiring external cloud databases or network connections.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-500 font-sans">Storage Mechanism:</span>
                <span className="font-bold text-slate-900">HTML5 LocalStorage</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-sans">Key Identifier:</span>
                <span className="text-indigo-600">decisionhub_app_state_v2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-sans">Estimated Payload Size:</span>
                <span className="text-emerald-600 font-bold">{storageSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-sans">External API Dependencies:</span>
                <span className="text-slate-800 font-bold">Zero (100% Self-Contained)</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-indigo-50/70 border border-indigo-100 text-[11px] text-indigo-900 flex items-start gap-2">
              <Info className="h-4 w-4 text-indigo-600 flex-shrink-0 mt-0.5" />
              <span>
                Refreshing or closing the browser will preserve your evaluations, criteria weights, and newly added projects.
              </span>
            </div>
          </div>
        </Card>

        {/* ── Platform Metadata ─────────────────────────────── */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Platform Information & Academic Attribution"
            subtitle="Group Decision Support System (GDSS) for Project Selection"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Academic Context</h4>
              <p className="leading-relaxed">
                Developed as a comprehensive capstone for the <strong>B.Tech Management Information Systems (MIS)</strong> course.
                Demonstrates how DSS and GDSS enhance organizational decision quality across complex capital projects.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-1">Methodology Implemented</h4>
              <p className="leading-relaxed">
                Deterministic <strong>Weighted Sum Model (WSM)</strong> with group arithmetic mean aggregation,
                monotonic 1–10 preference scale directionality, and variance-based consensus tracking.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-1">Technology Stack</h4>
              <p className="leading-relaxed">
                Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Recharts analytics, and Lucide React iconography.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Reset Confirmation Modal */}
      <ConfirmModal
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        onConfirm={handleReset}
        title="Reset to Demonstration Data"
        message="This will overwrite any custom projects or manual evaluations with the standard 5 projects, 5 stakeholders, and 150 demonstration ratings. Are you sure you want to proceed?"
        confirmText="Reset All Data"
        isDanger={true}
      />
    </div>
  );
}
