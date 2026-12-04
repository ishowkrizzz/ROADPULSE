import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ToastNotification() {
  const { toast, showToast } = useApp();

  if (!toast) return null;

  const ICONS = {
    success: { icon: CheckCircle2, border: 'border-emerald-500/40', text: 'text-emerald-400', bg: 'bg-emerald-950/90' },
    warning: { icon: AlertTriangle, border: 'border-amber-500/40', text: 'text-amber-400', bg: 'bg-amber-950/90' },
    info: { icon: Info, border: 'border-sky-500/40', text: 'text-sky-400', bg: 'bg-sky-950/90' }
  };

  const style = ICONS[toast.type] || ICONS.success;
  const IconComponent = style.icon;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md animate-fade-in shadow-2xl">
      <div
        className={`flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md ${style.bg} ${style.border} text-rp-text`}
      >
        <IconComponent className={`w-5 h-5 shrink-0 ${style.text} mt-0.5`} />
        <div className="flex-1 text-sm font-medium leading-relaxed">
          {toast.message}
        </div>
        <button
          onClick={() => showToast(null)}
          className="text-rp-muted hover:text-rp-text transition-colors p-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

