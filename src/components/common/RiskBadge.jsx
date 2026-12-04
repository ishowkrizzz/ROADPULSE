import React from 'react';
import { ShieldAlert, AlertTriangle, AlertCircle, ShieldCheck } from 'lucide-react';

export default function RiskBadge({ score, level, size = 'sm', showBar = false }) {
  let lvl = level;
  if (!lvl) {
    if (score >= 80) lvl = 'Critical';
    else if (score >= 65) lvl = 'High';
    else if (score >= 45) lvl = 'Medium';
    else lvl = 'Low';
  }

  const CONFIG = {
    Critical: {
      color: 'text-[#B91C1C]',
      bg: 'bg-[#FEF2F2] border-[#FEE2E2]',
      barColor: 'bg-[#DC2626]',
      icon: ShieldAlert
    },
    High: {
      color: 'text-[#C2410C]',
      bg: 'bg-[#FFF7ED] border-[#FFEDD5]',
      barColor: 'bg-[#EA580C]',
      icon: AlertTriangle
    },
    Medium: {
      color: 'text-[#B45309]',
      bg: 'bg-[#FFFBEB] border-[#FEF3C7]',
      barColor: 'bg-[#D97706]',
      icon: AlertCircle
    },
    Low: {
      color: 'text-[#047857]',
      bg: 'bg-[#ECFDF5] border-[#D1FAE5]',
      barColor: 'bg-[#047857]',
      icon: ShieldCheck
    }
  };

  const current = CONFIG[lvl] || CONFIG.Medium;
  const Icon = current.icon;

  const sizeClasses = {
    xs: 'text-[10px] px-2 py-0.5 gap-1 font-medium',
    sm: 'text-xs px-2.5 py-0.5 gap-1.5 font-medium',
    md: 'text-xs px-3 py-1 gap-1.5 font-semibold'
  }[size] || 'text-xs px-2.5 py-0.5 gap-1.5 font-medium';

  return (
    <div className="inline-flex flex-col gap-1">
      <span
        className={`inline-flex items-center rounded-md border ${current.bg} ${current.color} ${sizeClasses}`}
      >
        <Icon className="w-3.5 h-3.5 shrink-0 opacity-85" />
        <span>{lvl}</span>
        {score !== undefined && (
          <span className="font-mono text-[11px] opacity-80 pl-1 border-l border-current/25">
            {score}/100
          </span>
        )}
      </span>

      {showBar && score !== undefined && (
        <div className="w-full bg-slate-200 rounded-full h-1 overflow-hidden">
          <div
            className={`h-full ${current.barColor} transition-all duration-300`}
            style={{ width: `${Math.min(score, 100)}%` }}
          />
        </div>
      )}
    </div>
  );
}
