'use client';

// ============================================================
// DECISIONHUB - Global Application State & Store
// Persistent, reactive state for multi-criteria GDSS workflows
// ============================================================

import React, { createContext, useContext, useReducer, useEffect, useMemo, useCallback } from 'react';
import {
  GDSSAppState,
  DecisionSession,
  ProjectAlternative,
  DecisionCriterion,
  Stakeholder,
  StakeholderEvaluation,
  HistoryEntry,
  ProjectRanking,
  DecisionResult,
} from '@/types';
import { INITIAL_APP_STATE, SAMPLE_CRITERIA } from '@/lib/sample-data';
import { buildDecisionResult, calculateWSMRankings } from '@/lib/algorithms/wsm';

const STORAGE_KEY = 'decisionhub_app_state_v2';

type Action =
  | { type: 'SET_ACTIVE_SESSION'; sessionId: string }
  | { type: 'SET_CURRENT_STAKEHOLDER'; stakeholderId: string }
  | { type: 'CREATE_SESSION'; session: DecisionSession }
  | { type: 'UPDATE_SESSION'; session: DecisionSession }
  | { type: 'DELETE_SESSION'; sessionId: string }
  | { type: 'ADD_PROJECT'; project: ProjectAlternative }
  | { type: 'UPDATE_PROJECT'; project: ProjectAlternative }
  | { type: 'DELETE_PROJECT'; projectId: string }
  | { type: 'ADD_CRITERION'; criterion: DecisionCriterion }
  | { type: 'UPDATE_CRITERION'; criterion: DecisionCriterion }
  | { type: 'DELETE_CRITERION'; criterionId: string }
  | { type: 'NORMALIZE_WEIGHTS' }
  | { type: 'RESTORE_DEFAULT_CRITERIA' }
  | { type: 'UPSERT_EVALUATION'; evaluation: StakeholderEvaluation }
  | { type: 'BATCH_UPSERT_EVALUATIONS'; evaluations: StakeholderEvaluation[] }
  | { type: 'CALCULATE_RESULTS'; sessionId: string }
  | { type: 'ADD_HISTORY_ENTRY'; entry: Omit<HistoryEntry, 'id' | 'timestamp'> }
  | { type: 'RESET_TO_DEMO' }
  | { type: 'SET_THEME'; theme: 'light' | 'dark' };

