import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#DCE4E1] bg-white py-6 px-4 sm:px-6 lg:px-8 text-xs text-[#475569]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-[#047857] flex items-center justify-center text-white font-bold shadow-sm">
            <svg className="w-4 h-4 text-white stroke-[2.75]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h4l3 7 4-14 3 7h4" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[#0F172A] tracking-wide text-sm">
              ROAD<span className="text-[#059669]">PULSE</span>
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500 text-xs">From Road Problems to Real Solutions</span>
          </div>
        </div>

        <div className="flex items-center gap-6 text-[11px] text-slate-500 font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#059669]" />
            <span>OpenStreetMap Telemetry: Active</span>
          </div>
          <span>&copy; {new Date().getFullYear()} ROADPULSE Platform</span>
        </div>
      </div>
    </footer>
  );
}
