import { useEffect, useRef, useState } from 'react'
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { DIMENSIONS } from '../data/dimensions.ts'
import type { AssessmentScoringResult } from '../types/assessment.ts'

interface DimensionRadarChartProps {
  scoring: AssessmentScoringResult
  theme: 'dark' | 'light'
  comparisonScoring?: AssessmentScoringResult | null
  comparisonLabel?: string
}

interface RadarDatum {
  dimension: string
  fullName: string
  score: number
  comparisonScore?: number
  fullMark: number
}

export function DimensionRadarChart({
  scoring,
  theme,
  comparisonScoring = null,
  comparisonLabel = 'Comparison',
}: DimensionRadarChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerWidth, setContainerWidth] = useState<number>(420)

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof ResizeObserver === 'undefined') return

    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setContainerWidth(el.clientWidth)
      }
    }

    updateWidth()
    const observer = new ResizeObserver(updateWidth)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const isCompact = containerWidth < 380

  const data: RadarDatum[] = DIMENSIONS.map((dim) => ({
    dimension: dim.shortName,
    fullName: dim.name,
    score: scoring.dimensions[dim.id].score,
    comparisonScore: comparisonScoring
      ? comparisonScoring.dimensions[dim.id].score
      : undefined,
    fullMark: 100,
  }))

  const strokeGrid = theme === 'dark' ? 'rgba(255, 255, 255, 0.14)' : 'rgba(15, 23, 42, 0.14)'
  const labelFill = theme === 'dark' ? '#cbd5e1' : '#334155'
  const radarStroke = theme === 'dark' ? '#8e7df8' : '#6858d6'
  const radarFill = theme === 'dark' ? 'rgba(142, 125, 248, 0.26)' : 'rgba(104, 88, 214, 0.20)'
  const compareStroke = theme === 'dark' ? '#56cfe1' : '#0e8fa6'
  const compareFill = theme === 'dark' ? 'rgba(86, 207, 225, 0.14)' : 'rgba(14, 143, 166, 0.12)'
  const dotStroke = theme === 'dark' ? '#56cfe1' : '#0e8fa6'

  return (
    <div>
      <div
        ref={containerRef}
        className="h-[300px] w-full sm:h-[380px]"
        role="img"
        aria-label="Eight-dimension personality radar chart"
      >
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart
            cx="50%"
            cy="50%"
            outerRadius={isCompact ? '52%' : '66%'}
            margin={
              isCompact
                ? { top: 20, right: 36, bottom: 20, left: 36 }
                : { top: 20, right: 28, bottom: 20, left: 28 }
            }
            data={data}
          >
            <PolarGrid stroke={strokeGrid} />
            <PolarAngleAxis
              dataKey="dimension"
              tick={{
                fill: labelFill,
                fontSize: isCompact ? 10 : 12,
                fontWeight: 500,
              }}
            />
            <PolarRadiusAxis
              angle={67.5}
              domain={[0, 100]}
              tickCount={5}
              tick={{ fill: theme === 'dark' ? '#64748b' : '#94a3b8', fontSize: 9 }}
              axisLine={false}
            />
            {comparisonScoring && (
              <Radar
                name={comparisonLabel}
                dataKey="comparisonScore"
                stroke={compareStroke}
                strokeWidth={2}
                strokeDasharray="4 4"
                fill={compareFill}
                dot={{ r: 3, fill: compareStroke, strokeWidth: 0 }}
                isAnimationActive={false}
              />
            )}
            <Radar
              name="Current Profile"
              dataKey="score"
              stroke={radarStroke}
              strokeWidth={2.2}
              fill={radarFill}
              dot={{ r: 3.5, fill: dotStroke, strokeWidth: 0 }}
              isAnimationActive={false}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload || payload.length === 0) return null
                const item = payload[0].payload as RadarDatum
                return (
                  <div className="rounded-xl border border-[var(--border-accent)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs shadow-lg">
                    <div className="font-display font-semibold text-[var(--text-primary)]">
                      {item.fullName}
                    </div>
                    <div className="mt-1 text-[var(--accent-primary)]">
                      Current: <span className="font-semibold">{item.score}</span> / 100
                    </div>
                    {typeof item.comparisonScore === 'number' && (
                      <div className="mt-0.5 text-[var(--accent-secondary)]">
                        {comparisonLabel}:{' '}
                        <span className="font-semibold">{item.comparisonScore}</span> / 100
                      </div>
                    )}
                  </div>
                )
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {comparisonScoring && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]" />
            Current Profile
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-dashed border-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)]" />
            {comparisonLabel}
          </span>
        </div>
      )}
    </div>
  )
}
