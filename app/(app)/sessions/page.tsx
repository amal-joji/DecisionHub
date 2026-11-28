'use client';

// ============================================================
// DECISIONHUB - Decision Session Management
// Create, configure, monitor, and finalize multi-stakeholder sessions
// ============================================================

import React, { useState } from 'react';
import {
  FolderKanban,
  Plus,
  Calendar,
  Building,
  Users,
  Briefcase,
  Sliders,
  CheckCircle2,
  Clock,
  ArrowRight,
  Trash2,
  Edit,
  Eye,
  AlertTriangle,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useGDSS } from '@/lib/store';
import { DecisionSession, SessionStatus } from '@/types';
import { Card, CardHeader } from '@/components/ui/Cards';
import { StatusBadge } from '@/components/ui/Badges';
import { Modal, ConfirmModal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';

export default function SessionsPage() {
  const { state, dispatch, activeSession, currentStakeholder } = useGDSS();
  const { toast } = useToast();

  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // New session wizard form state
  const [newSession, setNewSession] = useState({
    name: '',
    description: '',
    organization: 'TechCorp Solutions Ltd.',
    owner: currentStakeholder?.name || 'Arjun Sharma',
    deadline: '2026-12-31',
    selectedProjectIds: state.projects.map((p) => p.id),
    selectedCriteriaIds: state.criteria.map((c) => c.id),
    selectedStakeholderIds: state.stakeholders.map((s) => s.id),
  });

  const handleCreateSession = () => {
    if (!newSession.name.trim()) {
      toast('Session name is required', 'error');
      return;
    }

    const created: DecisionSession = {
      id: `sess-${Date.now()}`,
      name: newSession.name,
      description: newSession.description || 'Collaborative decision session for capital project allocation.',
      organization: newSession.organization,
      owner: newSession.owner,
      createdAt: new Date().toISOString(),
      deadline: newSession.deadline,
      status: 'open',
      projectIds: newSession.selectedProjectIds,
      criteriaIds: newSession.selectedCriteriaIds,
      stakeholderIds: newSession.selectedStakeholderIds,
    };

    dispatch({ type: 'CREATE_SESSION', session: created });
    toast(`Session "${created.name}" created and launched!`, 'success');
    setIsWizardOpen(false);
    setWizardStep(1);
  };

  const handleSetActive = (sessionId: string) => {
    dispatch({ type: 'SET_ACTIVE_SESSION', sessionId });
    const session = state.sessions.find((s) => s.id === sessionId);
    toast(`Switched active session to "${session?.name}"`, 'info');
  };

  const handleDeleteSession = () => {
    if (!deleteTargetId) return;
    if (state.sessions.length <= 1) {
      toast('Cannot delete the last remaining decision session.', 'warning');
      return;
    }
    dispatch({ type: 'DELETE_SESSION', sessionId: deleteTargetId });
    toast('Session deleted successfully', 'info');
    setDeleteTargetId(null);
  };

  const toggleProject = (id: string) => {
    setNewSession((prev) => ({
      ...prev,
      selectedProjectIds: prev.selectedProjectIds.includes(id)
        ? prev.selectedProjectIds.filter((p) => p !== id)
        : [...prev.selectedProjectIds, id],
    }));
  };

  const toggleStakeholder = (id: string) => {
    setNewSession((prev) => ({
      ...prev,
      selectedStakeholderIds: prev.selectedStakeholderIds.includes(id)
        ? prev.selectedStakeholderIds.filter((s) => s !== id)
        : [...prev.selectedStakeholderIds, id],
    }));
  };

  return (
    <div className="space-y-6">
      {/* ── Page Header ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Decision Sessions
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage multi-stakeholder project decision problems, deadlines, and evaluation status
          </p>
        </div>
        <button
          onClick={() => {
            setWizardStep(1);
            setIsWizardOpen(true);
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition"
        >
          <Plus className="h-4 w-4" />
          <span>New Decision Session</span>
        </button>
      </div>

      {/* ── Sessions List ───────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {state.sessions.map((session) => {
          const isActive = session.id === state.activeSessionId;
          const assignedProjects = state.projects.filter((p) =>
            session.projectIds.includes(p.id)
          );
          const assignedStakeholders = state.stakeholders.filter((s) =>
            session.stakeholderIds.includes(s.id)
          );

          // Count evaluations for this session
          const sessionEvaluations = state.evaluations.filter(
            (e) => e.sessionId === session.id
          ).length;
          const totalExpected =
            assignedProjects.length * session.criteriaIds.length * assignedStakeholders.length;
          const completionPct =
            totalExpected > 0 ? Math.round((sessionEvaluations / totalExpected) * 100) : 0;

          return (
            <div
              key={session.id}
              className={`bg-white border rounded-xl p-6 shadow-xs flex flex-col justify-between transition-all ${
                isActive
                  ? 'border-indigo-500 ring-2 ring-indigo-500/20'
                  : 'border-slate-200/90 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={session.status} />
                    {isActive && (
                      <span className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-bold uppercase tracking-wider">
                        Active Workspace
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setDeleteTargetId(session.id)}
                      className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                      title="Delete Session"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  {session.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                  {session.description}
                </p>

                {/* Session metadata */}
                <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    <span className="truncate">{session.organization}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    <span>Owner: {session.owner}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    <span>Due: {new Date(session.deadline).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    <span>{assignedProjects.length} Alternatives</span>
                  </div>
                </div>

                {/* Evaluation Completion */}
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-600">Evaluation Progress</span>
                    <span className="text-indigo-600 font-bold">
                      {sessionEvaluations}/{totalExpected} ({completionPct}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all"
                      style={{ width: `${completionPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                {!isActive ? (
                  <button
                    onClick={() => handleSetActive(session.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 text-xs font-semibold transition"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Switch to Active</span>
                  </button>
                ) : (
                  <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Currently Selected</span>
                  </span>
                )}

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      dispatch({ type: 'CALCULATE_RESULTS', sessionId: session.id });
                      toast('Recalculated WSM rankings for session', 'success');
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Recalculate</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Step-by-Step Creation Wizard Modal ──────────────── */}
      <Modal
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        title="Create Decision Session"
        subtitle={`Step ${wizardStep} of 5: ${
          wizardStep === 1
            ? 'Define Problem Statement'
            : wizardStep === 2
            ? 'Select Project Alternatives'
            : wizardStep === 3
            ? 'Configure Decision Criteria'
            : wizardStep === 4
            ? 'Invite Decision-Makers'
            : 'Review & Launch'
        }`}
        maxWidth="max-w-2xl"
      >
        <div className="space-y-5">
          {/* Progress bar */}
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${(wizardStep / 5) * 100}%` }}
            />
          </div>

          {/* STEP 1: Define Problem */}
          {wizardStep === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Session Name *
                </label>
                <input
                  type="text"
                  value={newSession.name}
                  onChange={(e) => setNewSession({ ...newSession, name: e.target.value })}
                  placeholder="e.g. FY2027 Strategic IT Project Selection"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Problem Statement / Objective
                </label>
                <textarea
                  rows={3}
                  value={newSession.description}
                  onChange={(e) => setNewSession({ ...newSession, description: e.target.value })}
                  placeholder="Describe the decision dilemma, capital constraint, and organizational objective..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Organization / Department
                  </label>
                  <input
                    type="text"
                    value={newSession.organization}
                    onChange={(e) => setNewSession({ ...newSession, organization: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Decision Deadline
                  </label>
                  <input
                    type="date"
                    value={newSession.deadline}
                    onChange={(e) => setNewSession({ ...newSession, deadline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Select Project Alternatives */}
          {wizardStep === 2 && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                Select the candidate project proposals that stakeholders will evaluate in this session:
              </p>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {state.projects.map((p) => {
                  const isChecked = newSession.selectedProjectIds.includes(p.id);
                  return (
                    <label
                      key={p.id}
                      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition ${
                        isChecked
                          ? 'border-indigo-300 bg-indigo-50/50'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleProject(p.id)}
                        className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900">{p.name}</span>
                          <span className="text-[11px] font-mono text-indigo-600 font-semibold">
                            ${(p.budget / 1000).toLocaleString()}k
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                          {p.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Configure Criteria */}
          {wizardStep === 3 && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                Decision criteria currently configured (Weights sum to 100%):
              </p>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {state.criteria.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-slate-50/60"
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-900">{c.name}</span>
                      <span className="ml-2 text-[10px] text-slate-500 capitalize">
                        ({c.category} · {c.isBenefit ? 'Benefit' : 'Cost'})
                      </span>
                    </div>
                    <span className="text-xs font-bold text-indigo-600">{c.weight}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: Add Decision-Makers */}
          {wizardStep === 4 && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                Select the participating stakeholders who will score alternatives:
              </p>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {state.stakeholders.map((s) => {
                  const isChecked = newSession.selectedStakeholderIds.includes(s.id);
                  return (
                    <label
                      key={s.id}
                      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition ${
                        isChecked
                          ? 'border-indigo-300 bg-indigo-50/50'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleStakeholder(s.id)}
                        className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900">{s.name}</span>
                          <span className="text-[11px] text-slate-500 font-medium">{s.role}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">{s.perspective}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: Review & Launch */}
          {wizardStep === 5 && (
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Session Title:</span>
                  <span className="font-bold text-slate-900">{newSession.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Organization:</span>
                  <span className="text-slate-700">{newSession.organization}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Deadline:</span>
                  <span className="text-slate-700">{newSession.deadline}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Alternatives Included:</span>
                  <span className="font-bold text-indigo-600">
                    {newSession.selectedProjectIds.length} Projects
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Criteria Configured:</span>
                  <span className="font-bold text-indigo-600">
                    {newSession.selectedCriteriaIds.length} Criteria
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Decision-Makers:</span>
                  <span className="font-bold text-indigo-600">
                    {newSession.selectedStakeholderIds.length} Evaluators
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500">
                Clicking &quot;Launch Session&quot; activates this session for collaborative scoring.
              </p>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            {wizardStep > 1 ? (
              <button
                type="button"
                onClick={() => setWizardStep(wizardStep - 1)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {wizardStep < 5 ? (
              <button
                type="button"
                onClick={() => {
                  if (wizardStep === 1 && !newSession.name.trim()) {
                    toast('Please enter a session name to proceed', 'error');
                    return;
                  }
                  setWizardStep(wizardStep + 1);
                }}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white transition flex items-center gap-1.5"
              >
                <span>Continue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCreateSession}
                className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white shadow-xs transition"
              >
                Launch Decision Session
              </button>
            )}
          </div>
        </div>
      </Modal>

      {/* Confirmation modal for session deletion */}
      <ConfirmModal
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleDeleteSession}
        title="Delete Decision Session"
        message="Are you sure you want to delete this decision session? All associated rankings and session configuration will be permanently removed."
        confirmText="Delete Session"
        isDanger={true}
      />
    </div>
  );
}
