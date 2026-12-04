import React from 'react';
import { AlertCircle, MapPin, ThumbsUp, ArrowRight, X } from 'lucide-react';
import StatusBadge from './StatusBadge';
import RiskBadge from './RiskBadge';

export default function DuplicateAlertModal({ duplicates, onConfirmExisting, onProceedAnyway, onCancel }) {
  if (!duplicates || duplicates.length === 0) return null;

  const topMatch = duplicates[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white border border-amber-300 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-[#475569] hover:text-[#0F172A] p-1.5 rounded-lg hover:bg-[#F1F5F4] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-3 text-amber-700">
          <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200">
            <AlertCircle className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">Proximate Report Detected</h3>
            <p className="text-xs text-amber-700 font-mono font-medium">
              Found {duplicates.length} open issue{duplicates.length > 1 ? 's' : ''} within {topMatch.distanceMeters}m
            </p>
          </div>
        </div>

        <p className="text-sm text-[#475569] mb-4 leading-relaxed">
          Another citizen has already flagged a similar hazard at this location. Confirming the existing report boosts its priority score and accelerates municipal dispatch without creating ticket noise.
        </p>

        {/* Existing Report Card */}
        <div className="bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl p-4 mb-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="font-mono text-xs text-[#047857] font-bold">
              {topMatch.id}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-[#475569] font-mono bg-[#F1F5F4] px-2 py-0.5 rounded-md border border-[#DCE4E1]">
                {topMatch.distanceMeters}m away
              </span>
              <StatusBadge status={topMatch.status} size="xs" />
            </div>
          </div>

          <h4 className="text-sm font-semibold text-[#0F172A] mb-1 line-clamp-1">
            {topMatch.title}
          </h4>
          <p className="text-xs text-[#475569] mb-3 line-clamp-2 leading-relaxed">
            {topMatch.description}
          </p>

          <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#DCE4E1]">
            <div className="flex items-center gap-1.5 text-[#475569]">
              <MapPin className="w-3.5 h-3.5 text-[#047857]" />
              <span className="truncate max-w-[180px] text-xs">{topMatch.locationName}</span>
            </div>
            <RiskBadge score={topMatch.riskScore} level={topMatch.priorityLevel} size="xs" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={() => onConfirmExisting(topMatch.id)}
            className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white font-medium text-xs sm:text-sm transition-colors shadow-sm cursor-pointer"
          >
            <ThumbsUp className="w-4 h-4" />
            <span>Endorse Existing Incident (+15 pts)</span>
          </button>
          <button
            onClick={onProceedAnyway}
            className="px-4 py-2.5 rounded-xl bg-[#F1F5F4] hover:bg-[#E2E8F0] text-[#0F172A] font-medium text-xs sm:text-sm border border-[#CBD5E1] transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Proceed Anyway</span>
            <ArrowRight className="w-4 h-4 text-[#475569]" />
          </button>
        </div>
      </div>
    </div>
  );
}
