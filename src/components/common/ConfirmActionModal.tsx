import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AlertCircle, ShieldCheck, X } from 'lucide-react';

export interface ConfirmActionConfig {
  title: string;
  description: string;
  details?: { label: string; value: string }[];
  confirmLabel: string;
  cancelLabel?: string;
  tone?: 'primary' | 'emerald' | 'indigo' | 'amber';
  onConfirm: () => void;
}

interface ConfirmDialogContextValue {
  confirmAction: (config: ConfirmActionConfig) => void;
}

const ConfirmDialogContext = createContext<ConfirmDialogContextValue | undefined>(undefined);

const TONE_BUTTON_STYLES: Record<NonNullable<ConfirmActionConfig['tone']>, string> = {
  primary: 'bg-slate-900 hover:bg-black text-white',
  emerald: 'bg-emerald-800 hover:bg-emerald-900 text-white',
  indigo: 'bg-indigo-900 hover:bg-indigo-950 text-white',
  amber: 'bg-amber-800 hover:bg-amber-900 text-white'
};

/**
 * Accessible global confirmation dialog provider (WCAG 2.2 AA).
 * Enforces explicit review before saving, updating, endorsing, or issuing official records.
 */
export const ConfirmDialogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pending, setPending] = useState<ConfirmActionConfig | null>(null);
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null);

  const confirmAction = useCallback((config: ConfirmActionConfig) => {
    setPending(config);
  }, []);

  const handleClose = useCallback(() => {
    setPending(null);
  }, []);

  const handleConfirm = useCallback(() => {
    if (!pending) return;
    const callback = pending.onConfirm;
    setPending(null);
    callback();
  }, [pending]);

  useEffect(() => {
    if (!pending) return;
    cancelBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setPending(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pending]);

  const tone = pending?.tone ?? 'primary';

  return (
    <ConfirmDialogContext.Provider value={{ confirmAction }}>
      {children}

      {pending && (
        <div
          className="fixed inset-0 z-[9999] bg-slate-950/60 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-action-title"
            aria-describedby="confirm-action-desc"
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl border-2 border-slate-900 shadow-2xl max-w-md w-full overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                {tone === 'amber' ? (
                  <AlertCircle className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0" aria-hidden="true" />
                )}
                <h2 id="confirm-action-title" className="text-sm font-bold leading-snug">
                  {pending.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Cancel and close confirmation dialog"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4">
              <p id="confirm-action-desc" className="text-xs text-slate-700 leading-relaxed">
                {pending.description}
              </p>

              {pending.details && pending.details.length > 0 && (
                <div className="rounded-lg border border-slate-300 bg-slate-50 p-3.5 space-y-2 text-xs">
                  {pending.details.map((item) => (
                    <div key={item.label} className="flex items-start justify-between gap-3">
                      <span className="text-slate-600 shrink-0">{item.label}:</span>
                      <strong className="text-slate-900 text-right break-all">
                        {item.value}
                      </strong>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Footer */}
              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  ref={cancelBtnRef}
                  type="button"
                  onClick={handleClose}
                  className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-400 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  {pending.cancelLabel || 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className={`min-h-[44px] px-5 py-2 rounded-lg text-xs font-bold shadow-2xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900 ${TONE_BUTTON_STYLES[tone]}`}
                >
                  {pending.confirmLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </ConfirmDialogContext.Provider>
  );
};

export function useConfirmDialog(): ConfirmDialogContextValue {
  const ctx = useContext(ConfirmDialogContext);
  if (!ctx) {
    throw new Error('useConfirmDialog must be used inside ConfirmDialogProvider');
  }
  return ctx;
}
