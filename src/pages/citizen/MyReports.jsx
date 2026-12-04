import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  ThumbsUp, 
  Plus
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import RiskBadge from '../../components/common/RiskBadge';
import ReportDetailModal from '../../components/common/ReportDetailModal';
import RoadImage from '../../components/common/RoadImage';

export default function MyReports() {
  const { reports } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedReport, setSelectedReport] = useState(null);

  // Filter reports
  const filteredReports = reports.filter((r) => {
    const matchesSearch =
      r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.locationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.categoryName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'ACTIVE' && r.status !== 'Resolved and Verified') ||
      (statusFilter === 'RESOLVED' && r.status === 'Resolved and Verified') ||
      r.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="w-full space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#DCE4E1]">
        <div className="space-y-2 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#047857] uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
            <span>Citizen Audit & Incident History</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight">
            Incident Submissions & Audit Trail
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Monitor real-time municipal triage status, assigned contractor crews, and community verification votes.
          </p>
        </div>

        <Link
          to="/report"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-base font-semibold shadow-sm transition-all self-start sm:self-auto shrink-0"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          <span>New Incident Report</span>
        </Link>
      </div>

      {/* Search & Status Filter Bar */}
      <div className="bg-white border border-[#DCE4E1] rounded-2xl p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-subtle">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ticket ID (e.g. RP-2025-0101), landmark, or keyword..."
            className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl pl-12 pr-4 py-3.5 text-base text-[#0F172A] focus:outline-none focus:border-[#047857] focus:bg-white placeholder:text-slate-400 transition-colors"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1 md:pb-0">
          {[
            { id: 'ALL', label: 'All Reports' },
            { id: 'ACTIVE', label: 'Active Pipeline' },
            { id: 'RESOLVED', label: 'Loop Closed' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-emerald-50 text-[#047857] border border-emerald-200 font-bold'
                  : 'bg-[#F1F5F4] text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reports List */}
      {filteredReports.length === 0 ? (
        <div className="bg-white border border-[#DCE4E1] rounded-2xl p-12 text-center space-y-3 shadow-subtle">
          <div className="w-12 h-12 rounded-xl bg-[#F1F5F4] flex items-center justify-center mx-auto text-[#475569]">
            <Filter className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#0F172A]">
            No incident reports match your filter
          </h3>
          <p className="text-sm text-[#475569] max-w-sm mx-auto">
            Try adjusting your search query or reset the filter to view all active community reports.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('ALL');
            }}
            className="px-4 py-2 rounded-xl bg-[#F1F5F4] hover:bg-[#E2E8F0] text-[#047857] text-sm font-semibold border border-[#CBD5E1] transition-colors cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredReports.map((report) => (
            <div
              key={report.id}
              onClick={() => setSelectedReport(report)}
              className="bg-white hover:bg-[#F8FAFC] border border-[#DCE4E1] hover:border-slate-300 rounded-2xl p-6 sm:p-7 transition-all cursor-pointer group flex flex-col justify-between shadow-subtle space-y-4"
            >
              <div className="space-y-4">
                {/* Top Meta */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#047857] bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      {report.id}
                    </span>
                    <span className="text-xs sm:text-sm text-[#475569] font-medium">
                      &bull; {report.categoryName}
                    </span>
                  </div>
                  <StatusBadge status={report.status} size="sm" />
                </div>

                {/* Title & Preview Image */}
                <div className="flex gap-4 items-start">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-100 border border-[#DCE4E1] shrink-0">
                    <RoadImage
                      src={report.resolutionImageUrl || report.imageUrl}
                      alt={report.title}
                      categoryId={report.categoryId}
                      isResolved={report.isResolved}
                      aspectRatio="aspect-square"
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] group-hover:text-[#047857] transition-colors line-clamp-1">
                      {report.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] line-clamp-2 leading-relaxed">
                      {report.description}
                    </p>
                  </div>
                </div>

                {/* Location & Risk Level */}
                <div className="flex items-center justify-between text-sm pt-3 border-t border-[#DCE4E1]">
                  <div className="flex items-center gap-2 text-[#1E293B] font-medium truncate max-w-[280px]">
                    <MapPin className="w-4 h-4 text-[#047857] shrink-0" />
                    <span className="truncate">{report.locationName}</span>
                  </div>
                  <RiskBadge score={report.riskScore} level={report.priorityLevel} size="sm" />
                </div>
              </div>

              {/* Bottom Footer Meta */}
              <div className="flex items-center justify-between pt-4 border-t border-[#DCE4E1] text-sm text-[#475569]">
                <span className="flex items-center gap-2 font-mono text-xs sm:text-sm text-[#475569]">
                  <Calendar className="w-4 h-4 text-[#047857]" />
                  {new Date(report.reportedAt).toLocaleDateString()}
                </span>

                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-[#047857] text-xs sm:text-sm font-semibold">
                    <ThumbsUp className="w-4 h-4 text-[#047857]" />
                    {report.communityConfirmations} validations
                  </span>
                  <span className="text-[#047857] font-bold flex items-center group-hover:translate-x-1.5 transition-transform text-xs sm:text-sm uppercase tracking-wider">
                    Inspect &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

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
