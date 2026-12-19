import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

export function Toast() {
  const { toast, clearToast } = useApp();
  if (!toast) return null;

  const toneClasses = {
    cyan: 'border-primary bg-surface-container text-on-surface shadow-[0_0_20px_rgba(0,245,212,0.28)]',
    green:
      'border-secondary bg-surface-container text-on-surface shadow-[0_0_20px_rgba(57,255,20,0.22)]',
    amber:
      'border-warning bg-surface-container text-on-surface shadow-[0_0_20px_rgba(245,158,11,0.25)]',
    violet:
      'border-tertiary bg-surface-container text-on-surface shadow-[0_0_20px_rgba(168,85,247,0.28)]',
  }[toast.tone];

  const iconInfo = {
    cyan: { name: 'check_circle', color: 'text-primary' },
    green: { name: 'verified', color: 'text-secondary' },
    amber: { name: 'info', color: 'text-warning' },
    violet: { name: 'auto_awesome', color: 'text-tertiary' },
  }[toast.tone];

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-32px)] max-w-[420px] pointer-events-none"
    >
      <div
        className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl border backdrop-blur-md ${toneClasses}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Icon name={iconInfo.name} className={`text-[20px] shrink-0 ${iconInfo.color}`} />
          <p className="font-body text-body-md leading-snug">{toast.text}</p>
        </div>
        <button
          type="button"
          onClick={clearToast}
          aria-label="Dismiss notification"
          className="text-on-surface-variant hover:text-on-surface shrink-0"
        >
          <Icon name="close" className="text-[18px]" />
        </button>
      </div>
    </div>
  );
}
