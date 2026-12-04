import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  AlertTriangle, 
  AlertCircle,
  Plus, 
  Cpu, 
  Compass, 
  MapPin, 
  ArrowRight, 
  Waves,
  Lightbulb,
  Footprints,
  ShieldAlert,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ISSUE_CATEGORIES } from '../../utils/constants';
import StatusBadge from '../../components/common/StatusBadge';
import RiskBadge from '../../components/common/RiskBadge';
import ReportDetailModal from '../../components/common/ReportDetailModal';
import ResolutionLoopBanner from '../../components/common/ResolutionLoopBanner';

// Category icon resolver with clean Lucide icons
function getCategoryIcon(categoryId) {
  switch (categoryId) {
    case 'pothole':
      return AlertCircle;
    case 'waterlogging':
      return Waves;
    case 'broken_streetlight':
    case 'streetlight':
      return Lightbulb;
    case 'damaged_road':
      return AlertTriangle;
    case 'damaged_footpath':
    case 'footpath':
      return Footprints;
    case 'unsafe_crossing':
    case 'crossing':
      return ShieldAlert;
    default:
      return AlertCircle;
  }
}

const CHENNAI_LOCALITY_NAMES = [
  'Anna Salai', 'T. Nagar', 'Adyar', 'Velachery', 'Guindy', 'Tambaram',
  'Porur', 'Kodambakkam', 'Anna Nagar', 'Nungambakkam', 'Mylapore', 'Besant Nagar',
  'Perungudi', 'OMR', 'Sholinganallur', 'Chromepet', 'Pallavaram', 'Ambattur',
  'Vadapalani', 'Egmore', 'Royapettah', 'Thiruvanmiyur', 'Koyambedu', 'Kathipara Junction'
];

