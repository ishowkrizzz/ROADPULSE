import React, { useState } from 'react';
import { 
  ThumbsUp, 
  MapPin
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import RiskBadge from '../../components/common/RiskBadge';
import ReportDetailModal from '../../components/common/ReportDetailModal';
import RoadImage from '../../components/common/RoadImage';

export default function CommunityVerification() {
  const { reports, verifyIssue, userVotes } = useApp();
  const [selectedReport, setSelectedReport] = useState(null);

  const openIssuesNeedingEndorsement = reports.filter(
    (r) => r.status === 'Reported' || r.status === 'Under Verification'
  );

  return (
    <div className="w-full space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DCE4E1]">
        <div className="space-y-2 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#047857] uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
            <span>Civic Governance & Community Audit</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight">
            Community Road Verification
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Democratic verification prevents false reporting, accelerates urgent repairs, and ensures municipal work orders are certified before closure.
          </p>
        </div>

        <div className="flex items-center gap-3 text-base text-[#475569] bg-white px-5 py-3 rounded-2xl border border-[#DCE4E1] shadow-subtle self-start md:self-auto shrink-0">
          <span>Pending Verification:</span>
          <span className="text-[#047857] font-bold font-mono text-lg">{openIssuesNeedingEndorsement.length} Tickets</span>
        </div>
      </div>

      {/* Open Hazards Needing Endorsement Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
            Endorse Open Hazards
          </h2>
          <span className="px-3 py-0.5 rounded-full text-xs sm:text-sm font-mono bg-emerald-50 text-[#047857] border border-emerald-200">
            {openIssuesNeedingEndorsement.length}
          </span>
        </div>

        <p className="text-sm sm:text-base text-[#475569] bg-white p-5 rounded-2xl border border-[#DCE4E1] shadow-subtle leading-relaxed">
          Multiple citizen endorsements validate hazard priority and automatically elevate tickets to municipal dispatch queues.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {openIssuesNeedingEndorsement.map((report) => {
            const hasVoted = !!userVotes[report.id];
            return (
              <div
                key={report.id}
                className="bg-white border border-[#DCE4E1] hover:border-slate-300 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-5 transition-all shadow-subtle"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#047857] bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      {report.id}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <StatusBadge status={report.status} size="sm" />
                      <RiskBadge score={report.riskScore} level={report.priorityLevel} size="sm" />
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-100 border border-[#DCE4E1] shrink-0">
                      <RoadImage
                        src={report.imageUrl}
                        alt={report.title}
                        categoryId={report.categoryId}
                        aspectRatio="aspect-square"
                        containerClassName="w-full h-full"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                        {report.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#475569] line-clamp-2 leading-relaxed">
                        {report.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-[#1E293B] pt-3 border-t border-[#DCE4E1] font-medium">
                    <MapPin className="w-4 h-4 text-[#047857] shrink-0" />
                    <span className="truncate">{report.locationName}</span>
                  </div>
                </div>

                {/* Actions Bar */}
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#DCE4E1]">
                  <button
                    onClick={() => setSelectedReport(report)}
                    className="text-sm font-semibold text-[#475569] hover:text-[#0F172A] transition-colors cursor-pointer"
                  >
                    View Full Dossier &rarr;
                  </button>

                  <button
                    onClick={() => verifyIssue(report.id)}
                    disabled={hasVoted}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                      hasVoted
                        ? 'bg-emerald-50 text-[#047857] border border-emerald-200 cursor-default'
                        : 'bg-[#047857] hover:bg-[#065F46] text-white shadow-sm'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    {hasVoted ? 'Endorsed by You' : `Endorse Hazard (${report.communityConfirmations})`}
                  </button>
                </div>
              </div>
            );
          })}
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
