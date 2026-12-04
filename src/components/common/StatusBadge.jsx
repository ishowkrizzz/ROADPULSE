import React from 'react';
import { 
  AlertCircle, 
  Search, 
  UserCheck, 
  Wrench, 
  Users, 
  CheckCircle2, 
  RotateCcw 
} from 'lucide-react';

const STATUS_CONFIG = {
  'Reported': {
    bg: 'bg-sky-50 text-sky-800 border-sky-200',
    icon: AlertCircle,
    dot: 'bg-sky-600'
  },
  'Under Verification': {
    bg: 'bg-purple-50 text-purple-800 border-purple-200',
    icon: Search,
    dot: 'bg-purple-600'
  },
  'Assigned': {
    bg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    icon: UserCheck,
    dot: 'bg-indigo-600'
  },
  'Work in Progress': {
    bg: 'bg-[#FFFBEB] text-[#B45309] border-[#FEF3C7]',
    icon: Wrench,
    dot: 'bg-[#D97706] animate-pulse'
  },
  'Awaiting Community Validation': {
    bg: 'bg-teal-50 text-teal-800 border-teal-200',
    icon: Users,
    dot: 'bg-teal-600'
  },
  'Resolved and Verified': {
    bg: 'bg-[#ECFDF5] text-[#047857] border-[#D1FAE5]',
    icon: CheckCircle2,
    dot: 'bg-[#047857]'
  },
  'Reopened': {
    bg: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FEE2E2]',
    icon: RotateCcw,
    dot: 'bg-[#DC2626]'
  }
};

export default function StatusBadge({ status, size = 'sm', showIcon = true }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG['Reported'];
  const Icon = config.icon;

  const sizeClasses = {
    xs: 'text-[10px] px-2 py-0.5 gap-1 font-medium tracking-tight',
    sm: 'text-xs px-2.5 py-0.5 gap-1.5 font-medium',
    md: 'text-xs px-3 py-1 gap-1.5 font-semibold'
  }[size] || 'text-xs px-2.5 py-0.5 gap-1.5 font-medium';

  return (
    <span
      className={`inline-flex items-center rounded-md border ${config.bg} ${sizeClasses}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {showIcon && <Icon className="w-3.5 h-3.5 shrink-0 opacity-80" />}
      <span className="truncate">{status}</span>
    </span>
  );
}