function appReducer(state: GDSSAppState, action: Action): GDSSAppState {
  switch (action.type) {
    case 'SET_ACTIVE_SESSION':
      return { ...state, activeSessionId: action.sessionId };

    case 'SET_CURRENT_STAKEHOLDER':
      return { ...state, currentStakeholderId: action.stakeholderId };

    case 'CREATE_SESSION': {
      const historyEntry: HistoryEntry = {
        id: `hist-${Date.now()}`,
        sessionId: action.session.id,
        sessionName: action.session.name,
        eventType: 'session_created',
        description: `Decision session "${action.session.name}" created.`,
        actor: action.session.owner || 'System User',
        timestamp: new Date().toISOString(),
      };
      return {
        ...state,
        sessions: [action.session, ...state.sessions],
        activeSessionId: action.session.id,
        history: [historyEntry, ...state.history],
      };
    }

    case 'UPDATE_SESSION': {
      const updated = state.sessions.map((s) => (s.id === action.session.id ? action.session : s));
      const historyEntry: HistoryEntry = {
        id: `hist-${Date.now()}`,
        sessionId: action.session.id,
        sessionName: action.session.name,
        eventType: 'session_updated',
        description: `Session "${action.session.name}" settings modified.`,
        actor: 'Session Admin',
        timestamp: new Date().toISOString(),
      };
      return {
        ...state,
        sessions: updated,
        history: [historyEntry, ...state.history],
      };
    }

    case 'DELETE_SESSION': {
      const remaining = state.sessions.filter((s) => s.id !== action.sessionId);
      const nextActive = remaining.length > 0 ? remaining[0].id : '';
      return {
        ...state,
        sessions: remaining,
        activeSessionId: state.activeSessionId === action.sessionId ? nextActive : state.activeSessionId,
      };
    }

    case 'ADD_PROJECT': {
      const historyEntry: HistoryEntry = {
        id: `hist-${Date.now()}`,
        sessionId: state.activeSessionId,
        eventType: 'project_added',
        description: `Project alternative "${action.project.name}" added to candidate pool.`,
        actor: 'Project Contributor',
        timestamp: new Date().toISOString(),
      };
      return {
        ...state,
        projects: [...state.projects, action.project],
        history: [historyEntry, ...state.history],
      };
    }

    case 'UPDATE_PROJECT': {
      const updated = state.projects.map((p) => (p.id === action.project.id ? action.project : p));
      return {
        ...state,
        projects: updated,
      };
    }

    case 'DELETE_PROJECT': {
      const remainingProjects = state.projects.filter((p) => p.id !== action.projectId);
      const remainingEvaluations = state.evaluations.filter((e) => e.projectId !== action.projectId);
      return {
        ...state,
        projects: remainingProjects,
        evaluations: remainingEvaluations,
      };
    }

    case 'ADD_CRITERION': {
      return {
        ...state,
        criteria: [...state.criteria, action.criterion],
      };
    }

    case 'UPDATE_CRITERION': {
      const updated = state.criteria.map((c) => (c.id === action.criterion.id ? action.criterion : c));
      return {
        ...state,
        criteria: updated,
      };
    }

    case 'DELETE_CRITERION': {
      const remainingCriteria = state.criteria.filter((c) => c.id !== action.criterionId);
      const remainingEvaluations = state.evaluations.filter((e) => e.criterionId !== action.criterionId);
      return {
        ...state,
        criteria: remainingCriteria,
        evaluations: remainingEvaluations,
      };
    }

    case 'NORMALIZE_WEIGHTS': {
      const total = state.criteria.reduce((sum, c) => sum + (c.weight > 0 ? c.weight : 0), 0);
      if (total === 0) return state;

      let runningSum = 0;
      const normalized = state.criteria.map((c, idx) => {
        if (idx === state.criteria.length - 1) {
          return { ...c, weight: Math.max(0, 100 - runningSum) };
        }
        const proportional = Math.round((c.weight / total) * 100);
        runningSum += proportional;
        return { ...c, weight: proportional };
      });

      const historyEntry: HistoryEntry = {
        id: `hist-${Date.now()}`,
        sessionId: state.activeSessionId,
        eventType: 'weights_normalized',
        description: 'Criteria weights normalized proportionally to strictly equal 100%.',
        actor: 'Decision Facilitator',
        timestamp: new Date().toISOString(),
      };

      return {
        ...state,
        criteria: normalized,
        history: [historyEntry, ...state.history],
      };
    }

    case 'RESTORE_DEFAULT_CRITERIA': {
      return {
        ...state,
        criteria: SAMPLE_CRITERIA,
      };
    }

    case 'UPSERT_EVALUATION': {
      const { evaluation } = action;
      const existingIdx = state.evaluations.findIndex(
        (e) =>
          e.sessionId === evaluation.sessionId &&
          e.projectId === evaluation.projectId &&
          e.criterionId === evaluation.criterionId &&
          e.stakeholderId === evaluation.stakeholderId
      );

      let newEvals: StakeholderEvaluation[];
      if (existingIdx >= 0) {
        newEvals = state.evaluations.map((e, idx) =>
          idx === existingIdx ? { ...evaluation, updatedAt: new Date().toISOString() } : e
        );
      } else {
        newEvals = [...state.evaluations, evaluation];
      }

      return {
        ...state,
        evaluations: newEvals,
      };
    }

    case 'BATCH_UPSERT_EVALUATIONS': {
      const incoming = action.evaluations;
      const current = [...state.evaluations];

      incoming.forEach((inEval) => {
        const idx = current.findIndex(
          (e) =>
            e.sessionId === inEval.sessionId &&
            e.projectId === inEval.projectId &&
            e.criterionId === inEval.criterionId &&
            e.stakeholderId === inEval.stakeholderId
        );
        if (idx >= 0) {
          current[idx] = { ...inEval, updatedAt: new Date().toISOString() };
        } else {
          current.push(inEval);
        }
      });

      const stakeholder = state.stakeholders.find((s) => s.id === incoming[0]?.stakeholderId);
      const actorName = stakeholder ? `${stakeholder.name} (${stakeholder.role})` : 'Stakeholder';

      const historyEntry: HistoryEntry = {
        id: `hist-${Date.now()}`,
        sessionId: state.activeSessionId,
        eventType: 'evaluation_submitted',
        description: `${actorName} saved ${incoming.length} evaluation ratings.`,
        actor: actorName,
        timestamp: new Date().toISOString(),
      };

      return {
        ...state,
        evaluations: current,
        history: [historyEntry, ...state.history],
      };
    }

    case 'CALCULATE_RESULTS': {
      const session = state.sessions.find((s) => s.id === action.sessionId);
      if (!session) return state;

      const result = buildDecisionResult(
        session.id,
        state.projects,
        state.criteria,
        state.evaluations,
        state.stakeholders
      );

      const updatedSessions = state.sessions.map((s) =>
        s.id === action.sessionId
          ? {
              ...s,
              status: result.isComplete ? ('completed' as const) : ('analysis' as const),
              finalResult: result,
            }
          : s
      );

      const historyEntry: HistoryEntry = {
        id: `hist-${Date.now()}`,
        sessionId: action.sessionId,
        sessionName: session.name,
        eventType: 'calculation_run',
        description: `MCDA WSM ranking calculated. Top rank: ${result.rankings[0]?.projectName || 'None'}.`,
        actor: 'Decision Engine',
        timestamp: new Date().toISOString(),
      };

      return {
        ...state,
        sessions: updatedSessions,
        history: [historyEntry, ...state.history],
      };
    }

    case 'ADD_HISTORY_ENTRY': {
      const newEntry: HistoryEntry = {
        ...action.entry,
        id: `hist-${Date.now()}`,
        timestamp: new Date().toISOString(),
      };
      return {
        ...state,
        history: [newEntry, ...state.history],
      };
    }

    case 'RESET_TO_DEMO':
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEY);
      }
      return INITIAL_APP_STATE;

    case 'SET_THEME':
      return { ...state, theme: action.theme };

    default:
      return state;
  }
}

