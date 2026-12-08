import { Calendar, Check, Copy, Link2, Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { IdentityCardData } from '../types/assessment.ts'

interface PersonalityIdentityCardProps {
  card: IdentityCardData
  shareUrl: string
}

const RANK_LABELS = ['I', 'II', 'III'] as const

export function PersonalityIdentityCard({ card, shareUrl }: PersonalityIdentityCardProps) {
  const [copiedSummary, setCopiedSummary] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  const summaryText = [
    `INSIDE YOU — Personality Identity Plate`,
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
    <section className="editorial-elevated print-break-avoid mt-7 overflow-hidden rounded-[2rem] border border-[var(--border-accent)]">
      <div className="bg-gradient-to-br from-[var(--accent-primary-soft)] via-transparent to-[var(--accent-secondary-soft)] p-6 sm:p-9">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="atelier-label inline-flex items-center gap-2 text-[var(--accent-primary)]">
              <Sparkles className="h-3.5 w-3.5" />
              Shareable Identity Plate
            </div>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              {card.profileTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {card.shortDescription}
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs text-[var(--text-secondary)]">
            <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span className="font-mono-num">{card.assessmentDate}</span>
          </div>
        </div>

        <div className="mt-7 grid gap-3.5 sm:grid-cols-3">
          {card.topThreeDimensions.map((dim, idx) => (
            <div
              key={dim.dimensionId}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 p-4.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-num text-[var(--text-muted)]">
                  ANCHOR {RANK_LABELS[idx] ?? idx + 1}
                </span>
                <span className="font-mono-num text-sm font-semibold text-[var(--accent-primary)]">
                  {dim.score}/100
                </span>
              </div>
              <div className="font-display mt-2 text-lg font-semibold text-[var(--text-primary)]">
                {dim.name}
              </div>
              <div className="mt-0.5 text-xs text-[var(--text-secondary)]">{dim.poleLabel}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 p-4.5 sm:flex-row sm:items-center">
          <div>
            <div className="atelier-label text-[var(--accent-secondary)]">
              Distinctive Tendency
            </div>
            <p className="mt-1 text-sm text-[var(--text-primary)]">{card.interestingTendency}</p>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyText}
              className="btn-luxury-secondary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            >
              {copiedSummary ? (
                <Check className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedSummary ? 'Copied Text' : 'Copy Card Text'}
            </button>
            <button
              type="button"
              onClick={copyLink}
              className="btn-luxury-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            >
              {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
              {copiedLink ? 'Copied Link' : 'Copy Share Link'}
            </button>
          </div>
        </div>

        <p className="mt-3.5 text-[11px] text-[var(--text-muted)]">
          Privacy guarantee: Summary plates and shared URLs carry only aggregate dimension numbers—never
          raw answers or private notes.
        </p>
      </div>
    </section>
  )
}
