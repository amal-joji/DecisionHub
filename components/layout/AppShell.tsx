'use client';

// ============================================================
// DECISIONHUB - Enterprise Navigation Shell
// Sidebar, Persona Switcher & Top Bar
// ============================================================

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  Sliders,
  ClipboardCheck,
  BarChart3,
  FileText,
  History,
  BookOpen,
  Settings,
  Users,
  Layers,
  ChevronDown,
  Menu,
  X,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { useGDSS } from '@/lib/store';
import { useToast } from '@/components/ui/Toast';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
  { href: '/sessions', label: 'Decision Sessions', icon: FolderKanban },
  { href: '/projects', label: 'Project Alternatives', icon: Briefcase },
  { href: '/criteria', label: 'Criteria & Weights', icon: Sliders },
  { href: '/evaluation', label: 'Group Evaluation', icon: ClipboardCheck },
  { href: '/analytics', label: 'Analytics & MCDA', icon: BarChart3 },
  { href: '/report', label: 'Decision Reports', icon: FileText },
  { href: '/history', label: 'Decision History', icon: History },
  { href: '/theory', label: 'MIS Theory & viva', icon: BookOpen },
  { href: '/settings', label: 'Settings & Data', icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state, dispatch, activeSession, currentStakeholder } = useGDSS();
  const { toast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleStakeholderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch({ type: 'SET_CURRENT_STAKEHOLDER', stakeholderId: e.target.value });
    const selected = state.stakeholders.find((s) => s.id === e.target.value);
    if (selected) {
      toast(`Switched evaluator persona to: ${selected.name} (${selected.role})`, 'info');
    }
  };

  const handleResetDemo = () => {
    if (confirm('Reset application to the complete demonstration dataset?')) {
      dispatch({ type: 'RESET_TO_DEMO' });
      toast('Demonstration dataset restored successfully!', 'success');
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* ── Sidebar (Desktop) ────────────────────────────── */}
      <aside className="no-print hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-800 text-slate-300 flex-shrink-0 z-30">
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800 bg-slate-950/40">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-white text-base tracking-tight flex items-center gap-1.5">
                DECISIONHUB
              </div>
              <div className="text-[10px] text-cyan-400 font-medium tracking-wider uppercase">
                GDSS Intelligence
              </div>
            </div>
          </Link>
        </div>

        {/* Active Session Indicator */}
        <div className="px-4 py-3 border-b border-slate-800/80 bg-slate-900/80">
          <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider mb-1">
            Active Decision Session
          </div>
          <div className="text-xs font-semibold text-white truncate" title={activeSession?.name}>
            {activeSession?.name || 'No Active Session'}
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                activeSession?.status === 'completed'
                  ? 'bg-emerald-400'
                  : activeSession?.status === 'analysis'
                  ? 'bg-amber-400'
                  : 'bg-indigo-400'
              }`}
            />
            <span className="text-[10px] text-slate-400 capitalize">
              Status: {activeSession?.status || 'Draft'}
            </span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer info in sidebar */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/30 text-[11px] text-slate-400 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 font-medium">Academic MIS Project</span>
            <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-indigo-300 font-mono">v2.0</span>
          </div>
          <p className="text-[10px] leading-tight text-slate-500">
            Weighted Sum Model (WSM) & Multi-Stakeholder Consensus
          </p>
        </div>
      </aside>

      {/* ── Main Area ───────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar Header */}
        <header className="no-print sticky top-0 z-20 h-16 bg-white border-b border-slate-200/80 shadow-xs flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:block">
              <span className="text-xs font-medium text-slate-400">Collaborative Decision Platform</span>
              <h2 className="text-sm font-semibold text-slate-800 leading-none">
                Management Information Systems (MIS)
              </h2>
            </div>
          </div>

          {/* Right Header Controls: Stakeholder Persona Switcher & Demo Mode */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Persona Switcher */}
            <div className="flex items-center gap-2 bg-slate-100/90 border border-slate-200 rounded-lg px-2.5 py-1.5">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold ${
                  currentStakeholder?.avatarColor || 'bg-indigo-600'
                }`}
              >
                {currentStakeholder?.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2) || 'PM'}
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-[11px] font-semibold text-slate-800 leading-tight">
                  {currentStakeholder?.name}
                </div>
                <div className="text-[10px] text-slate-500 leading-none">
                  {currentStakeholder?.role}
                </div>
              </div>
              <select
                value={state.currentStakeholderId}
                onChange={handleStakeholderChange}
                className="bg-transparent text-xs font-medium text-slate-700 outline-none cursor-pointer pl-1 pr-1 border-l border-slate-200"
                title="Switch Evaluator Persona (Demonstration Mode)"
              >
                {state.stakeholders.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.role} ({s.name})
                  </option>
                ))}
              </select>
            </div>

            {/* Demo Mode Badge */}
            <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-md text-[11px] font-medium text-amber-800">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-600" />
              <span>DEMO MODE</span>
            </div>

            {/* Quick Reset Button */}
            <button
              onClick={handleResetDemo}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/50 text-xs font-medium transition"
              title="Reset Sample Data"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset Data</span>
            </button>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs flex">
            <div className="w-64 bg-slate-900 text-slate-200 flex flex-col h-full shadow-2xl p-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="font-bold text-white text-base">DECISIONHUB</div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-md text-slate-400 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 mt-4 space-y-1 overflow-y-auto">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium ${
                        pathname === item.href
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
          </div>
        )}

        {/* Main Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