interface GDSSContextValue {
  state: GDSSAppState;
  dispatch: React.Dispatch<Action>;
  activeSession: DecisionSession | undefined;
  currentStakeholder: Stakeholder | undefined;
  rankings: ProjectRanking[];
  currentDecisionResult: DecisionResult;
}

const GDSSContext = createContext<GDSSContextValue | null>(null);

export function GDSSProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, INITIAL_APP_STATE, (defaultInit) => {
    if (typeof window === 'undefined') return defaultInit;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.sessions) && parsed.sessions.length > 0) {
          return parsed as GDSSAppState;
        }
      }
    } catch (e) {
      console.warn('Failed to parse saved state, using default sample data', e);
    }
    return defaultInit;
  });

  // Persist state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not persist state to localStorage', e);
    }
  }, [state]);

  const activeSession = useMemo(() => {
    return state.sessions.find((s) => s.id === state.activeSessionId) || state.sessions[0];
  }, [state.sessions, state.activeSessionId]);

  const currentStakeholder = useMemo(() => {
    return (
      state.stakeholders.find((s) => s.id === state.currentStakeholderId) || state.stakeholders[0]
    );
  }, [state.stakeholders, state.currentStakeholderId]);

  // Dynamically calculate rankings from underlying data
  const rankings = useMemo(() => {
    return calculateWSMRankings(
      state.projects,
      state.criteria,
      state.evaluations,
      state.stakeholders
    );
  }, [state.projects, state.criteria, state.evaluations, state.stakeholders]);

  // Dynamically build full decision result
  const currentDecisionResult = useMemo(() => {
    return buildDecisionResult(
      state.activeSessionId,
      state.projects,
      state.criteria,
      state.evaluations,
      state.stakeholders
    );
  }, [state.activeSessionId, state.projects, state.criteria, state.evaluations, state.stakeholders]);

  const value = useMemo(
    () => ({
      state,
      dispatch,
      activeSession,
      currentStakeholder,
      rankings,
      currentDecisionResult,
    }),
    [state, activeSession, currentStakeholder, rankings, currentDecisionResult]
  );

  return <GDSSContext.Provider value={value}>{children}</GDSSContext.Provider>;
}

export function useGDSS(): GDSSContextValue {
  const ctx = useContext(GDSSContext);
  if (!ctx) {
    throw new Error('useGDSS must be used within a GDSSProvider');
  }
  return ctx;
}

// Hook shortcuts
export function useAppState() {
  return useGDSS().state;
}

export function useActiveSession() {
  return useGDSS().activeSession;
}

export function useCurrentStakeholder() {
  return useGDSS().currentStakeholder;
}
