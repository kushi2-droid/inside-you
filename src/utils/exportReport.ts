import { DIMENSIONS } from '../data/dimensions.ts'
import type { AssessmentScoringResult, PersonalizedProfileReport } from '../types/assessment.ts'

export function formatReportAsMarkdown(
  scoring: AssessmentScoringResult,
  report: PersonalizedProfileReport,
  privateNotes: Record<string, string> = {},
): string {
  const lines: string[] = []
  lines.push('# INSIDE YOU — PERSONALITY REFLECTION REPORT')
  lines.push(`Assessment Date: ${report.identityCard.assessmentDate}`)
  lines.push('')
  lines.push(`## ${report.archetypeTitle}`)
  lines.push(report.archetypeSubtitle)
  lines.push('')
  lines.push('### Overall Overview')
  lines.push(report.overallSummary)
  lines.push('')
  lines.push('### Dominant Tendencies')
  for (const item of report.dominantTendencies) {
    lines.push(`- ${item}`)
  }
  lines.push('')
  lines.push('### Eight Dimensions')
  for (const dim of DIMENSIONS) {
    const scoreObj = scoring.dimensions[dim.id]
    const narrative = report.dimensionNarratives[dim.id]
    lines.push(`#### ${dim.name}: ${scoreObj.score}/100 — ${narrative.headline}`)
    lines.push(narrative.interpretation)
    lines.push('Supporting response patterns:')
    for (const cue of narrative.supportingPatterns) {
      lines.push(`  - ${cue}`)
    }
    lines.push('')
  }
  if (report.selfVsBehaviour.length > 0) {
    lines.push('### Self vs. Behaviour Analysis')
    for (const item of report.selfVsBehaviour.slice(0, 4)) {
      lines.push(
        `- **${item.dimensionName}** (Self: ${item.selfDescriptionScore}/100 vs. Scenarios: ${item.situationalScore}/100): ${item.explanation}`,
      )
    }
    lines.push('')
  }
  lines.push('### Personality Paradoxes')
  for (const p of report.paradoxes) {
    lines.push(`- **${p.title}** (${p.axesLabel}): ${p.explanation} — ${p.coexistenceNote}`)
  }
  lines.push('')
  lines.push('### Hidden Pattern Detection')
  for (const hp of report.hiddenPatterns) {
    lines.push(`- **${hp.title}** [${hp.ruleExpression}]: ${hp.insight}`)
  }
  lines.push('')
  lines.push('### The Uncomfortable Truth')
  for (const ut of report.uncomfortableTruths) {
    lines.push(`- **${ut.title}**: ${ut.observation} (Shift: ${ut.reframe})`)
  }
  lines.push('')
  lines.push('### Potential Strengths')
  for (const s of report.strengths) {
    lines.push(`- **${s.title}**: ${s.detail}`)
  }
  lines.push('')
  lines.push('### Potential Blind Spots')
  for (const b of report.blindSpots) {
    lines.push(`- **${b.title}**: ${b.detail}`)
  }
  lines.push('')
  lines.push('### The Reflection Room')
  const generalDashboardNote = privateNotes.general_self_reflection?.trim()
  if (generalDashboardNote) {
    lines.push(`- **Personal Dashboard Reflection:** ${generalDashboardNote}`)
  }
  for (const prompt of report.reflectionRoomPrompts) {
    lines.push(`- **${prompt.topic}**: ${prompt.question}`)
    const note = privateNotes[prompt.id]?.trim()
    if (note) {
      lines.push(`  - *Private reflection note:* ${note}`)
    }
  }
  lines.push('')
  lines.push('### Limitations & Uncertainty')
  lines.push(report.limitationsSummary)
  lines.push('')
  lines.push('---')
  lines.push(`Disclaimer: ${report.disclaimer}`)

  return lines.join('\n')
}

export function downloadReportFile(
  scoring: AssessmentScoringResult,
  report: PersonalizedProfileReport,
  privateNotes: Record<string, string> = {},
): void {
  const markdown = formatReportAsMarkdown(scoring, report, privateNotes)
  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  const dateSlug = new Date().toISOString().slice(0, 10)
  link.href = url
  link.download = `inside-you-report-${dateSlug}.md`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
