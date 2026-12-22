import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastProps {
  message: string | null;
  tone?: 'success' | 'info';
  onDismiss: () => void;
}

export function Toast({ message, tone = 'success', onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 animate-toast-in"
    >
      <div className="flex items-center gap-2.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 shadow-xl shadow-black/40">
        {tone === 'success' ? (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
        ) : (
          <Info className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
        )}
        <span>{message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="ml-1 rounded p-0.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