export default function CitizenDashboard() {
  const { reports } = useApp();
  const [selectedReport, setSelectedReport] = useState(null);

  // Dynamic Metrics computed directly from dataset
  const totalReports = reports.length;
  const activeReports = useMemo(() => reports.filter(r => !r.isResolved && r.status !== 'Resolved and Verified'), [reports]);
  const resolvedReports = useMemo(() => reports.filter(r => r.isResolved || r.status === 'Resolved and Verified'), [reports]);
  const criticalHazards = useMemo(() => reports.filter(r => r.priorityLevel === 'Critical' && !r.isResolved && r.status !== 'Resolved and Verified'), [reports]);

  // Severity Distribution Breakdown
  const severityCounts = useMemo(() => {
    return {
      Critical: reports.filter(r => r.priorityLevel === 'Critical').length,
      High: reports.filter(r => r.priorityLevel === 'High').length,
      Medium: reports.filter(r => r.priorityLevel === 'Medium').length,
      Low: reports.filter(r => r.priorityLevel === 'Low').length
    };
  }, [reports]);

  // Category Distribution Breakdown (Dynamic for all 10 categories)
  const categoryBreakdown = useMemo(() => {
    return ISSUE_CATEGORIES.map(cat => {
      const count = reports.filter(r => r.categoryId === cat.id).length;
      return {
        id: cat.id,
        name: cat.name,
        color: cat.color,
        count,
        percentage: totalReports > 0 ? ((count / totalReports) * 100).toFixed(1) : 0
      };
    }).filter(c => c.count > 0);
  }, [reports, totalReports]);

  // Locality Breakdown (Top localities in Chennai)
  const localityBreakdown = useMemo(() => {
    const counts = {};
    reports.forEach(r => {
      const locStr = r.locationName || '';
      const matched = CHENNAI_LOCALITY_NAMES.find(l => locStr.toLowerCase().includes(l.toLowerCase()));
      const locKey = matched || 'Other Chennai';
      counts[locKey] = (counts[locKey] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, count]) => ({
        name,
        count,
        percentage: totalReports > 0 ? ((count / totalReports) * 100).toFixed(1) : 0
      }))
      .sort((a, b) => b.count - a.count);
  }, [reports, totalReports]);

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Top Operational Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DCE4E1]">
        <div className="space-y-2 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#047857] uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
            <span>Chennai Municipal Grid · Live Sensor & Citizen Mesh</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight">
            Road Infrastructure & Incident Overview
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Real-time community-driven road hazard monitoring, dynamic risk scoring, and verified resolution tracking across active municipal corridors.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/report"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-base font-semibold transition-all shadow-sm"
          >
            <Plus className="w-5 h-5 stroke-[2.5]" />
            <span>+ Report a Hazard</span>
          </Link>
          <Link
            to="/map"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F1F5F4] hover:bg-[#E2E8F0] text-[#1E293B] border border-[#CBD5E1] text-base font-semibold transition-colors"
          >
            <MapPin className="w-5 h-5 text-slate-500" />
            <span>Live Map</span>
          </Link>
        </div>
      </div>

      {/* Unified Metrics Summary Strip (Clean Daylight KPI Hierarchy) */}
      <div className="bg-white border border-[#DCE4E1] rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-[#DCE4E1] grid grid-cols-2 sm:grid-cols-4 shadow-subtle overflow-hidden">
        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#475569]">Total Incidents</span>
          <div className="text-4xl sm:text-5xl font-bold font-mono text-[#0F172A] tracking-tight">
            {totalReports}
          </div>
          <div>
            <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-md bg-[#F1F5F4] text-[#475569] border border-[#DCE4E1]">
              Across 24 Chennai Hubs
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#475569]">Active Hazards</span>
          <div className="text-4xl sm:text-5xl font-bold font-mono text-[#B45309] tracking-tight">
            {activeReports.length}
          </div>
          <div>
            <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]">
              Under Triage & Repair
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#475569]">Critical Hazards</span>
          <div className="text-4xl sm:text-5xl font-bold font-mono text-[#B91C1C] tracking-tight">
            {criticalHazards.length}
          </div>
          <div>
            <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-[#FEF2F2] text-[#B91C1C] border border-[#FEE2E2]">
              Urgent 24h SLA
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#475569]">Resolved Hazards</span>
          <div className="text-4xl sm:text-5xl font-bold font-mono text-[#047857] tracking-tight">
            {resolvedReports.length}
          </div>
          <div>
            <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
              Verified Fixed
            </span>
          </div>
        </div>
      </div>

      {/* Hazard Distribution & Severity Breakdown Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Category Distribution (7 cols) */}
        <div className="lg:col-span-7 space-y-3.5 bg-white p-6 sm:p-7 rounded-2xl border border-[#DCE4E1] shadow-subtle">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[17px] font-semibold text-[#0F172A]">
              Hazard Distribution by Category ({categoryBreakdown.length} Categories)
            </span>
            <span className="text-[#475569] font-mono text-xs font-medium">
              {totalReports} geocoded incidents
            </span>
          </div>

          {/* Segmented bar for all categories */}
          <div className="w-full h-3 rounded-full overflow-hidden flex bg-[#E2E8F0]">
            {categoryBreakdown.map((cat) => (
              <div 
                key={cat.id}
                style={{ width: `${(cat.count / totalReports) * 100}%`, backgroundColor: cat.color }} 
                className="transition-all hover:opacity-80" 
                title={`${cat.name}: ${cat.count} (${cat.percentage}%)`}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-xs text-[#475569] font-medium pt-2 border-t border-[#DCE4E1]">
            {categoryBreakdown.map((cat) => (
              <div key={cat.id} className="flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-2 truncate">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="truncate">{cat.name}</span>
                </div>
                <span className="font-mono text-slate-900 font-semibold shrink-0">
                  {cat.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Severity Breakdown & Top Localities (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Severity Pills Card */}
          <div className="bg-white p-6 rounded-2xl border border-[#DCE4E1] shadow-subtle space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#0F172A]">
                Incidents by Severity
              </span>
              <span className="text-xs text-slate-500 font-mono">
                Risk Calibration
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-red-700 block">Critical</span>
                  <span className="text-xs text-red-600">Immediate Action</span>
                </div>
                <span className="text-2xl font-bold font-mono text-red-800">
                  {severityCounts.Critical}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-amber-800 block">High</span>
                  <span className="text-xs text-amber-700">Urgent Triage</span>
                </div>
                <span className="text-2xl font-bold font-mono text-amber-900">
                  {severityCounts.High}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-blue-700 block">Medium</span>
                  <span className="text-xs text-blue-600">Scheduled SLA</span>
                </div>
                <span className="text-2xl font-bold font-mono text-blue-800">
                  {severityCounts.Medium}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-slate-700 block">Low</span>
                  <span className="text-xs text-slate-500">Routine Works</span>
                </div>
                <span className="text-2xl font-bold font-mono text-slate-800">
                  {severityCounts.Low}
                </span>
              </div>
            </div>
          </div>

          {/* Top Chennai Localities Card */}
          <div className="bg-white p-6 rounded-2xl border border-[#DCE4E1] shadow-subtle space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#0F172A] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#047857]" />
                Top Chennai Localities
              </span>
              <Link to="/map" className="text-xs font-semibold text-[#047857] hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-2 pt-1">
              {localityBreakdown.slice(0, 5).map(loc => (
                <div key={loc.name} className="flex items-center justify-between text-xs">
                  <span className="text-slate-700 font-medium">{loc.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-[#047857] h-full rounded-full" 
                        style={{ width: `${Math.min(100, (loc.count / 15) * 100)}%` }} 
                      />
                    </div>
                    <span className="font-mono font-semibold text-slate-900 w-6 text-right">
                      {loc.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Urgent Road Hazards & Side Intelligence Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 8 Cols: High-Priority Road Hazards */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
              High-Priority Road Hazards ({criticalHazards.length})
            </h2>
            <Link
              to="/map"
              className="text-sm font-semibold text-[#059669] hover:text-[#047857] flex items-center gap-1.5 transition-colors"
            >
              <span>View all on GIS Map</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Spacious Incident Summary Cards */}
          <div className="space-y-4">
            {criticalHazards.slice(0, 6).map((report) => {
              const CategoryIcon = getCategoryIcon(report.categoryId);

              return (
                <div
                  key={report.id}
                  onClick={() => setSelectedReport(report)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedReport(report);
                    }
                  }}
                  className="bg-white hover:bg-[#F8FAFC] border border-[#DCE4E1] hover:border-slate-300 rounded-2xl p-6 sm:p-7 transition-all cursor-pointer group shadow-subtle space-y-4"
                >
                  {/* Top Row: Incident Heading & Badges */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] group-hover:text-[#047857] transition-colors leading-snug tracking-tight flex-1">
                      {report.title}
                    </h3>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <RiskBadge score={report.riskScore} level={report.priorityLevel} size="md" />
                      <StatusBadge status={report.status} size="md" />
                    </div>
                  </div>

                  {/* Middle Row: Short Location with MapPin */}
                  <div className="flex items-center gap-2 text-base sm:text-[17px] text-[#1E293B] font-medium">
                    <MapPin className="w-4.5 h-4.5 text-[#047857] shrink-0" />
                    <span className="truncate">{report.locationName}</span>
                  </div>

                  {/* Category & Community Confirmation Count */}
                  <div className="flex items-center gap-3 text-sm sm:text-base text-[#475569]">
                    <div className="flex items-center gap-2 text-[#0F172A] font-semibold">
                      <CategoryIcon className="w-4.5 h-4.5 text-[#475569]" />
                      <span>{report.categoryName}</span>
                    </div>
                    <span className="text-slate-300">·</span>
                    <span className="text-[#475569] font-medium">{report.communityConfirmations} community confirmations</span>
                    {(report.isSimulated || report.isDemoData) && (
                      <>
                        <span className="text-slate-300">·</span>
                        <span className="text-amber-700 bg-amber-50 border border-amber-200 text-xs px-2 py-0.5 rounded font-semibold">
                          Demo Data
                        </span>
                      </>
                    )}
                  </div>

                  {/* Bottom Row: Action */}
                  <div className="pt-4 border-t border-[#DCE4E1] flex items-center justify-between text-sm">
                    <span className="text-[#047857] font-bold group-hover:text-[#065F46] flex items-center gap-2 transition-colors uppercase tracking-wider text-xs sm:text-sm">
                      View inspection details & timeline
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </span>
                    <span className="text-[#475569] font-mono text-xs sm:text-sm font-medium">
                      Ticket {report.id}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 4 Cols: Practical Utility Panels */}
        <div className="lg:col-span-4 space-y-6">
          {/* SafeRoute Navigator Utility */}
          <div className="bg-white border border-[#DCE4E1] rounded-2xl p-7 space-y-4 shadow-subtle">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#475569] flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#047857]" />
                SafeRoute Navigator
              </span>
              <span className="text-xs text-[#059669] font-mono font-semibold">
                Active Telemetry
              </span>
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] leading-snug">
              Hazard-Aware Corridor Routing
            </h3>

            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
              Standard navigation tools optimize purely for distance, directing two-wheelers through unlit alleys and flooded subways. SafeRoute dynamically routes around confirmed road defects.
            </p>

            <div className="p-4 rounded-xl bg-[#F1F5F4] border border-[#DCE4E1] text-xs sm:text-sm space-y-2.5 font-mono">
              <div className="flex items-center justify-between">
                <span className="text-[#475569]">Direct Route:</span>
                <span className="text-[#B91C1C] font-bold">5 Hazards · Risk 82</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#047857]">SafeRoute Path:</span>
                <span className="text-[#047857] font-bold">0 Hazards · Risk 14</span>
              </div>
            </div>

            <Link
              to="/saferoute"
              className="w-full py-3.5 px-5 rounded-xl bg-[#F1F5F4] hover:bg-[#E2E8F0] text-[#0F172A] border border-[#CBD5E1] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors mt-2"
            >
              <span>Launch SafeRoute Navigator</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* AI Edge Surface Scanner */}
          <div className="bg-white border border-[#DCE4E1] rounded-2xl p-7 space-y-4 shadow-subtle">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#475569] flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#047857]" />
                AI Surface Scanner
              </span>
              <span className="text-xs text-[#047857] font-mono font-semibold">
                Computer Vision
              </span>
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] leading-snug">
              Automated Defect Segmentation
            </h3>

            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
              Automated road defect classification using synthetic edge neural models. Extracts depth profile heuristics and severity classifications directly from field photographs.
            </p>

            <Link
              to="/ai-inspector"
              className="w-full py-3.5 px-5 rounded-xl bg-[#F1F5F4] hover:bg-[#E2E8F0] text-[#0F172A] border border-[#CBD5E1] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors mt-2"
            >
              <span>Launch Defect Scanner</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Closed-Loop Resolution Architecture */}
      <ResolutionLoopBanner />

      {/* Polished Detail Modal */}
      {selectedReport && (
        <ReportDetailModal
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
        />
      )}
    </div>
  );
}
