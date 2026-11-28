'use client';

// ============================================================
// DECISIONHUB - Project Alternatives Management
// Comprehensive catalog of proposed initiatives with full MIS attributes
// ============================================================

import React, { useState, useMemo } from 'react';
import {
  Briefcase,
  Plus,
  Search,
  Filter,
  ArrowUpDown,
  Edit,
  Trash2,
  Eye,
  DollarSign,
  TrendingUp,
  Clock,
  Shield,
  Award,
  Layers,
  Building,
  User,
} from 'lucide-react';
import { useGDSS } from '@/lib/store';
import { ProjectAlternative, RiskLevel, BusinessImpact, ProjectStatus } from '@/types';
import { Card, CardHeader } from '@/components/ui/Cards';
import { RiskBadge, ImpactBadge, StatusBadge } from '@/components/ui/Badges';
import { Modal, ConfirmModal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';

export default function ProjectsPage() {
  const { state, dispatch, currentStakeholder } = useGDSS();
  const { toast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState<string>('all');
  const [filterImpact, setFilterImpact] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'budget' | 'roi' | 'strategic'>('roi');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Modal states
  const [selectedProject, setSelectedProject] = useState<ProjectAlternative | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectAlternative | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<ProjectAlternative>>({
    name: '',
    projectId: `PRJ-00${state.projects.length + 1}`,
    description: '',
    businessObjective: '',
    budget: 1000000,
    roi: 150,
    durationMonths: 12,
    expectedImpact: 'high',
    feasibilityScore: 8,
    riskLevel: 'medium',
    strategicAlignment: 8,
    owner: 'Arjun Sharma',
    department: 'Digital Solutions',
    status: 'under_review',
    tags: ['Strategic', 'FY26'],
  });

  // Filter & sort logic
  const filteredProjects = useMemo(() => {
    return state.projects
      .filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.projectId.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesRisk = filterRisk === 'all' || p.riskLevel === filterRisk;
        const matchesImpact = filterImpact === 'all' || p.expectedImpact === filterImpact;

        return matchesSearch && matchesRisk && matchesImpact;
      })
      .sort((a, b) => {
        let valA: number | string = 0;
        let valB: number | string = 0;
        if (sortBy === 'name') {
          valA = a.name;
          valB = b.name;
        } else if (sortBy === 'budget') {
          valA = a.budget;
          valB = b.budget;
        } else if (sortBy === 'roi') {
          valA = a.roi;
          valB = b.roi;
        } else if (sortBy === 'strategic') {
          valA = a.strategicAlignment;
          valB = b.strategicAlignment;
        }
        if (sortOrder === 'asc') return valA > valB ? 1 : -1;
        return valA < valB ? 1 : -1;
      });
  }, [state.projects, searchTerm, filterRisk, filterImpact, sortBy, sortOrder]);

  const handleOpenAdd = () => {
    setEditingProject(null);
    setFormData({
      name: '',
      projectId: `PRJ-00${state.projects.length + 1}`,
      description: '',
      businessObjective: '',
      budget: 1200000,
      roi: 160,
      durationMonths: 12,
      expectedImpact: 'high',
      feasibilityScore: 8,
      riskLevel: 'medium',
      strategicAlignment: 8,
      owner: currentStakeholder?.name || 'Project Owner',
      department: 'Corporate IT',
      status: 'under_review',
      tags: ['Transformation'],
    });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (p: ProjectAlternative) => {
    setEditingProject(p);
    setFormData({ ...p });
    setIsFormOpen(true);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) {
      toast('Project Name is required', 'error');
      return;
    }

    if (editingProject) {
      const updated: ProjectAlternative = {
        ...editingProject,
        ...(formData as ProjectAlternative),
        id: editingProject.id,
      };
      dispatch({ type: 'UPDATE_PROJECT', project: updated });
      toast(`Project "${updated.name}" updated successfully`, 'success');
    } else {
      const created: ProjectAlternative = {
        name: formData.name || 'New Project',
        projectId: formData.projectId || `PRJ-00${state.projects.length + 1}`,
        description: formData.description || '',
        businessObjective: formData.businessObjective || '',
        budget: formData.budget || 1000000,
        roi: formData.roi || 100,
        durationMonths: formData.durationMonths || 12,
        expectedImpact: formData.expectedImpact || 'high',
        feasibilityScore: formData.feasibilityScore || 8,
        riskLevel: formData.riskLevel || 'medium',
        strategicAlignment: formData.strategicAlignment || 8,
        owner: formData.owner || 'Project Lead',
        department: formData.department || 'Corporate IT',
        status: formData.status || 'under_review',
        tags: formData.tags || ['Strategic'],
        id: `p-${Date.now()}`,
      };
      dispatch({ type: 'ADD_PROJECT', project: created });
      toast(`New project "${created.name}" added to candidate pool`, 'success');
    }

    setIsFormOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTargetId) return;
    dispatch({ type: 'DELETE_PROJECT', projectId: deleteTargetId });
    toast('Project alternative deleted', 'info');
    setDeleteTargetId(null);
  };

  return (
    <div className="space-y-6">
      {/* ── Page Header ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Project Alternatives
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage, inspect, and prioritize competing candidate initiatives ({state.projects.length} available)
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition"
        >
          <Plus className="h-4 w-4" />
          <span>Add Project Alternative</span>
        </button>
      </div>

      {/* ── Filters & Search Bar ────────────────────────────── */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col md:flex-row items-center gap-4">
          {/* Search box */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by project name, ID, objective, or owner..."
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          {/* Risk Filter */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-semibold text-slate-500">Risk:</span>
            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="all">All Risks</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          {/* Impact Filter */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-semibold text-slate-500">Impact:</span>
            <select
              value={filterImpact}
              onChange={(e) => setFilterImpact(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="all">All Impacts</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="very_high">Very High</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-semibold text-slate-500">Sort:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="roi">Expected ROI</option>
              <option value="budget">Estimated Budget</option>
              <option value="strategic">Strategic Fit</option>
              <option value="name">Project Name</option>
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition"
              title={`Sorting ${sortOrder.toUpperCase()}`}
            >
              <ArrowUpDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Card>

      {/* ── Projects Table / Grid ───────────────────────────── */}
      <div className="bg-white border border-slate-200/90 rounded-xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4">Code & Title</th>
                <th className="py-3.5 px-4">Department / Owner</th>
                <th className="py-3.5 px-4 text-right">Budget</th>
                <th className="py-3.5 px-4 text-right">Exp. ROI</th>
                <th className="py-3.5 px-4 text-center">Duration</th>
                <th className="py-3.5 px-4 text-center">Risk Profile</th>
                <th className="py-3.5 px-4 text-center">Impact</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProjects.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/60 transition">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100">
                        {p.projectId}
                      </span>
                      <div>
                        <button
                          onClick={() => setSelectedProject(p)}
                          className="font-bold text-slate-900 hover:text-indigo-600 text-left transition leading-tight block"
                        >
                          {p.name}
                        </button>
                        <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                          {p.businessObjective}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="text-slate-800 font-semibold leading-tight">{p.department}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{p.owner}</div>
                  </td>

                  <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                    ${(p.budget / 1000).toLocaleString()}k
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      {p.roi}%
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-center font-mono text-slate-600">
                    {p.durationMonths} mo
                  </td>

                  <td className="py-3.5 px-4 text-center">
                    <RiskBadge risk={p.riskLevel} />
                  </td>

                  <td className="py-3.5 px-4 text-center">
                    <ImpactBadge impact={p.expectedImpact} />
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setSelectedProject(p)}
                        className="p-1.5 rounded-md text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition"
                        title="View Full Dossier"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="p-1.5 rounded-md text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition"
                        title="Edit Project"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(p.id)}
                        className="p-1.5 rounded-md text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
                        title="Delete Project"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProjects.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No project alternatives match the active search and filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Project Details View Modal ──────────────────────── */}
      {selectedProject && (
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.name}
          subtitle={`Project ID: ${selectedProject.projectId} · Department: ${selectedProject.department}`}
          maxWidth="max-w-2xl"
        >
          <div className="space-y-5 text-xs">
            {/* Description & Objective */}
            <div className="space-y-3">
              <div>
                <h4 className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                  Description
                </h4>
                <p className="text-slate-600 mt-1 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                  Business Objective
                </h4>
                <p className="text-slate-600 mt-1 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                  {selectedProject.businessObjective}
                </p>
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Budget</span>
                <span className="text-sm font-bold text-slate-900 font-mono">
                  ${(selectedProject.budget / 1000).toLocaleString()}k
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Expected ROI</span>
                <span className="text-sm font-bold text-emerald-600 font-mono">
                  {selectedProject.roi}%
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Duration</span>
                <span className="text-sm font-bold text-slate-900 font-mono">
                  {selectedProject.durationMonths} Months
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Feasibility</span>
                <span className="text-sm font-bold text-indigo-600 font-mono">
                  {selectedProject.feasibilityScore}/10
                </span>
              </div>
            </div>

            {/* Qualitative Assessments */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200">
                <span className="text-slate-600 font-medium">Risk Level:</span>
                <RiskBadge risk={selectedProject.riskLevel} />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200">
                <span className="text-slate-600 font-medium">Strategic Alignment:</span>
                <span className="font-bold text-indigo-600 font-mono">{selectedProject.strategicAlignment}/10</span>
              </div>
            </div>

            {/* Tags */}
            <div className="pt-2">
              <span className="text-[11px] font-bold text-slate-700 block mb-1.5">Project Tags</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* ── Add / Edit Project Alternative Modal ────────────── */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingProject ? 'Edit Project Alternative' : 'Add Project Alternative'}
        subtitle="Specify quantitative and qualitative attributes for GDSS multi-criteria evaluation"
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                Project Name *
              </label>
              <input
                type="text"
                required
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Project Zeta: Automated Inventory Vision"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                Project ID *
              </label>
              <input
                type="text"
                required
                value={formData.projectId || ''}
                onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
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
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
              Business Objective
            </label>
            <textarea
              rows={2}
              value={formData.businessObjective || ''}
              onChange={(e) => setFormData({ ...formData, businessObjective: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Numerical attributes */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                Budget (USD)
              </label>
              <input
                type="number"
                min={0}
                step={50000}
                value={formData.budget || 0}
                onChange={(e) => setFormData({ ...formData, budget: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                Expected ROI %
              </label>
              <input
                type="number"
                min={0}
                value={formData.roi || 0}
                onChange={(e) => setFormData({ ...formData, roi: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                Duration (Mo)
              </label>
              <input
                type="number"
                min={1}
                max={60}
                value={formData.durationMonths || 12}
                onChange={(e) =>
                  setFormData({ ...formData, durationMonths: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                Feasibility (1-10)
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={formData.feasibilityScore || 8}
                onChange={(e) =>
                  setFormData({ ...formData, feasibilityScore: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          {/* Categorical select boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                Risk Level
              </label>
              <select
                value={formData.riskLevel || 'medium'}
                onChange={(e: any) => setFormData({ ...formData, riskLevel: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              >
                <option value="low">Low Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="high">High Risk</option>
                <option value="critical">Critical Risk</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                Business Impact
              </label>
              <select
                value={formData.expectedImpact || 'high'}
                onChange={(e: any) => setFormData({ ...formData, expectedImpact: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              >
                <option value="low">Low Impact</option>
                <option value="medium">Medium Impact</option>
                <option value="high">High Impact</option>
                <option value="very_high">Very High Impact</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                Strategic Alignment (1-10)
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={formData.strategicAlignment || 8}
                onChange={(e) =>
                  setFormData({ ...formData, strategicAlignment: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="px-4 py-2 rounded-lg border border-slate-200 font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-xs"
            >
              {editingProject ? 'Save Changes' : 'Add Project'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete confirmation modal */}
      <ConfirmModal
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleDelete}
        title="Delete Project Alternative"
        message="Are you sure you want to remove this project? Any evaluations assigned to it will also be deleted from the active workspace."
        confirmText="Delete Alternative"
        isDanger={true}
      />
    </div>
  );
}
