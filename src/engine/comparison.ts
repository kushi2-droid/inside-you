import { DIMENSIONS, DIMENSIONS_MAP } from '../data/dimensions.ts'
import { analyzeProfileStructure } from './archetypeSelection.ts'
import { generatePersonalizedReport } from './interpretation.ts'
import {
  DIMENSION_IDS,
  type AssessmentScoringResult,
  type DimensionId,
} from '../types/assessment.ts'
import { buildScoringResultFromAggregateScores, decodeShareToken } from '../utils/share.ts'

export type ComparisonMode = 'snapshot' | 'shared'

export interface DimensionDelta {
  dimensionId: DimensionId
  name: string
  shortName: string
  primaryScore: number
  comparisonScore: number
  delta: number
  absDelta: number
}

export interface ComparisonInsight {
  title: string
  detail: string
  prompt?: string
}

export interface ProfileComparisonResult {
  mode: ComparisonMode
  comparisonLabel: string
  comparisonArchetype: string
  alignmentPercent: number
  deltas: DimensionDelta[]
  closestMatches: DimensionDelta[]
  biggestContrasts: DimensionDelta[]
  insights: ComparisonInsight[]
}

export interface ContextLensCard {
  id: 'grounded' | 'pressure' | 'friction'
  contextTitle: string
  subtitle: string
  tendencyHeadline: string
  description: string
  anchorDimension: string
}

