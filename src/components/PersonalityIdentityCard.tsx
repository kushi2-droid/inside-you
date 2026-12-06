import { Calendar, Check, Copy, Link2, Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { IdentityCardData } from '../types/assessment.ts'

interface PersonalityIdentityCardProps {
  card: IdentityCardData
  shareUrl: string
}

export function PersonalityIdentityCard({ card, shareUrl }: PersonalityIdentityCardProps) {
  const [copiedSummary, setCopiedSummary] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  const summaryText = [
    `INSIDE YOU — Personality Identity Card`,
    `${card.profileTitle}`,
    card.shortDescription,
    ``,
    `Top 3 Prominent Dimensions:`,
    ...card.topThreeDimensions.map(
      (dim) => `- ${dim.name}: ${dim.score}/100 (${dim.poleLabel})`,
    ),
    ``,
    `Notable Tendency: ${card.interestingTendency}`,
    `Assessment Date: ${card.assessmentDate}`,
    `Summary Link: ${shareUrl}`,
  ].join('\n')

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(summaryText)
      setCopiedSummary(true)
      setTimeout(() => setCopiedSummary(false), 3000)
    } catch {
      // Fallback ignored cleanly
    }
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 3000)
    } catch {
      // Fallback ignored cleanly
    }
  }

  return (
    <section className="editorial-surface print-break-avoid mt-6 overflow-hidden rounded-3xl border-[var(--border-accent)]">
      <div className="bg-gradient-to-br from-[var(--accent-primary-soft)] via-transparent to-[var(--accent-secondary-soft)] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
              <Sparkles className="h-3.5 w-3.5" />
              Shareable Personality Identity Card
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {card.profileTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
              {card.shortDescription}
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs text-[var(--text-secondary)]">
            <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>{card.assessmentDate}</span>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {card.topThreeDimensions.map((dim, idx) => (
            <div
              key={dim.dimensionId}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-4"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--text-muted)]">
                  #{idx + 1} Prominent
                </span>
                <span className="font-display text-base font-bold text-[var(--accent-secondary)]">
                  {dim.score}/100
                </span>
              </div>
              <div className="font-display mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                {dim.name}
              </div>
              <div className="mt-0.5 text-xs text-[var(--text-secondary)]">{dim.poleLabel}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Distinctive Behavioural Tendency
            </div>
            <p className="mt-1 text-sm text-[var(--text-primary)]">{card.interestingTendency}</p>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyText}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
            >
              {copiedSummary ? <Check className="h-3.5 w-3.5 text-[var(--accent-secondary)]" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedSummary ? 'Copied Card Text' : 'Copy Card Text'}
            </button>
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
            >
              {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
              {copiedLink ? 'Copied Link' : 'Copy Share Link'}
            </button>
          </div>
        </div>

        <p className="mt-3 text-[11px] text-[var(--text-muted)]">
          Privacy guarantee: Neither the shareable summary card nor share links expose raw answers
          or private reflection notes.
        </p>
      </div>
    </section>
  )
}
