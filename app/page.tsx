'use client';

// ============================================================
// DECISIONHUB - Public Landing Page
// Management Information Systems Course Demonstration
// ============================================================

import React from 'react';
import Link from 'next/link';
import {
  Layers,
  ArrowRight,
  Users,
  Sliders,
  BarChart3,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  TrendingUp,
  FileCheck2,
  ChevronRight,
  Database,
  Workflow,
  Sparkles,
} from 'lucide-react';

export default function LandingPage() {
  const scrollToProcess = () => {
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* ── Top Header ────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 text-lg tracking-tight">DECISIONHUB</span>
              <span className="ml-2 text-[10px] font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100 hidden sm:inline">
                GDSS Platform
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-3 sm:gap-6">
            <Link
              href="/theory"
              className="text-xs font-semibold text-slate-600 hover:text-indigo-600 transition hidden sm:inline"
            >
              MIS Theory & viva
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/20 transition-all transform active:scale-95"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      </header>

      {/* ── Hero Section ──────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 bg-gradient-to-b from-indigo-50/50 via-white to-slate-50 border-b border-slate-200/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100/70 border border-indigo-200 text-indigo-800 text-xs font-semibold mb-6 shadow-xs animate-fade-in">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
            <span>Group Decision Support System for Project Selection</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-slate-950 tracking-tight leading-[1.1] mb-6">
            Make Better Decisions. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-600">
              Together.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 font-normal leading-relaxed mb-10">
            An intelligent group decision-support platform that helps teams evaluate project alternatives,
            balance competing priorities, and select the most valuable initiatives using transparent,
            data-driven analysis.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/25 transition-all transform hover:-translate-y-0.5"
            >
              <span>Launch Decision Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              onClick={scrollToProcess}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold text-sm shadow-xs transition"
            >
              Explore How It Works
            </button>
          </div>

          {/* Key Metrics Quick Ribbon */}
          <div className="mt-14 pt-8 border-t border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-left">
            <div className="bg-white/80 p-4 rounded-xl border border-slate-200/60 shadow-xs">
              <div className="text-2xl font-black text-slate-900">100%</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">Deterministic WSM Algorithm</div>
            </div>
            <div className="bg-white/80 p-4 rounded-xl border border-slate-200/60 shadow-xs">
              <div className="text-2xl font-black text-indigo-600">5 Roles</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">Cross-Functional Stakeholders</div>
            </div>
            <div className="bg-white/80 p-4 rounded-xl border border-slate-200/60 shadow-xs">
              <div className="text-2xl font-black text-cyan-600">6 Criteria</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">Normalized Multi-Criteria Model</div>
            </div>
            <div className="bg-white/80 p-4 rounded-xl border border-slate-200/60 shadow-xs">
              <div className="text-2xl font-black text-emerald-600">Zero Bias</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">Divergence & Consensus Analysis</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3 Key Pillars / Feature Cards ─────────────────────── */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">Core Capabilities</h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Built for Academic & Enterprise Decision Rigor
            </p>
            <p className="text-sm text-slate-500 mt-2">
              Transform unstructured group debates into structured, mathematical, defensible decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-7 hover:border-indigo-300 hover:shadow-md transition group">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">1. Collaborative Evaluation</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bring multiple stakeholders together across Finance, Operations, Engineering, and Strategy to
                assess competing project proposals with individual scoring, rationales, and complete consensus tracking.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-500">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600 flex-shrink-0" />
                  <span>Cross-functional stakeholder personas</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600 flex-shrink-0" />
                  <span>Contentious cell detection (σ &gt; 2.0)</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-7 hover:border-cyan-300 hover:shadow-md transition group">
              <div className="w-12 h-12 rounded-xl bg-cyan-100 flex items-center justify-center text-cyan-600 mb-6 group-hover:bg-cyan-600 group-hover:text-white transition">
                <Sliders className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">2. Multi-Criteria Analysis</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Evaluate complex projects using strategic alignment, expected ROI, feasibility, business impact,
                cost efficiency, and risk with flexible weight adjustments and automatic normalization to 100%.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-500">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-cyan-600 flex-shrink-0" />
                  <span>Benefit vs. Cost criteria support</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-cyan-600 flex-shrink-0" />
                  <span>Real-time sensitivity analysis slider</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-7 hover:border-emerald-300 hover:shadow-md transition group">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">3. Transparent Decision Intelligence</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Compare alternatives visually with radar charts, score matrices, and clear explanations of why
                a specific initiative wins, supplemented by formal printable PDF and CSV exports.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-500">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                  <span>Defensible ranking justifications</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                  <span>Downloadable formal selection report</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process Workflow Section ──────────────────────────── */}
      <section id="how-it-works" className="py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">The GDSS Process</h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              From Problem Definition to Executive Recommendation
            </p>
            <p className="text-sm text-slate-500 mt-2">
              A structured six-step workflow modeling Simon&apos;s Classical Decision-Making Phases.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { step: '01', title: 'Define Decision', desc: 'Frame organizational objective & constraints.' },
              { step: '02', title: 'Set Criteria', desc: 'Select criteria & assign normalized weights.' },
              { step: '03', title: 'Evaluate Projects', desc: 'Stakeholders rate alternatives on 1–10 scale.' },
              { step: '04', title: 'Aggregate Scores', desc: 'Compute group arithmetic means safely.' },
              { step: '05', title: 'Rank & Test', desc: 'WSM scoring & sensitivity rank validation.' },
              { step: '06', title: 'Export Dossier', desc: 'Generate executive summary & audit trail.' },
            ].map((s, idx) => (
              <div
                key={s.step}
                className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs relative flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center mb-3">
                    {s.step}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">{s.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
                {idx < 5 && (
                  <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-slate-400">
                    <ChevronRight className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MIS Theory & Significance Section ─────────────────── */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                MIS Academic Foundation
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-4 mb-4">
                The Role of GDSS in Management Information Systems
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                In classical Management Information Systems (MIS), transaction processing systems (TPS) and management
                reporting provide structured operational metrics. However, project selection decisions are inherently
                <strong> semi-structured</strong>: they require balancing qualitative human expertise with quantitative
                financial models.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300 mb-8">
                <div className="flex items-start gap-2.5">
                  <Cpu className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Model Subsystem:</strong> Evaluates trade-offs using Multi-Criteria Decision Analysis (WSM).
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Database className="h-4 w-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Data Subsystem:</strong> Stores relational records of projects, criteria weights, and evaluations.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Workflow className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Dialogue Subsystem:</strong> Interactive graphical dashboards translating numbers into strategy.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Users className="h-4 w-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Group Subsystem:</strong> Prevents loud-voice bias and reveals consensus vs contention.
                  </span>
                </div>
              </div>
              <Link
                href="/theory"
                className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
              >
                <span>Read Full MIS Theoretical Dossier & Viva Guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer className="mt-auto py-8 bg-slate-900 text-slate-400 text-xs border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-indigo-400" />
            <span className="font-bold text-white">DECISIONHUB</span>
            <span className="text-slate-500">· Group Decision Support System</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="hover:text-white transition">
              Dashboard
            </Link>
            <Link href="/projects" className="hover:text-white transition">
              Projects
            </Link>
            <Link href="/analytics" className="hover:text-white transition">
              Analytics
            </Link>
            <Link href="/report" className="hover:text-white transition">
              Reports
            </Link>
            <Link href="/theory" className="hover:text-white transition">
              MIS Viva Prep
            </Link>
          </div>
          <div>B.Tech Management Information Systems (MIS) Academic Capstone</div>
        </div>
      </footer>
    </div>
  );
}
