import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Cpu, 
  FileText, 
  CheckCheck, 
  MapPin, 
  Compass, 
  BarChart3, 
  Wrench, 
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Sidebar({ mobileMenuOpen, setMobileMenuOpen }) {
  const { role, reports } = useApp();

  const citizenSections = [
    {
      title: 'Operations',
      items: [
        { to: '/', label: 'Citizen Dashboard', icon: LayoutDashboard },
        { to: '/report', label: 'Report a Hazard', icon: PlusCircle },
        { to: '/my-reports', label: 'My Submissions', icon: FileText, count: reports.filter(r => r.reportedBy?.includes('Arjun') || r.reportedBy?.includes('You')).length },
      ]
    },
    {
      title: 'Geospatial & Safety',
      items: [
        { to: '/map', label: 'Public Safety Map', icon: MapPin },
        { to: '/saferoute', label: 'SafeRoute Navigator', icon: Compass },
        { to: '/ai-inspector', label: 'AI Surface Scanner', icon: Cpu },
      ]
    },
    {
      title: 'Civic Governance',
      items: [
        { to: '/verification', label: 'Community Audit', icon: CheckCheck, count: reports.filter(r => r.status !== 'Resolved and Verified').length },
      ]
    }
  ];

  const authoritySections = [
    {
      title: 'Municipal Command',
      items: [
        { to: '/authority', label: 'Command Overview', icon: BarChart3 },
        { to: '/authority/triage', label: 'Work Orders & Triage', icon: Wrench, count: reports.filter(r => r.status !== 'Resolved and Verified').length },
        { to: '/authority/resolutions', label: 'Resolution Sign-off', icon: CheckCircle2, count: reports.filter(r => r.status === 'Awaiting Community Validation').length },
      ]
    },
    {
      title: 'Spatial Intelligence',
      items: [
        { to: '/map', label: 'Hazard Density Map', icon: MapPin },
        { to: '/saferoute', label: 'Fleet Route Monitor', icon: Compass },
      ]
    }
  ];

  const sections = role === 'citizen' ? citizenSections : authoritySections;
  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed top-18 sm:top-20 bottom-0 left-0 z-40 w-64 bg-white border-r border-[#DCE4E1] p-4 flex flex-col justify-between transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-6 overflow-y-auto pr-1">
          {sections.map((section, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="px-3 pb-1 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                {section.title}
              </div>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={closeMobile}
                      end={item.to === '/' || item.to === '/authority'}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[15px] transition-all border ${
                          isActive
                            ? 'bg-[#ECFDF5] text-[#065F46] font-semibold border-[#A7F3D0] shadow-sm'
                            : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F4] border-transparent'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className="flex items-center gap-3 truncate">
                            <Icon className={`w-[18px] h-[18px] shrink-0 ${isActive ? 'text-[#065F46]' : 'text-slate-400'}`} />
                            <span className="truncate">{item.label}</span>
                          </div>

                          {item.count !== undefined && item.count > 0 && (
                            <span className={`text-xs px-2.5 py-0.5 rounded-full font-mono font-medium ${
                              isActive 
                                ? 'bg-emerald-100 text-[#065F46]' 
                                : 'bg-[#F1F5F4] text-[#475569] border border-[#DCE4E1]'
                            }`}>
                              {item.count}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Footer: System Telemetry */}
        <div className="pt-3 border-t border-[#DCE4E1]">
          <div className="flex items-center justify-between px-3 text-xs text-[#475569]">
            <span>Chennai Municipal Grid</span>
            <span className="font-mono text-slate-500">v2.4</span>
          </div>
        </div>
      </aside>
    </>
  );
}
