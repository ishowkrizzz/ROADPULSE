import React from 'react';
import { ShieldCheck, GitMerge, Camera, Users, Cpu } from 'lucide-react';

export default function ResolutionLoopBanner({ className = '' }) {
  const steps = [
    {
      num: '01',
      title: 'Edge Intake & Deduplication',
      desc: 'GPS coordinates clustered with 120m proximity geofencing to prevent duplicate ticket flooding.',
      icon: GitMerge
    },
    {
      num: '02',
      title: 'Dynamic Risk Engine',
      desc: 'Automated 0–100 scoring factoring defect dimensions, school zones, traffic density, and weather.',
      icon: Cpu
    },
    {
      num: '03',
      title: 'Contractor Proof Audit',
      desc: 'Dispatched field crews must upload before-and-after photographic evidence upon repair completion.',
      icon: Camera
    },
    {
      num: '04',
      title: 'Community Consensus',
      desc: 'Tickets remain open until verified by commuters on that route, eliminating unilateral closures.',
      icon: Users
    }
  ];

  return (
    <div className={`w-full rounded-2xl bg-white border border-[#DCE4E1] p-7 sm:p-8 shadow-subtle ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-[#DCE4E1] gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-[#047857] shrink-0" />
            <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
              Closed-Loop Resolution Architecture
            </h3>
          </div>
          <p className="text-sm sm:text-base text-[#475569] mt-1">
            Transparent municipal verification framework ensuring zero unverified closures.
          </p>
        </div>
        <span className="text-xs sm:text-sm font-mono font-semibold px-3.5 py-1.5 rounded-xl bg-emerald-50 text-[#047857] border border-emerald-200 uppercase tracking-wider self-start sm:self-auto shrink-0">
          Standardized SLA Workflow
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#DCE4E1] hover:border-[#A7F3D0] transition-all flex flex-col justify-between space-y-4 shadow-subtle"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs sm:text-sm font-bold text-[#047857] bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  {step.num}
                </span>
                <div className="p-2.5 rounded-xl bg-emerald-100 text-[#047857]">
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div>
                <h4 className="text-base sm:text-[17px] font-bold text-[#0F172A] mb-2 leading-snug">
                  {step.title}
                </h4>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