export function extractShareTokenFromInput(rawInput: string): string | null {
  const trimmed = rawInput.trim()
  if (!trimmed) return null

  const shareMatch = trimmed.match(/[?&]share=([^&#\s]+)/i)
  if (shareMatch && shareMatch[1]) {
    try {
      return decodeURIComponent(shareMatch[1])
    } catch {
      return shareMatch[1]
    }
  }

  return trimmed
}

export function resolveSharedProfileFromInput(
  rawInput: string,
): { scoring: AssessmentScoringResult; archetypeTitle: string } | null {
  const token = extractShareTokenFromInput(rawInput)
  if (!token) return null
  const decoded = decodeShareToken(token)
  if (!decoded) return null
  const scoring = buildScoringResultFromAggregateScores(decoded)
  const report = generatePersonalizedReport(scoring)
  return { scoring, archetypeTitle: report.archetypeTitle }
}

export function compareProfiles(
  primary: AssessmentScoringResult,
  comparison: AssessmentScoringResult,
  comparisonLabel: string,
  mode: ComparisonMode,
): ProfileComparisonResult {
  const comparisonReport = generatePersonalizedReport(comparison)

  const deltas: DimensionDelta[] = DIMENSIONS.map((dim) => {
    const pScore = primary.dimensions[dim.id].score
    const cScore = comparison.dimensions[dim.id].score
    const delta = pScore - cScore
    return {
      dimensionId: dim.id,
      name: dim.name,
      shortName: dim.shortName,
      primaryScore: pScore,
      comparisonScore: cScore,
      delta,
      absDelta: Math.abs(delta),
    }
  })

  const totalDistance = deltas.reduce((sum, item) => sum + item.absDelta, 0)
  const maxPossibleDistance = DIMENSION_IDS.length * 100
  const alignmentPercent = Math.max(
    0,
    Math.min(100, Math.round((1 - totalDistance / maxPossibleDistance) * 100)),
  )

  const byClosest = [...deltas].sort((a, b) => a.absDelta - b.absDelta)
  const byWidest = [...deltas].sort((a, b) => b.absDelta - a.absDelta)
  const closestMatches = byClosest.slice(0, 2)
  const biggestContrasts = byWidest.slice(0, 2)

  const insights: ComparisonInsight[] = []

  if (mode === 'snapshot') {
    const widest = biggestContrasts[0]
    const steadier = closestMatches[0]

    if (widest && widest.absDelta >= 8) {
      const direction = widest.delta > 0 ? 'higher' : 'more grounded/lower'
      insights.push({
        title: `Notable shift in ${widest.name} (${widest.delta > 0 ? '+' : ''}${widest.delta} pts)`,
        detail: `Compared to ${comparisonLabel}, your current responses lean ${direction} on ${widest.name.toLowerCase()}—reflecting how recent priorities or routines may be shaping your habits.`,
      })
    } else {
      insights.push({
        title: 'Broad continuity across dimensions',
        detail: `Your overall eight-dimension pattern stays closely aligned (${alignmentPercent}% similarity) with ${comparisonLabel}, showing steady baseline tendencies.`,
      })
    }

    if (steadier) {
      insights.push({
        title: `Stable anchor: ${steadier.name}`,
        detail: `Your orientation in ${steadier.name.toLowerCase()} shifted by only ${steadier.absDelta} point${steadier.absDelta === 1 ? '' : 's'}, acting as a consistent thread across both reflections.`,
      })
    }

    insights.push({
      title: 'How to read changes over time',
      detail:
        'Differences between snapshots are normal—shifts often signal new life demands, deliberate skill practice, or changing social seasons rather than contradiction.',
    })
  } else {
    const decisionDelta =
      primary.dimensions.decision_making.score - comparison.dimensions.decision_making.score
    const socialDelta =
      primary.dimensions.social_orientation.score - comparison.dimensions.social_orientation.score
    const adaptDelta =
      primary.dimensions.adaptability.score - comparison.dimensions.adaptability.score

    if (Math.abs(decisionDelta) >= 18) {
      insights.push({
        title: 'Complementary Decision Tempo',
        detail:
          decisionDelta > 0
            ? 'You tend to map consequences longer before committing, whereas this profile moves more readily on immediate instinct.'
            : 'You lean toward quicker intuitive commitment, whereas this profile prefers mapping downstream trade-offs before moving.',
        prompt:
          'Before shared choices, agree upfront on whether a decision calls for a 5-minute reversible test or careful forecasting.',
      })
    }

    if (Math.abs(socialDelta) >= 18) {
      insights.push({
        title: 'Different Social Recharge Rhythms',
        detail:
          socialDelta > 0
            ? 'You draw noticeably more fuel from active group conversation, while this profile restores clarity more quietly alone.'
            : 'You recharge primarily through focused quiet time, while this profile gathers momentum through lively collaborative exchange.',
        prompt:
          'Name your ideal pacing explicitly after busy days so quiet withdrawal is not misread as distance, and shared brainstorming is not misread as pressure.',
      })
    }

    if (Math.abs(adaptDelta) >= 18) {
      insights.push({
        title: 'Structure vs. Improvisation Balance',
        detail:
          adaptDelta > 0
            ? 'You pivot quickly when expectations shift; this profile values clear preparation and steady routines.'
            : 'You rely on predictable plans to feel clear; this profile adapts swiftly amid sudden changes.',
        prompt:
          'Pair clear baseline expectations with one designated flexible buffer so neither person feels boxed in or blindsided.',
      })
    }

    if (insights.length < 2 && closestMatches[0]) {
      const match = closestMatches[0]
      insights.push({
        title: `Natural Common Ground: ${match.name}`,
        detail: `Both profiles sit within ${match.absDelta} points on ${match.name.toLowerCase()}, suggesting a naturally shared rhythm when navigating ${DIMENSIONS_MAP[match.dimensionId].explores.slice(0, 2).join(' and ').toLowerCase()}.`,
        prompt:
          'Notice where easy agreement happens automatically—and check occasionally that shared assumptions aren’t hiding an unexamined blind spot.',
      })
    }

    if (insights.length < 3 && biggestContrasts[0]) {
      const gap = biggestContrasts[0]
      insights.push({
        title: `Creative Contrast: ${gap.name}`,
        detail: `A ${gap.absDelta}-point spread on ${gap.name.toLowerCase()} means each of you notices cues the other naturally overlooks.`,
        prompt: `Ask each other: "What stands out first to you here that I might be skipping over?"`,
      })
    }
  }

  return {
    mode,
    comparisonLabel,
    comparisonArchetype: comparisonReport.archetypeTitle,
    alignmentPercent,
    deltas,
    closestMatches,
    biggestContrasts,
    insights: insights.slice(0, 3),
  }
}

export function buildContextLenses(scoring: AssessmentScoringResult): ContextLensCard[] {
  const s = scoring.dimensions
  const analysis = analyzeProfileStructure(scoring)
  const top = analysis.ranked[0]
  const low = analysis.lowestAnchor
  const topDef = DIMENSIONS_MAP[top.dimensionId]
  const lowDef = DIMENSIONS_MAP[low.dimensionId]

  const grounded: ContextLensCard = {
    id: 'grounded',
    contextTitle: 'When Calm & Unrushed',
    subtitle: 'Natural baseline flow',
    tendencyHeadline:
      analysis.structure === 'lower-pole'
        ? `Anchored by ${lowDef.name} (${lowDef.lowPoleLabel})`
        : top.score >= 55
          ? `Led by ${topDef.name} (${topDef.highPoleLabel})`
          : 'Steady, Unhurried Pragmatism',
    description:
      s.cognitive_style.band === 'higher' && s.motivation.band === 'higher'
        ? 'With breathing room, your curiosity naturally connects big-picture ideas with patient craftsmanship—turning open questions into durable progress.'
        : s.social_orientation.band === 'higher'
          ? 'In relaxed settings, you likely set a welcoming conversational pace—thinking aloud easily and energizing collaborative projects.'
          : 'In quiet, self-paced environments, your sharpest clarity emerges through unhurried personal focus and deliberate pacing.',
    anchorDimension: topDef.name,
  }

  const pressureHeadline =
    s.decision_making.band === 'higher' && s.adaptability.band === 'lower'
      ? 'Tightens Control & Seeks Predictability'
      : s.emotional_patterns.band === 'higher' && s.adaptability.band === 'higher'
        ? 'Steadies & Pivots Tactically'
        : s.decision_making.band === 'lower'
          ? 'Accelerates Into Fast Action'
          : 'Narrows Toward Concrete Essentials'

  const pressureDescription =
    s.decision_making.band === 'higher' && s.emotional_patterns.band === 'lower'
      ? 'Under time crunch, you may hold onto analytical structure tightly while internal stress lingers beneath the surface. Short physical breaks help prevent decision fatigue.'
      : s.adaptability.band === 'higher' && s.decision_making.band === 'lower'
        ? 'Surprises rarely freeze you—you tend to improvise quickly in motion, though pausing briefly to check one downstream risk protects quality.'
        : s.adaptability.band === 'lower'
          ? 'Sudden deadline shifts create temporary friction; writing down the top two stable anchors immediately restores clear footing.'
          : 'Under ambiguity, your answers suggest balancing quick triage with a deliberate check of key trade-offs before locking in.',
    anchorPressure =
      s.adaptability.score <= 38 || s.adaptability.score >= 62
        ? 'Adaptability & Decision-Making'
        : 'Emotional Patterns & Decision-Making'

  const pressure: ContextLensCard = {
    id: 'pressure',
    contextTitle: 'Under Tight Deadlines or Surprise',
    subtitle: 'Stress & uncertainty response',
    tendencyHeadline: pressureHeadline,
    description: pressureDescription,
    anchorDimension: anchorPressure,
  }

  const frictionHeadline =
    s.interpersonal_tendencies.band === 'higher' && s.emotional_patterns.band === 'higher'
      ? 'Constructive Perspective-Taking'
      : s.interpersonal_tendencies.band === 'lower'
        ? 'Direct Boundaries & Self-Reliance'
        : s.social_orientation.band === 'lower'
          ? 'Quiet Processing Before Dialogue'
          : 'Balanced Diplomacy & Realism'

  const frictionDescription =
    s.interpersonal_tendencies.band === 'higher' && s.self_perception.band === 'higher'
      ? 'During tense exchanges, you tend to hear the other person’s logic while staying anchored to your own boundaries without turning defensive.'
      : s.interpersonal_tendencies.band === 'lower'
        ? 'When friction rises, you prefer clear individual accountability and direct boundaries over drawn-out consensus—remembering to state intent plainly avoids misreading.'
        : s.social_orientation.band === 'lower'
          ? 'In heated rooms, you likely process better after stepping away briefly to organize thoughts rather than debating rapidly on the spot.'
          : 'You balance keeping dialogue constructive with selective caution—naming unspoken tension early keeps small misunderstandings small.',
    anchorFriction = 'Interpersonal & Social Rhythm'

  const friction: ContextLensCard = {
    id: 'friction',
    contextTitle: 'During Disagreement or Friction',
    subtitle: 'Relational & conflict posture',
    tendencyHeadline: frictionHeadline,
    description: frictionDescription,
    anchorDimension: anchorFriction,
  }

  return [grounded, pressure, friction]
}
