import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  MapPin, 
  CheckCircle2, 
  ThumbsUp, 
  Clock, 
  Check, 
  Copy, 
  Wrench 
} from 'lucide-react';
import StatusBadge from './StatusBadge';
import RiskBadge from './RiskBadge';
import RoadImage from './RoadImage';
import { useApp } from '../../context/AppContext';
import { ISSUE_CATEGORIES } from '../../utils/constants';

export default function ReportDetailModal({ report, onClose }) {
  const { role, verifyIssue, changeReportStatus, userVotes } = useApp();
  const [authorityNextStatus, setAuthorityNextStatus] = useState('');
  const [authorityNote, setAuthorityNote] = useState('');
  const [resolutionProofUrl, setResolutionProofUrl] = useState('');
  const [copiedCoords, setCopiedCoords] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!report) return null;

  const hasVoted = !!userVotes[report.id];
  const categoryObj = ISSUE_CATEGORIES.find(c => c.id === report.categoryId);

  const handleCopyCoords = () => {
    if (report.lat && report.lng) {
      navigator.clipboard.writeText(`${Number(report.lat).toFixed(6)}, ${Number(report.lng).toFixed(6)}`);
      setCopiedCoords(true);
      setTimeout(() => setCopiedCoords(false), 2000);
    }
  };

  const handleAuthoritySubmit = (e) => {
    e.preventDefault();
    if (!authorityNextStatus) return;
    changeReportStatus(report.id, authorityNextStatus, authorityNote, resolutionProofUrl);
    setAuthorityNextStatus('');
    setAuthorityNote('');
    setResolutionProofUrl('');
  };

  const statusProgression = [
    'Reported',
    'Under Verification',
    'Assigned',
    'Work in Progress',
    'Awaiting Community Validation',
    'Resolved and Verified'
  ];

  const currentStepIndex = statusProgression.indexOf(report.status);

  return createPortal(
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-white border border-[#DCE4E1] rounded-2xl max-w-4xl w-full my-6 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] transition-all transform duration-200"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-incident-title"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-[#DCE4E1] bg-[#F8FAFC] flex items-start justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-mono text-xs font-semibold text-[#047857] bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
                {report.id}
              </span>
              <RiskBadge score={report.riskScore} level={report.priorityLevel} size="sm" />
              <StatusBadge status={report.status} size="sm" />
              <span className="text-sm text-[#475569] font-medium">
                {report.categoryName}
              </span>
            </div>
            <h2 id="modal-incident-title" className="text-2xl sm:text-[28px] font-bold text-[#0F172A] tracking-tight leading-snug">
              {report.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="text-[#475569] hover:text-[#0F172A] p-2 rounded-xl hover:bg-slate-100 transition-colors shrink-0 border border-transparent"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Two-Column Information Layout */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Milestone Step Indicator */}
          <div className="bg-[#F1F5F4] border border-[#DCE4E1] rounded-xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#475569] uppercase tracking-wider mb-3.5">
              <span>Incident Lifecycle Milestones</span>
              <span className="text-[#047857] font-semibold">{report.status}</span>
            </div>
            <div className="flex items-center justify-between relative px-2 sm:px-4">
              <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-[#DCE4E1] -translate-y-1/2 z-0" />
              {statusProgression.map((step, idx) => {
                const isDone = currentStepIndex >= idx;
                const isCurrent = currentStepIndex === idx;
                return (
                  <div key={step} className="relative z-10 flex flex-col items-center">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isDone
                          ? 'bg-[#047857] text-white'
                          : 'bg-white border border-[#CBD5E1] text-[#475569]'
                      } ${isCurrent ? 'ring-2 ring-[#047857] ring-offset-2 ring-offset-white' : ''}`}
                    >
                      {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : idx + 1}
                    </div>
                    <span
                      className={`text-xs mt-2 hidden md:block text-center max-w-[85px] font-medium leading-tight ${
                        isCurrent ? 'text-[#047857] font-semibold' : isDone ? 'text-[#0F172A]' : 'text-[#475569]'
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Two-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 7 Columns: Visual Evidence & Description */}
            <div className="lg:col-span-7 space-y-5">
              {/* Visual Photographic Evidence */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm font-semibold text-[#0F172A]">
                  <span>Photographic Evidence</span>
                  {report.resolutionImageUrl && (
                    <span className="text-[#047857] text-xs font-mono flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Before & After Verified
                    </span>
                  )}
                </div>

                {report.resolutionImageUrl ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <span className="text-xs font-medium text-[#475569] block">
                        Initial Defect Report
                      </span>
                      <div className="relative rounded-xl overflow-hidden border border-[#DCE4E1] bg-slate-950 aspect-video">
                        <RoadImage
                          src={report.imageUrl}
                          alt={report.title}
                          categoryId={report.categoryId}
                          aspectRatio="aspect-video"
                          containerClassName="w-full h-full"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs font-medium text-[#047857] block">
                        Contractor Repair Proof
                      </span>
                      <div className="relative rounded-xl overflow-hidden border border-emerald-300 bg-slate-950 aspect-video">
                        <RoadImage
                          src={report.resolutionImageUrl}
                          alt="Resolution Proof"
                          categoryId={report.categoryId}
                          isResolved={true}
                          aspectRatio="aspect-video"
                          containerClassName="w-full h-full"
                        />
                        <div className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-full bg-[#047857] text-white text-xs font-bold flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          Repaired
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative rounded-xl overflow-hidden border border-[#DCE4E1] bg-slate-950 aspect-video max-h-72">
                    <RoadImage
                      src={report.imageUrl}
                      alt={report.title}
                      categoryId={report.categoryId}
                      aspectRatio="aspect-video"
                      containerClassName="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 z-10 px-2.5 py-1 rounded bg-black/80 backdrop-blur-sm text-xs text-slate-200 font-mono">
                      Field Citizen Ingestion Photo
                    </div>
                  </div>
                )}
              </div>

              {/* Full Description */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  Incident Description & Field Notes
                </h4>
                <p className="text-[15px] sm:text-base text-[#0F172A] leading-relaxed bg-[#F8FAFC] p-5 rounded-xl border border-[#DCE4E1]">
                  {report.description}
                </p>
              </div>

              {/* Resolution Notes / Contractor Log */}
              {report.resolutionNote && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm space-y-1.5">
                  <span className="font-semibold text-[#047857] block">
                    Contractor Repair Note:
                  </span>
                  <p className="text-[#065F46] italic leading-relaxed">
                    "{report.resolutionNote}"
                  </p>
                </div>
              )}
            </div>

            {/* Right 5 Columns: Structured Metadata Panel & Actions */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#F8FAFC] rounded-xl border border-[#DCE4E1] p-5 space-y-4">
                <h4 className="text-sm font-bold text-[#0F172A] border-b border-[#DCE4E1] pb-2.5">
                  Incident Particulars
                </h4>

                {/* Location */}
                <div className="space-y-1">
                  <span className="text-xs text-[#475569] block">Location & Landmark</span>
                  <div className="flex items-start gap-2 text-sm text-[#0F172A] font-semibold">
                    <MapPin className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                    <span>{report.locationName}</span>
                  </div>
                </div>

                {/* Exact GPS Coordinates */}
                <div className="space-y-1">
                  <span className="text-xs text-[#475569] block">Exact GPS Coordinates</span>
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-[#DCE4E1] font-mono text-sm">
                    <span className="text-[#047857] font-semibold">
                      {Number(report.lat).toFixed(6)}, {Number(report.lng).toFixed(6)}
                    </span>
                    <button
                      onClick={handleCopyCoords}
                      className="p-1 text-[#475569] hover:text-[#0F172A] transition-colors"
                      title="Copy Coordinates"
                    >
                      {copiedCoords ? (
                        <Check className="w-4 h-4 text-[#047857]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Category & Department */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="text-xs text-[#475569] block mb-0.5">Category</span>
                    <span className="text-sm font-semibold text-[#0F172A]">
                      {report.categoryName}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#475569] block mb-0.5">Severity Score</span>
                    <span className="text-sm font-mono font-semibold text-[#B91C1C]">
                      {report.priorityLevel} ({report.riskScore}/100)
                    </span>
                  </div>
                </div>

                {/* Target SLA & Reported Date */}
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#DCE4E1]">
                  <div>
                    <span className="text-xs text-[#475569] block mb-0.5">Target SLA</span>
                    <span className="text-sm font-mono font-semibold text-[#B45309] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {report.slaTargetHours} Hours
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#475569] block mb-0.5">Reported Timestamp</span>
                    <span className="text-sm font-mono text-[#0F172A]">
                      {new Date(report.reportedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Department & Contractor */}
                <div className="pt-2 border-t border-[#DCE4E1] space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#475569] text-xs">Responsible Dept:</span>
                    <span className="text-[#0F172A] font-semibold text-right truncate max-w-[170px]">
                      {report.assignedDepartment}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#475569] text-xs">Assigned Crew:</span>
                    <span className="text-[#0F172A] font-semibold">
                      {report.assignedContractor || 'City Crew 4'}
                    </span>
                  </div>
                </div>

                {/* Community Confirmations */}
                <div className="pt-2 border-t border-[#DCE4E1] flex items-center justify-between text-sm">
                  <span className="text-[#475569] text-xs">Community Validations:</span>
                  <span className="text-[#047857] font-mono font-bold">
                    {report.communityConfirmations} Confirmations
                  </span>
                </div>
              </div>

              {/* Action Section based on Active Role */}
              {role === 'citizen' ? (
                <div className="p-5 rounded-xl bg-white border border-[#DCE4E1] space-y-3 shadow-subtle">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-[#0F172A]">Community Endorsement</span>
                    <span className="text-xs text-[#047857] font-mono font-semibold">+15 Civic Points</span>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Confirming this hazard elevates its municipal dispatch priority and alerts route commuters.
                  </p>
                  <button
                    onClick={() => verifyIssue(report.id)}
                    disabled={hasVoted}
                    className={`w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      hasVoted
                        ? 'bg-emerald-50 text-[#047857] border border-emerald-200 cursor-default'
                        : 'bg-[#047857] hover:bg-[#065F46] text-white shadow-sm'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>{hasVoted ? 'You Endorsed This Incident' : `Endorse Incident (${report.communityConfirmations})`}</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAuthoritySubmit} className="p-5 rounded-xl bg-white border border-[#DCE4E1] space-y-3.5 shadow-subtle">
                  <div className="flex items-center justify-between text-sm border-b border-[#DCE4E1] pb-2.5">
                    <span className="font-bold text-[#047857] flex items-center gap-2">
                      <Wrench className="w-4 h-4" />
                      Municipal Authority Actions
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#475569]">Admin Mode</span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      Update Lifecycle Status
                    </label>
                    <select
                      value={authorityNextStatus}
                      onChange={(e) => setAuthorityNextStatus(e.target.value)}
                      className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:border-[#047857]"
                      required
                    >
                      <option value="">Select Next Status...</option>
                      <option value="Under Verification">Under Verification</option>
                      <option value="Assigned">Assigned to Crew</option>
                      <option value="Work in Progress">Work in Progress</option>
                      <option value="Awaiting Community Validation">Awaiting Community Validation</option>
                      <option value="Resolved and Verified">Resolved and Verified</option>
                      <option value="Reopened">Reopened</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      Official Work Order Log Note
                    </label>
                    <textarea
                      value={authorityNote}
                      onChange={(e) => setAuthorityNote(e.target.value)}
                      placeholder="e.g. Patching complete. Asphalt rolled and sealed."
                      rows={2}
                      className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:border-[#047857]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      Resolution Proof Photo URL
                    </label>
                    <input
                      type="url"
                      value={resolutionProofUrl}
                      onChange={(e) => setResolutionProofUrl(e.target.value)}
                      placeholder="https://... photo link"
                      className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:border-[#047857] font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#047857] hover:bg-[#065F46] text-white font-semibold text-sm rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 mt-1 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Commit Status Update</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#DCE4E1] bg-[#F8FAFC] flex items-center justify-between text-xs text-[#475569]">
          <span>Target Resolution SLA: <strong className="text-[#0F172A] font-mono">{report.slaTargetHours} Hours</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-[#0F172A] font-semibold border border-[#DCE4E1] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
