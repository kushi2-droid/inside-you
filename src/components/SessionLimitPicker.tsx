import { SlidersHorizontal } from 'lucide-react'
import { MODULE_LIMIT_OPTIONS, type ModuleLimit } from '../types/assessment.ts'

interface SessionLimitPickerProps {
  value: ModuleLimit
  onChange: (limit: ModuleLimit) => void
  unitLabel: string
}

const LIMIT_DESCRIPTIONS: Record<ModuleLimit, string> = {
  5: 'Quick',
  10: 'Focused',
  15: 'Deep',
  20: 'Complete',
}

export function SessionLimitPicker({ value, onChange, unitLabel }: SessionLimitPickerProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
        <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
        <span>
          <strong className="text-[var(--text-primary)]">Session length:</strong> pick your{' '}
          {unitLabel} limit (vs. 50 standard)
        </span>
      </div>

      <div
        className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-1"
        role="group"
        aria-label={`Select ${unitLabel} limit`}
      >
        {MODULE_LIMIT_OPTIONS.map((option) => {
          const active = value === option
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-pressed={active}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              {option}{' '}
              <span className={`font-normal ${active ? 'text-white/85' : 'text-[var(--text-muted)]'}`}>
                ({LIMIT_DESCRIPTIONS[option]})
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
