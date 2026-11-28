'use client';

// ============================================================
// DECISIONHUB - Criteria & Weights Management
// Configure multi-criteria parameters, weights, and preference scales
// ============================================================

import React, { useState } from 'react';
import {
  Sliders,
  Plus,
  RotateCcw,
  Scale,
  CheckCircle2,
  AlertTriangle,
  Info,
  Edit,
  Trash2,
  HelpCircle,
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useGDSS } from '@/lib/store';
import { DecisionCriterion } from '@/types';
import { Card, CardHeader } from '@/components/ui/Cards';
import { Modal, ConfirmModal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';

const PIE_COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

export default function CriteriaPage() {
  const { state, dispatch } = useGDSS();
  const { toast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCriterion, setEditingCriterion] = useState<DecisionCriterion | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<DecisionCriterion>>({
    name: '',
    description: '',
    weight: 15,
    isBenefit: true,
    category: 'strategic',
    scoringScale: '1 = Very Poor, 5 = Acceptable, 10 = Outstanding',
    examples: 'Evaluation based on strategic corporate alignment.',
  });

  const totalWeight = state.criteria.reduce((sum, c) => sum + (c.weight > 0 ? c.weight : 0), 0);
  const isValid100 = totalWeight === 100;

  const handleWeightChange = (id: string, newWeight: number) => {
    const crit = state.criteria.find((c) => c.id === id);
    if (!crit) return;
    dispatch({
      type: 'UPDATE_CRITERION',
      criterion: { ...crit, weight: Math.max(0, Math.min(100, newWeight)) },
    });
  };

  const handleNormalize = () => {
    dispatch({ type: 'NORMALIZE_WEIGHTS' });
    toast('Criteria weights proportionally normalized to 100%', 'success');
  };

  const handleRestoreDefaults = () => {
    if (confirm('Restore default 6 criteria with standard weights?')) {
      dispatch({ type: 'RESTORE_DEFAULT_CRITERIA' });
      toast('Default criteria restored', 'info');
    }
  };

  const handleOpenAdd = () => {
    setEditingCriterion(null);
    setFormData({
      name: '',
      description: '',
      weight: 15,
      isBenefit: true,
      category: 'strategic',
      scoringScale: '1 = Very Poor, 5 = Acceptable, 10 = Outstanding',
      examples: 'Key performance indicators for this criterion.',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (crit: DecisionCriterion) => {
    setEditingCriterion(crit);
    setFormData({ ...crit });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) {
      toast('Criterion name is required', 'error');
      return;
    }

    if (editingCriterion) {
      const updated: DecisionCriterion = {
        ...editingCriterion,
        name: formData.name || editingCriterion.name,
        description: formData.description || editingCriterion.description,
        weight: formData.weight !== undefined ? formData.weight : editingCriterion.weight,
        isBenefit: formData.isBenefit !== undefined ? formData.isBenefit : editingCriterion.isBenefit,
        category: formData.category || editingCriterion.category,
        scoringScale: formData.scoringScale || editingCriterion.scoringScale,
        examples: formData.examples || editingCriterion.examples,
      };
      dispatch({ type: 'UPDATE_CRITERION', criterion: updated });
      toast(`Criterion "${updated.name}" updated`, 'success');
    } else {
      const created: DecisionCriterion = {
        id: `c-${Date.now()}`,
        name: formData.name || 'New Criterion',
        description: formData.description || '',
        weight: formData.weight !== undefined ? formData.weight : 15,
        isBenefit: formData.isBenefit !== undefined ? formData.isBenefit : true,
        category: formData.category || 'strategic',
        scoringScale: formData.scoringScale || '1 = Poor, 10 = Outstanding',
        examples: formData.examples || '',
      };
      dispatch({ type: 'ADD_CRITERION', criterion: created });
      toast(`Criterion "${created.name}" created`, 'success');
    }

    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTargetId) return;
    if (state.criteria.length <= 1) {
      toast('Cannot delete the last remaining criterion.', 'warning');
      return;
    }
    dispatch({ type: 'DELETE_CRITERION', criterionId: deleteTargetId });
    toast('Criterion deleted', 'info');
    setDeleteTargetId(null);
  };

  const chartData = state.criteria.map((c) => ({
    name: c.name,
    value: c.weight,
  }));

  return (
    <div className="space-y-6">
      {/* ── Page Header ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Criteria & Weights Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Define multi-criteria evaluation dimensions and assign relative preference weights
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRestoreDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restore Defaults</span>
          </button>
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition"
          >
            <Plus className="h-4 w-4" />
            <span>Add Criterion</span>
          </button>
        </div>
      </div>

      {/* ── Weight Validation Banner ────────────────────────── */}
      <div
        className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs ${
          isValid100
            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
            : 'bg-rose-50/80 border-rose-200 text-rose-900'
        }`}
      >
        <div className="flex items-center gap-3">
          {isValid100 ? (
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 flex-shrink-0">
              <AlertTriangle className="h-5 w-5" />
            </div>
          )}
          <div>
            <h3 className="text-xs font-bold">
              {isValid100
                ? 'Weights Perfectly Calibrated (Total: 100%)'
                : `Weight Inconsistency Detected (Current Total: ${totalWeight}%)`}
            </h3>
            <p className="text-[11px] opacity-90 mt-0.5">
              {isValid100
                ? 'The Weighted Sum Model will calculate exact normalized project scores.'
                : 'Criteria weights must total exactly 100% for mathematical consistency in ranking.'}
            </p>
          </div>
        </div>

        {!isValid100 && (
          <button
            onClick={handleNormalize}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition flex-shrink-0"
          >
            Normalize Weights to 100%
          </button>
        )}
      </div>

      {/* ── Main Layout: Criteria Cards & Weight Summary ────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Criteria List & Sliders */}
        <div className="lg:col-span-2 space-y-4">
          {state.criteria.map((criterion, idx) => {
            const color = PIE_COLORS[idx % PIE_COLORS.length];
            return (
              <div
                key={criterion.id}
                className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-xs transition hover:border-slate-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 leading-tight">
                        {criterion.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                          {criterion.category}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                            criterion.isBenefit
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {criterion.isBenefit ? 'Benefit Criterion' : 'Cost Criterion (Preference Scale)'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <span className="text-xl font-black text-slate-900 font-mono">
                        {criterion.weight}%
                      </span>
                    </div>
                    <div className="flex items-center pl-2 border-l border-slate-100">
                      <button
                        onClick={() => handleOpenEdit(criterion)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-amber-600 hover:bg-amber-50"
                        title="Edit Criterion"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(criterion.id)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        title="Delete Criterion"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  {criterion.description}
                </p>

                {/* Weight adjustment slider */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-4">
                  <span className="text-[11px] font-semibold text-slate-500">Weight:</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={criterion.weight}
                    onChange={(e) => handleWeightChange(criterion.id, Number(e.target.value))}
                    className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={criterion.weight}
                    onChange={(e) => handleWeightChange(criterion.id, Number(e.target.value))}
                    className="w-16 px-2 py-1 text-center font-mono font-bold text-xs rounded border border-slate-200 text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Col: Weight Distribution & Methodological Guide */}
        <div className="space-y-6">
          {/* Donut Chart Card */}
          <Card>
            <CardHeader
              title="Weight Allocation"
              subtitle={`Total: ${totalWeight}% (${isValid100 ? 'Balanced' : 'Unbalanced'})`}
            />
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {chartData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: number) => [`${val}%`, 'Assigned Weight']}
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-600">Active Criteria:</span>
              <span className="text-indigo-600 font-bold">{state.criteria.length} Dimensions</span>
            </div>
          </Card>

          {/* Educational Note: Benefit vs Cost */}
          <div className="bg-slate-900 text-white rounded-xl p-5 shadow-xs space-y-3 text-xs">
            <div className="flex items-center gap-2 text-cyan-400 font-bold">
              <HelpCircle className="h-4 w-4" />
              <span>Benefit vs. Cost Criteria Explained</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              In standard Multi-Criteria Decision Analysis (MCDA):
            </p>
            <div className="space-y-2 text-[11px] text-slate-300">
              <div className="p-2.5 rounded bg-slate-800/80 border border-slate-700">
                <strong className="text-emerald-400 block mb-0.5">Benefit Criterion</strong>
                A higher raw value is inherently preferable. (e.g. Expected ROI, Strategic Fit).
              </div>
              <div className="p-2.5 rounded bg-slate-800/80 border border-slate-700">
                <strong className="text-amber-400 block mb-0.5">Cost Criterion (Preference Scale)</strong>
                A lower raw numerical value is normally desired (e.g., lower project cost or lower risk).
                However, to maintain mathematical monotonicity without double-inversion, this system enforces a
                <strong> 1 to 10 preference scale</strong> where <strong>10 is always most desirable</strong>.
                For Cost Efficiency, 10 = maximum capital prudence; for Risk Management, 10 = lowest hazard profile.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Add / Edit Criterion Modal ──────────────────────── */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCriterion ? 'Edit Criterion' : 'Add Evaluation Criterion'}
        subtitle="Define decision attribute, weight, and directional preference"
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
              Criterion Name *
            </label>
            <input
              type="text"
              required
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Technical Scalability"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                Weight % (0-100)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={formData.weight || 0}
                onChange={(e) => setFormData({ ...formData, weight: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                Category
              </label>
              <select
                value={formData.category || 'strategic'}
                onChange={(e: any) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              >
                <option value="strategic">Strategic</option>
                <option value="financial">Financial</option>
                <option value="feasibility">Feasibility</option>
                <option value="impact">Impact</option>
                <option value="risk">Risk</option>
                <option value="governance">Governance</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
              Directional Preference
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label
                className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer text-xs ${
                  formData.isBenefit
                    ? 'border-indigo-400 bg-indigo-50/50 font-bold text-indigo-900'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                <input
                  type="radio"
                  name="critType"
                  checked={formData.isBenefit === true}
                  onChange={() => setFormData({ ...formData, isBenefit: true })}
                />
                <span>Benefit (Higher is better)</span>
              </label>
              <label
                className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer text-xs ${
                  !formData.isBenefit
                    ? 'border-amber-400 bg-amber-50/50 font-bold text-amber-900'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                <input
                  type="radio"
                  name="critType"
                  checked={formData.isBenefit === false}
                  onChange={() => setFormData({ ...formData, isBenefit: false })}
                />
                <span>Cost (Preference scale)</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
              Scoring Scale Explanation
            </label>
            <input
              type="text"
              value={formData.scoringScale || ''}
              onChange={(e) => setFormData({ ...formData, scoringScale: e.target.value })}
              placeholder="1 = Low, 5 = Moderate, 10 = High"
              className="w-full px-3 py-2 rounded-lg border border-slate-200"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold"
            >
              {editingCriterion ? 'Save Changes' : 'Create Criterion'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleDelete}
        title="Delete Criterion"
        message="Are you sure you want to delete this criterion? All stakeholder evaluations recorded against this criterion will be removed from rankings."
        confirmText="Delete Criterion"
        isDanger={true}
      />
    </div>
  );
}
