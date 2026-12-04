import React, { useState, useEffect } from 'react';
import { 
  Wrench, 
  Search, 
  Eye,
  MapPin
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ISSUE_CATEGORIES } from '../../utils/constants';
import StatusBadge from '../../components/common/StatusBadge';
import RiskBadge from '../../components/common/RiskBadge';
import ReportDetailModal from '../../components/common/ReportDetailModal';

export default function TriageWorkflow() {
  const { reports, changeReportStatus, role, switchRole } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedPriority, setSelectedPriority] = useState('ALL');
  const [selectedReport, setSelectedReport] = useState(null);

  // Keep role state synchronized with authority route
  useEffect(() => {
    if (role !== 'authority') {
      switchRole('authority');
    }
  }, [role, switchRole]);

  const filtered = reports.filter((r) => {
    const matchesSearch =
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.locationName.toLowerCase().includes(search.toLowerCase()) ||
      (r.assignedDepartment && r.assignedDepartment.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'ALL' || r.categoryId === selectedCategory;

    const matchesPriority =
      selectedPriority === 'ALL' || r.priorityLevel === selectedPriority;

    return matchesSearch && matchesCategory && matchesPriority;
  });

  const handleQuickAssign = (reportId) => {
    changeReportStatus(
      reportId,
      'Work in Progress',
      'Contractor dispatched to location. Crews equipped with asphalt patching machinery.'
    );
  };

  return (
    <div className="w-full space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DCE4E1]">
        <div className="space-y-2 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#047857] uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
            <span>Municipal Dispatch · Operations Work Orders</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight">
            Incident Triage & Work Orders
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Evaluate incoming road hazards, route work orders to authorized municipal contractors, and monitor SLA compliance.
          </p>
        </div>

        <div className="flex items-center gap-3 text-base text-[#475569] bg-white px-5 py-3 rounded-2xl border border-[#DCE4E1] shadow-subtle shrink-0">
          <span>Active Queue:</span>
          <span className="text-[#047857] font-mono font-bold text-lg">{filtered.length} Work Orders</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#DCE4E1] rounded-2xl p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-subtle">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by ticket ID, street location, or department..."
            className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl pl-12 pr-4 py-3.5 text-base text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#047857] focus:bg-white transition-colors"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-4 py-3.5 text-sm sm:text-base text-[#0F172A] focus:outline-none focus:border-[#047857] focus:bg-white cursor-pointer"
          >
            <option value="ALL">All Categories</option>
            {ISSUE_CATEGORIES.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-4 py-3.5 text-sm sm:text-base text-[#0F172A] focus:outline-none focus:border-[#047857] focus:bg-white cursor-pointer"
          >
            <option value="ALL">All Priorities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Triage Table */}
      <div className="bg-white border border-[#DCE4E1] rounded-2xl overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F1F5F4] border-b border-[#DCE4E1] text-[#475569] text-xs sm:text-sm font-bold uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6 font-mono">Ticket</th>
                <th className="py-4 px-6">Hazard Description</th>
                <th className="py-4 px-6">Risk & Priority</th>
                <th className="py-4 px-6">Assigned Department</th>
                <th className="py-4 px-6">Lifecycle Status</th>
                <th className="py-4 px-6">SLA Target</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE4E1] text-[15px]">
              {filtered.map((report) => (
                <tr
                  key={report.id}
                  onClick={() => setSelectedReport(report)}
                  className="hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
                >
                  <td className="py-5 px-6 font-mono font-bold text-[#047857] whitespace-nowrap text-sm">
                    {report.id}
                  </td>
                  <td className="py-5 px-6 max-w-md">
                    <p className="font-bold text-[#0F172A] group-hover:text-[#047857] transition-colors line-clamp-1 text-base">
                      {report.title}
                    </p>
                    <p className="text-xs sm:text-sm text-[#475569] line-clamp-1 mt-1 flex items-center gap-1.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#047857] shrink-0" />
                      <span>{report.locationName}</span>
                    </p>
                  </td>
                  <td className="py-5 px-6 whitespace-nowrap">
                    <RiskBadge score={report.riskScore} level={report.priorityLevel} size="sm" />
                  </td>
                  <td className="py-5 px-6 text-[#475569] whitespace-nowrap">
                    <span className="font-semibold text-[#0F172A] block text-sm sm:text-base">{report.assignedDepartment}</span>
                    <span className="text-xs text-[#475569]">{report.assignedContractor || 'City Crew 4'}</span>
                  </td>
                  <td className="py-5 px-6 whitespace-nowrap">
                    <StatusBadge status={report.status} size="sm" />
                  </td>
                  <td className="py-5 px-6 font-mono text-[#0F172A] whitespace-nowrap text-sm font-semibold">
                    {report.slaTargetHours}h Target
                  </td>
                  <td className="py-5 px-6 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2.5" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => setSelectedReport(report)}
                        className="p-2.5 rounded-xl bg-[#F1F5F4] hover:bg-[#E2E8F0] text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] transition-colors cursor-pointer"
                        title="View Full Ticket Details"
                      >
                        <Eye className="w-4.5 h-4.5" />
                      </button>

                      {report.status !== 'Resolved and Verified' && (
                        <button
                          onClick={() => handleQuickAssign(report.id)}
                          className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#047857] text-xs sm:text-sm font-bold border border-emerald-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                        >
                          <Wrench className="w-4 h-4" />
                          <span>Dispatch</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedReport && (
        <ReportDetailModal
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
        />
      )}
    </div>
  );
}
