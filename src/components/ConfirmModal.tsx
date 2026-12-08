import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, X } from 'lucide-react'
import { useEffect } from 'react'
import { QUICK_TRANSITION } from '../utils/motion.ts'

interface ConfirmModalProps {
  open: boolean
  title: string
  description: string
  confirmLabel: string
  cancelLabel?: string
  destructive?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Cancel',
  destructive = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onCancel])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={QUICK_TRANSITION}
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-modal-title"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
            onClick={onCancel}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={QUICK_TRANSITION}
            className="editorial-elevated relative z-10 w-full max-w-md rounded-3xl border border-[var(--border-accent)] p-7"
          >
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close dialog"
              className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border"
              style={{
                backgroundColor: destructive ? 'var(--tone-danger-soft)' : 'var(--accent-primary-soft)',
                borderColor: destructive ? 'var(--tone-danger)' : 'var(--border-accent)',
                color: destructive ? 'var(--tone-danger)' : 'var(--accent-primary)',
              }}
            >
              <AlertTriangle className="h-5 w-5" />
            </div>

            <h3
              id="confirm-modal-title"
              className="font-display text-2xl font-semibold text-[var(--text-primary)]"
            >
              {title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {description}
            </p>

            <div className="mt-7 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onCancel}
                className="btn-luxury-secondary rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className={
                  destructive
                    ? 'rounded-full border border-[var(--tone-danger)] bg-[var(--tone-danger-soft)] px-5 py-2.5 text-xs font-semibold tracking-wide text-[var(--tone-danger)] transition hover:opacity-90'
                    : 'btn-luxury-primary rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide'
                }
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
