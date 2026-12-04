import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  MapPin, 
  XCircle, 
  Eye, 
  Check 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import RiskBadge from '../../components/common/RiskBadge';
import ReportDetailModal from '../../components/common/ReportDetailModal';
import RoadImage from '../../components/common/RoadImage';

export default function ResolutionReview() {
  const { reports, changeReportStatus, role, switchRole } = useApp();
  const [selectedReport, setSelectedReport] = useState(null);

  // Keep role state synchronized with authority route
  useEffect(() => {
    if (role !== 'authority') {
      switchRole('authority');
    }
  }, [role, switchRole]);

  const awaitingSignoff = reports.filter(
    (r) => r.status === 'Awaiting Community Validation'
  );

  const recentlyResolved = reports.filter(
    (r) => r.status === 'Resolved and Verified'
  );

  const handleApprove = (reportId) => {
    changeReportStatus(
      reportId,
      'Resolved and Verified',
      'Municipal Inspection Officer certified photographic evidence. Resolution loop formally closed.'
    );
  };

  const handleSendBack = (reportId) => {
    changeReportStatus(
      reportId,
      'Work in Progress',
      'Inspection officer requested additional asphalt compaction and edge leveling. Returned to contractor.'
    );
  };

  return (
    <div className="w-full space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DCE4E1]">
        <div className="space-y-2 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#047857] uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
            <span>Contractor Compliance & Verification</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight">
            Resolution Review & Sign-Off
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Audit before & after photographic evidence, certify repairs against municipal engineering standards, and release completed work orders.
          </p>
        </div>

        <div className="flex items-center gap-3 text-base text-[#475569] bg-white px-5 py-3 rounded-2xl border border-[#DCE4E1] shadow-subtle self-start md:self-auto shrink-0">
          <span>Pending Inspection:</span>
          <span className="text-[#047857] font-bold font-mono text-lg">{awaitingSignoff.length} Work Orders</span>
        </div>
      </div>

      {/* Review Queue */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
            Awaiting Municipal Inspection ({awaitingSignoff.length})
          </h2>
          <span className="text-xs sm:text-sm text-[#475569] font-medium">
            Dual photographic audit required
          </span>
        </div>

        {awaitingSignoff.length === 0 ? (
          <div className="bg-white border border-[#DCE4E1] rounded-2xl p-12 text-center space-y-3 shadow-subtle">
            <CheckCircle2 className="w-12 h-12 text-[#047857] mx-auto" />
            <h3 className="text-xl font-bold text-[#0F172A]">
              No Pending Contractor Sign-Offs
            </h3>
            <p className="text-sm sm:text-base text-[#475569] max-w-md mx-auto">
              All contractor completion reports have been reviewed and approved.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {awaitingSignoff.map((report) => (
              <div
                key={report.id}
                className="bg-white border border-[#DCE4E1] hover:border-slate-300 rounded-2xl p-6 sm:p-7 space-y-5 shadow-subtle"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#047857] bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      {report.id}
                    </span>
                    <StatusBadge status={report.status} size="sm" />
                  </div>
                  <RiskBadge score={report.riskScore} level={report.priorityLevel} size="sm" />
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] leading-snug mb-1.5">
                    {report.title}
                  </h3>
                  <p className="text-sm text-[#475569] flex items-center gap-2 font-medium">
                    <MapPin className="w-4 h-4 text-[#047857] shrink-0" />
                    <span>{report.locationName}</span>
                  </p>
                </div>

                {/* Before / After Evidence Comparison */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-[#475569] block uppercase tracking-wider">
                      Initial Defect Evidence
                    </span>
                    <RoadImage
                      src={report.imageUrl}
                      alt="Initial defect"
                      categoryId={report.categoryId}
                      aspectRatio="aspect-video"
                      containerClassName="w-full h-36 rounded-xl border border-[#DCE4E1]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-[#047857] block uppercase tracking-wider">
                      Contractor Repair Evidence
                    </span>
                    <RoadImage
                      src={report.resolutionImageUrl || report.imageUrl}
                      alt="Completed repair"
                      categoryId={report.categoryId}
                      isResolved={true}
                      aspectRatio="aspect-video"
                      containerClassName="w-full h-36 rounded-xl border border-emerald-300"
                    />
                  </div>
                </div>

                {/* Contractor Notes */}
                <div className="p-4 bg-[#F8FAFC] rounded-xl border border-[#DCE4E1] text-sm space-y-2">
                  <div className="flex items-center justify-between text-xs sm:text-sm text-[#475569]">
                    <span className="font-semibold text-[#0F172A]">Contractor: {report.assignedContractor || 'City Crew 4'}</span>
                    <span className="text-[#047857] font-semibold">{report.communityConfirmations} Citizen Confirmations</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed italic">
                    "{report.resolutionNote || 'Repair completed according to municipal IRC specifications. Asphalt compacted and sealed.'}"
                  </p>
                </div>

                {/* Officer Actions */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#DCE4E1]">
                  <button
                    onClick={() => setSelectedReport(report)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#475569] hover:text-[#0F172A] px-3 py-2 rounded-xl hover:bg-[#F1F5F4] transition-colors cursor-pointer"
                  >
                    <Eye className="w-4.5 h-4.5 text-[#475569]" />
                    <span>Full Audit Dossier</span>
                  </button>

                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => handleSendBack(report.id)}
                      className="px-4 py-2.5 rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#B91C1C] text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Rework Required</span>
                    </button>
                    <button
                      onClick={() => handleApprove(report.id)}
                      className="px-4 py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-sm font-bold transition-all flex items-center gap-2 shadow-sm cursor-pointer"
                    >
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      <span>Approve & Sign Off</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recently Resolved List */}
      <div className="space-y-4 pt-6 border-t border-[#DCE4E1]">
        <h3 className="text-base font-bold text-[#0F172A]">
          Recently Closed Municipal Work Orders ({recentlyResolved.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentlyResolved.slice(0, 3).map((r) => (
            <div
              key={r.id}
              onClick={() => setSelectedReport(r)}
              className="p-5 rounded-2xl bg-white border border-[#DCE4E1] hover:border-slate-300 transition-colors cursor-pointer text-sm space-y-2.5 shadow-subtle"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[#047857] font-semibold text-sm">{r.id}</span>
                <StatusBadge status={r.status} size="sm" />
              </div>
              <p className="font-bold text-[#0F172A] text-base truncate">{r.title}</p>
              <p className="text-xs sm:text-sm text-[#475569] truncate flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#047857] shrink-0" />
                <span>{r.locationName}</span>
              </p>
            </div>
          ))}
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
