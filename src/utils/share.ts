import { getScoreBand } from '../engine/scoring.ts'
import {
  DIMENSION_IDS,
  type AssessmentScoringResult,
  type DimensionId,
  type DimensionScore,
} from '../types/assessment.ts'

/**
 * Encodes ONLY the 8 aggregate dimension scores (0..100) into a compact opt-in share token.
 * Raw question responses, timings, and personal metadata are strictly excluded.
 */
export function encodeShareToken(scoring: AssessmentScoringResult): string {
  const values = DIMENSION_IDS.map((dimId) =>
    Math.max(0, Math.min(100, Math.round(scoring.dimensions[dimId].score))),
  )
  const payload = `v1:${values.join(',')}`
  return btoa(payload).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeShareToken(token: string): Record<DimensionId, number> | null {
  try {
    const padded = token.replace(/-/g, '+').replace(/_/g, '/')
    const padLen = (4 - (padded.length % 4)) % 4
    const decoded = atob(padded + '='.repeat(padLen))
    if (!decoded.startsWith('v1:')) return null
    const parts = decoded.slice(3).split(',')
    if (parts.length !== DIMENSION_IDS.length) return null

    const scores = {} as Record<DimensionId, number>
    for (let i = 0; i < DIMENSION_IDS.length; i += 1) {
      const parsed = Number(parts[i])
      if (!Number.isInteger(parsed) || parsed < 0 || parsed > 100) {
        return null
      }
      scores[DIMENSION_IDS[i]] = parsed
    }
    return scores
  } catch {
    return null
  }
}

export function buildScoringResultFromAggregateScores(
  scores: Record<DimensionId, number>,
): AssessmentScoringResult {
  const dimensions = {} as Record<DimensionId, DimensionScore>

  for (const dimId of DIMENSION_IDS) {
    const score = Math.max(0, Math.min(100, Math.round(scores[dimId])))
    dimensions[dimId] = {
      dimensionId: dimId,
      score,
      band: getScoreBand(score),
      obtainedWeighted: score,
      maxWeighted: 100,
      answeredQuestions: 0,
      totalQuestions: 0,
      coverageRatio: 1,
      supportingCues: [
        'Viewed via opt-in aggregate summary link (individual question answers are never included in shared links).',
      ],
      supportingEvidence: [],
    }
  }

  const orderedDimensions = DIMENSION_IDS.map((id) => dimensions[id]).sort(
    (a, b) => b.score - a.score,
  )

  return {
    status: 'complete',
    canGenerateReport: true,
    dimensions,
    orderedDimensions,
    completeness: {
      answeredCount: 50,
      totalQuestions: 50,
      percentage: 100,
      missingQuestionIds: [],
      missingQuestionOrders: [],
      meetsMinimumRequirement: true,
      isFullyComplete: true,
      perDimensionCoverage: DIMENSION_IDS.reduce(
        (acc, id) => {
          acc[id] = { answered: 0, total: 0, ratio: 1 }
          return acc
        },
        {} as AssessmentScoringResult['completeness']['perDimensionCoverage'],
      ),
    },
    consistency: {
      score: 0,
      level: 'context-responsive',
      label: 'Shared summary view',
      explanation:
        'Shared links carry only the eight normalized dimension scores; individual response consistency is stored only on the original device.',
      pairsEvaluated: 0,
      notableTensions: [],
    },
    measurementConfidence: {
      level: 'moderate',
      label: 'Shared aggregate summary',
      differentiationScore: 0,
      explanation:
        'Derived strictly from eight shared summary numbers without exposing underlying answers.',
    },
    computedAt: new Date().toISOString(),
  }
}

export function buildShareUrl(scoring: AssessmentScoringResult): string {
  const token = encodeShareToken(scoring)
  const base = `${window.location.origin}${window.location.pathname}`
  return `${base}#/results?share=${encodeURIComponent(token)}`
}
