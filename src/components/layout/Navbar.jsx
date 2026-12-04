import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Plus, 
  RotateCcw, 
  Shield, 
  User, 
  Menu, 
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Navbar({ mobileMenuOpen, setMobileMenuOpen }) {
  const { role, switchRole, resetAllData } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const handleRoleSwitch = (newRole) => {
    switchRole(newRole);
    if (newRole === 'authority') {
      navigate('/authority');
    } else {
      navigate('/');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#DCE4E1] shadow-subtle">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-17">
          {/* Left: Brand & Mobile Trigger */}
          <div className="flex items-center gap-3.5">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-slate-600 hover:text-slate-900 rounded-md hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link to="/" className="flex items-center gap-3.5 group">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#047857] flex items-center justify-center text-white shadow-md transition-all group-hover:scale-[1.03] group-hover:shadow-lg shrink-0">
                <svg className="w-6.5 h-6.5 sm:w-7 sm:h-7 text-white stroke-[3.2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h4l3 7 4-14 3 7h4" />
                </svg>
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex items-center">
                  <span className="font-black text-lg sm:text-xl tracking-tight text-[#0F172A] leading-none">
                    ROAD<span className="text-[#059669]">PULSE</span>
                  </span>
                </div>
                <span className="text-[11px] sm:text-xs text-slate-500 tracking-normal font-medium mt-0.5">
                  From Road Problems to Real Solutions
                </span>
              </div>
            </Link>
          </div>

          {/* Right: Quick Report, Segmented Role Toggle, & Controls */}
          <div className="flex items-center gap-3">
            {/* Primary CTA Button: Deep Emerald Green */}
            <Link
              to="/report"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">+ Report Hazard</span>
            </Link>

            {/* Segmented View Switcher: Light neutral slate with #CBD5E1 border */}
            <div className="flex items-center bg-[#F1F5F4] rounded-lg p-0.5 border border-[#CBD5E1] text-sm">
              <button
                onClick={() => handleRoleSwitch('citizen')}
                className={`px-3 py-1 rounded-md font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  role === 'citizen'
                    ? 'bg-white text-slate-900 shadow-sm font-semibold border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Switch to Citizen Portal"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">Citizen</span>
              </button>
              <button
                onClick={() => handleRoleSwitch('authority')}
                className={`px-3 py-1 rounded-md font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  role === 'authority'
                    ? 'bg-white text-slate-900 shadow-sm font-semibold border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Switch to Municipal Command"
              >
                <Shield className="w-4 h-4" />
                <span className="hidden sm:inline">Authority</span>
              </button>
            </div>

            {/* Dataset Reset */}
            <button
              onClick={resetAllData}
              title="Reset demonstration data"
              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors hidden sm:flex"
              aria-label="Reset demonstration data"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
