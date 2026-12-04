import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Wrench, 
  ArrowRight, 
  ChevronRight,
  FileCheck,
  MapPin
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ISSUE_CATEGORIES } from '../../utils/constants';
import StatusBadge from '../../components/common/StatusBadge';
import RiskBadge from '../../components/common/RiskBadge';
import ReportDetailModal from '../../components/common/ReportDetailModal';

export default function AuthorityDashboard() {
  const { reports, role, switchRole } = useApp();
  const [selectedReport, setSelectedReport] = useState(null);

  // Keep role state synchronized with authority route
  useEffect(() => {
    if (role !== 'authority') {
      switchRole('authority');
    }
  }, [role, switchRole]);

  // Compute Authority Metrics
  const total = reports.length;
  const critical = reports.filter(r => r.priorityLevel === 'Critical' && r.status !== 'Resolved and Verified').length;
  const inProgress = reports.filter(r => r.status === 'Work in Progress').length;
  const awaitingCitizenVal = reports.filter(r => r.status === 'Awaiting Community Validation').length;
  const resolved = reports.filter(r => r.status === 'Resolved and Verified').length;

  // Category counts
  const categoryCounts = ISSUE_CATEGORIES.map(cat => ({
    name: cat.name,
    color: cat.color,
    count: reports.filter(r => r.categoryId === cat.id).length
  })).filter(c => c.count > 0);

  // Department distribution dynamically from dataset
  const departments = [
    { name: 'Greater Chennai Corp (Roads)', count: reports.filter(r => r.assignedDepartment?.includes('Roads')).length, lead: 'Zone IV & IX Chief Engineers' },
    { name: 'Electrical & Lighting Board', count: reports.filter(r => r.assignedDepartment?.includes('Lighting') || r.assignedDepartment?.includes('Electrical')).length, lead: 'TANGEDCO Corridor Lead' },
    { name: 'Stormwater & Drainage Division', count: reports.filter(r => r.assignedDepartment?.includes('Drainage') || r.assignedDepartment?.includes('Stormwater')).length, lead: 'Flood Prevention Wing' },
    { name: 'Traffic Safety Police & Eng.', count: reports.filter(r => r.assignedDepartment?.includes('Traffic') || r.assignedDepartment?.includes('Police')).length, lead: 'Traffic Operations Central' },
    { name: 'Metro Water & Sewerage Board', count: reports.filter(r => r.assignedDepartment?.includes('Sewerage') || r.assignedDepartment?.includes('Water')).length, lead: 'CMWSSB Operations' }
  ].filter(d => d.count > 0);

  return (
    <div className="w-full space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DCE4E1]">
        <div className="space-y-2 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#047857] uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
            <span>Municipal Command Console · Greater Chennai Corporation</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight">
            Road Infrastructure & Operations Control
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Automated citizen incident ingestion, multi-factor risk prioritization, contractor dispatch, and compliance tracking.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/authority/triage"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-base font-semibold transition-all shadow-sm"
          >
            <Wrench className="w-5 h-5" />
            <span>Work Orders Triage</span>
          </Link>
          <Link
            to="/authority/resolutions"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F1F5F4] hover:bg-[#E2E8F0] text-[#1E293B] border border-[#CBD5E1] text-base font-semibold transition-colors"
          >
            <FileCheck className="w-5 h-5 text-[#047857]" />
            <span>Audit Sign-offs ({awaitingCitizenVal})</span>
          </Link>
        </div>
      </div>

      {/* Unified Metrics Summary Strip (Consistent Daylight Charcoal KPI numbers) */}
      <div className="bg-white border border-[#DCE4E1] rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-[#DCE4E1] grid grid-cols-2 sm:grid-cols-5 shadow-subtle overflow-hidden">
        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#475569]">Pending Triage</span>
          <div className="text-4xl sm:text-5xl font-bold font-mono text-[#0F172A] tracking-tight">
            {total - resolved}
          </div>
          <div>
            <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-md bg-[#F1F5F4] text-[#475569] border border-[#DCE4E1]">
              Across 15 municipal wards
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#475569]">Critical SLA Risk</span>
          <div className="text-4xl sm:text-5xl font-bold font-mono text-[#0F172A] tracking-tight">
            {critical}
          </div>
          <div>
            <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-[#FEF2F2] text-[#B91C1C] border border-[#FEE2E2]">
              Immediate dispatch SLA
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#475569]">Crews On-Site</span>
          <div className="text-4xl sm:text-5xl font-bold font-mono text-[#0F172A] tracking-tight">
            {inProgress}
          </div>
          <div>
            <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-[#FFFBEB] text-[#B45309] border border-[#FEF3C7]">
              Active contractor repair
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#475569]">Awaiting Audit</span>
          <div className="text-4xl sm:text-5xl font-bold font-mono text-[#0F172A] tracking-tight">
            {awaitingCitizenVal}
          </div>
          <div>
            <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-teal-50 text-teal-800 border border-teal-200">
              Repair proof uploaded
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-3 col-span-2 sm:col-span-1">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#475569]">Closed Compliance</span>
          <div className="text-4xl sm:text-5xl font-bold font-mono text-[#0F172A] tracking-tight">
            {resolved}
          </div>
          <div>
            <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#047857] border border-[#D1FAE5]">
              100% verified closure
            </span>
          </div>
        </div>
      </div>

      {/* Analytics & Work Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 5 Cols: Defect Category & Department Workload */}
        <div className="lg:col-span-5 space-y-6">
          {/* Category Distribution */}
          <div className="bg-white p-6 sm:p-7 rounded-2xl border border-[#DCE4E1] shadow-subtle space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[17px] font-semibold text-[#0F172A]">
                Incident Categorization
              </span>
              <span className="text-[#475569] font-mono text-xs font-medium">{total} reports</span>
            </div>

            <div className="space-y-3 pt-1">
              {categoryCounts.map((item) => (
                <div key={item.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#475569] font-medium">{item.name}</span>
                    <span className="font-mono text-slate-500 text-xs font-semibold">
                      {item.count} ({Math.round((item.count / total) * 100)}%)
                    </span>
                  </div>
                  <div className="w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: item.color,
                        width: `${(item.count / total) * 100}%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Department Workload Allocation */}
            <div className="space-y-3.5 pt-5 border-t border-[#DCE4E1]">
              <span className="text-[17px] font-semibold text-[#0F172A] block">
                Departmental Workload Assignment
              </span>

              <div className="space-y-2.5">
                {departments.map((dept) => (
                  <div key={dept.name} className="p-3.5 bg-[#F8FAFC] rounded-xl border border-[#DCE4E1] flex items-center justify-between">
                    <div>
                      <div className="text-[15px] font-semibold text-[#0F172A] leading-tight">
                        {dept.name}
                      </div>
                      <div className="text-xs text-[#475569] mt-1">
                        {dept.lead}
                      </div>
                    </div>
                    <span className="text-[15px] font-bold font-mono text-[#047857] px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200">
                      {dept.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right 7 Cols: High-Risk Queue */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] font-bold text-[#0F172A] tracking-tight">
              Immediate Action Queue (SLA Critical)
            </h2>
            <Link
              to="/authority/triage"
              className="text-sm font-semibold text-[#059669] hover:text-[#047857] flex items-center gap-1.5 transition-colors"
            >
              <span>View full work orders</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3.5">
            {reports
              .filter(r => r.status !== 'Resolved and Verified')
              .slice(0, 5)
              .map((report) => (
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
                  className="p-5 sm:p-6 rounded-2xl bg-white hover:bg-[#F8FAFC] border border-[#DCE4E1] hover:border-slate-300 transition-colors cursor-pointer group shadow-subtle space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#047857] bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        {report.id}
                      </span>
                      <StatusBadge status={report.status} size="xs" />
                    </div>
                    <RiskBadge score={report.riskScore} level={report.priorityLevel} size="xs" />
                  </div>

                  <h3 className="text-[18px] sm:text-[19px] font-bold text-[#0F172A] group-hover:text-[#047857] transition-colors line-clamp-1 leading-snug">
                    {report.title}
                  </h3>
                  <p className="text-sm text-[#475569] line-clamp-1 flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#047857] shrink-0" />
                    <span>{report.locationName}</span>
                  </p>

                  <div className="flex items-center justify-between text-xs pt-3 border-t border-[#DCE4E1] text-[#475569]">
                    <span>Target Dept: <strong className="text-[#0F172A] font-semibold">{report.assignedDepartment}</strong></span>
                    <span className="text-[#047857] font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform text-xs uppercase tracking-wider">
                      Inspect
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              ))}
          </div>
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
