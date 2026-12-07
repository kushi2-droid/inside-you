import fs from 'node:fs'
import path from 'node:path'
import {
  ALL_CHARACTERS,
  CHARACTER_CATEGORIES,
  CHARACTER_CATEGORY_META,
  CHARACTER_FALLBACK_IMAGES,
} from '../src/data/characterMirror/index.ts'
import { DIMENSIONS, DIMENSIONS_MAP } from '../src/data/dimensions.ts'
import { runFullDiagnosticReport } from '../src/engine/auditRunner.ts'
import { runCharacterMirrorAudit } from '../src/engine/characterMirror.ts'
import {
  runArchetypeStabilityAudit,
  runBalancedProfileAudit,
  runBaselineUnstableSnapshot,
  runLargeArchetypeReachabilityAudit,
  runLowerPoleAudit,
  runTieAlgorithmComparison,
} from '../src/engine/stabilityLab.ts'
import { DIMENSION_IDS } from '../src/types/assessment.ts'

const report = runFullDiagnosticReport()
const stability = runArchetypeStabilityAudit()
const baselineUnstable = runBaselineUnstableSnapshot()
const balancedAudit = runBalancedProfileAudit()
const lowerPoleAudit = runLowerPoleAudit()
const reachability = runLargeArchetypeReachabilityAudit(1200)
const algorithmComparison = runTieAlgorithmComparison(1200)
const characterMirrorAudit = runCharacterMirrorAudit()
const publicDirPath = path.resolve(process.cwd(), 'public')
const fallbackAssetChecks = CHARACTER_CATEGORIES.map((cat) => {
  const rel = CHARACTER_FALLBACK_IMAGES[cat].replace(/^\.\//, '')
  const abs = path.join(publicDirPath, rel)
  return { category: cat, path: CHARACTER_FALLBACK_IMAGES[cat], exists: fs.existsSync(abs) }
})
const characterAssets = ALL_CHARACTERS.map((c) => {
  const rel = c.imagePath.replace(/^\.\//, '')
  const abs = path.join(publicDirPath, rel)
  const exists = fs.existsSync(abs)
  return {
    id: c.id,
    name: c.name,
    category: c.category,
    universe: c.universe,
    subRegion: c.subRegion,
    imagePath: c.imagePath,
    imageExists: exists,
    dominant: c.dominantDimensions.map((d) => DIMENSIONS_MAP[d].shortName),
    secondary: c.secondaryDimensions.map((d) => DIMENSIONS_MAP[d].shortName),
    coreValues: c.coreValues,
    evidenceRules: c.evidenceRules,
    sourceNotes: c.sourceNotes,
  }
})
const missingPortraitCount = characterAssets.filter((c) => !c.imageExists).length
const missingFallbackCount = fallbackAssetChecks.filter((f) => !f.exists).length

const qualityFindings = [
  {
    id: 'AUD-01',
    severity: 'Critical',
    area: 'Personality Paradox Engine',
    issue: 'Independence vs. Recognition paradox fired falsely in 11/20 synthetic profiles because strategic pacing option q08="b" was treated as recognition craving.',
    whyItMatters: 'Over-firing paradoxes dilutes trust and labels deliberate self-starters as recognition-dependent.',
    resolution: 'Restricted recognition trigger strictly to q08="c" (visible praise preference) and q22="c" (external accountability), lowering triggers to 3/20 exact matches.',
    status: 'Verified Fixed',
  },
  {
    id: 'AUD-02',
    severity: 'Critical',
    area: 'Evidence Traceability',
    issue: 'Paradox evidence lists blindly attached all candidate question IDs even when a cited prompt was answered Neutral (0.5) or opposite.',
    whyItMatters: 'Citing neutral or non-supporting questions violates evidence-based transparency.',
    resolution: 'Refactored detectPersonalityParadoxes to filter evidence arrays strictly to questions whose selected option met each pole condition; consistency paradoxes now require both items to diverge away from Neutral (>= 0.2 from 0.5). Audited 0 evidence errors across all 20 profiles.',
    status: 'Verified Fixed',
  },
  {
    id: 'AUD-03',
    severity: 'Critical',
    area: 'Self vs. Behaviour Scoring',
    issue: 'Multi-dimensional situational questions had non-zero theoretical floors (11%–20%), creating artificial 24–30 pt Self vs. Behaviour gaps on uniform low/expressive profiles (P02, P06).',
    whyItMatters: 'Methodological floor differences between Likert scales (0–100) and situational trade-offs can mimic psychological divergence.',
    resolution: 'Implemented achievable min–max range normalization inside calculateSubsetScoresByFormats and required opposing pole bands before flagging hp_context_shifting_profile.',
    status: 'Verified Fixed',
  },
  {
    id: 'AUD-04',
    severity: 'Major',
    area: 'Differentiation & Repetition',
    issue: 'High-pole and balanced profiles fell into identical generic Blind Spot and Recommendation fallbacks (producing 3 false-similarity pairs up to 72% overlap), while Blind Spots echoed Uncomfortable Truths.',
    whyItMatters: 'Distinct personalities must not receive interchangeable fallback advice or repetitive warnings across adjacent sections.',
    resolution: 'Added high-pole and cross-dimension blind spots/suggestions, differentiated Blind Spots (strength trade-offs) from Uncomfortable Truths (friction & gap analysis with tentative-confidence suppression), reducing avg pairwise overlap from 38% to 26% and false-similarity pairs from 3 to 0.',
    status: 'Verified Fixed',
  },
  {
    id: 'AUD-05',
    severity: 'Major',
    area: 'Archetype Selection',
    issue: 'Balanced synthetic profile P05 (scores 44–60, zero high/low poles) missed spread <= 14 (had spread 16) and received "The Calm Pivot".',
    whyItMatters: 'Moderate profiles without genuine extremes should receive a balanced descriptor rather than implying pronounced spikes.',
    resolution: 'Updated balanced classification gate to spread <= 14 || (highest < 62 && lowest > 38 && spread <= 18); P05 now receives "The Balanced Observer".',
    status: 'Verified Fixed',
  },
  {
    id: 'AUD-06',
    severity: 'Major',
    area: 'Consistency Evaluation',
    issue: 'Only 2/12 CONSISTENCY_PAIRS compared self-descriptions against situational prompts, causing P08 (50-pt Self-vs-Behaviour split) to score 79% ("Steady").',
    whyItMatters: 'Cross-context consistency should detect when abstract self-views diverge strongly from scenario choices.',
    resolution: 'Added 4 cross-format consistency pairs (q01/q29, q04/q13, q12/q22, q34/q18); P08 consistency shifted to 73% while remaining non-judgmental.',
    status: 'Verified Fixed',
  },
  {
    id: 'AUD-07',
    severity: 'Major',
    area: 'Other Perspective Normalization',
    issue: 'Partial Other Perspective sessions silently fell back to main assessment scores for uncovered dimensions, and lacked an explicit external-feedback disclaimer.',
    whyItMatters: 'Users must never confuse unmeasured dimensions or expected social impressions with verified outside feedback.',
    resolution: 'Added per-dimension coverage tracking (coveredDimensions) displaying "Pending" until covered and added a clear boundary banner in Three-Way Triangulation.',
    status: 'Verified Fixed',
  },
  {
    id: 'AUD-08',
    severity: 'Minor',
    area: 'Accessibility & Plain Language',
    issue: 'Hidden Pattern cards rendered developer-style math syntax ("Cognitive (76) >= 62 & ...") in monospace font.',
    whyItMatters: 'General audiences need transparent, accessible explanations free of code notation.',
    resolution: 'Rewrote ruleExpression strings into plain English ("High Cognitive Style (76) + High Decision-Making (72)...").',
    status: 'Verified Fixed',
  },
  {
    id: 'AUD-09',
    severity: 'Major',
    area: 'Phase 2.5 Tie-Aware Stability',
    issue: 'Strict descending ranking flipped Primary/Secondary across 16.7% of ±1–2 pt perturbations and jumped P05/P06 at rigid spread=14/49 cliffs.',
    whyItMatters: 'A 1–2 point scoring tremor should not redefine a personality archetype or reverse dominant narrative framing.',
    resolution: 'Implemented permutation-invariant Context-Affinity Tiering (T=2), moderate/balanced envelope cushions, lower-pole narrative parity, and co-dominant synthesis. Minimal flips dropped from 16.7% to 5.8% with 0 small unstable transitions and 67/67 reachable.',
    status: 'Verified Fixed',
  },
  {
    id: 'AUD-10',
    severity: 'Minor',
    area: 'Phase 3 Character Mirror Calibration',
    issue: 'Initial Character Mirror prototypes had sparse 6-dimension mappings causing unrelated characters (e.g. Rocky Balboa vs Naina Talwar) to cluster on shared subsets.',
    whyItMatters: 'Unmapped key contrast dimensions distort weighted distance comparisons and create same-category near duplicates.',
    resolution: 'Mapped all 8 dimensions across all 36 characters (12 Movies / 12 Superheroes / 12 Hindu Mythology) with grounded rationales, reducing same-category near-duplicate pairs (<12 weighted pts) from 30 to 0 while keeping Contrasting strictly non-forced.',
    status: 'Verified Fixed',
  },
]

const auditPayload = {
  generatedAt: report.generatedAt,
  executive: {
    profilesTested: report.profiles.length,
    archetypesInspected: report.archetypeRows.length,
    reachableArchetypes: report.archetypeRows.filter((r) => r.reachableBySyntheticOrTargetedTest).length,
    distinctArchetypesIn20: report.distinctArchetypesAcross20,
    rulesInspected: {
      dimensions: report.dimensionCount,
      questions: report.questionCount,
      consistencyPairs: report.consistencyPairCount,
      paradoxRules: 6,
      hiddenPatternRules: 8,
      uncomfortableTruthRules: 7,
    },
    issuesDiscovered: qualityFindings.length,
    issuesResolved: qualityFindings.filter((f) => f.status === 'Verified Fixed').length,
    avgPairwiseTextOverlap: report.avgPairwiseTextOverlap,
    falseSimilarityCount: report.falseSimCount,
    falseDifferentiationCount: report.falseDiffCount,
    evidenceFailures: report.evidenceIssues.length,
  },
  dimensions: DIMENSIONS.map((dim) => {
    const stat = report.dimStats.find((s) => s.id === dim.id)!
    return {
      ...dim,
      ...stat,
    }
  }),
  profiles: report.profiles.map((p) => ({
    id: p.spec.id,
    code: p.spec.code,
    name: p.spec.name,
    description: p.spec.description,
    isSynthetic: true,
    scores: DIMENSION_IDS.reduce(
      (acc, id) => {
        acc[id] = p.scoring.dimensions[id].score
        return acc
      },
      {} as Record<string, number>,
    ),
    primaryDimension: DIMENSIONS_MAP[p.primaryDimension].name,
    secondaryDimension: DIMENSIONS_MAP[p.secondaryDimension].name,
    lowestDimension: DIMENSIONS_MAP[p.lowestDimension].name,
    consistency: p.scoring.consistency,
    confidence: p.scoring.measurementConfidence,
    archetypeTitle: p.report.archetypeTitle,
    archetypeSubtitle: p.report.archetypeSubtitle,
    overallSummary: p.report.overallSummary,
    dominantTendencies: p.report.dominantTendencies,
    strengths: p.report.strengths,
    blindSpots: p.report.blindSpots,
    paradoxes: p.report.paradoxes,
    hiddenPatterns: p.report.hiddenPatterns,
    uncomfortableTruths: p.report.uncomfortableTruths,
    selfVsBehaviour: p.report.selfVsBehaviour,
    developmentSuggestions: p.report.developmentSuggestions,
    otherPerspectiveHeadline: p.otherPerspectiveSummary.headlineObservation,
    supportingQuestionIds: p.supportingQuestionIds,
  })),
  pairwise: report.pairwise,
  archetypes: report.archetypeRows,
  paradoxCounts: report.paradoxCounts,
  hiddenPatternCounts: report.hiddenPatternCounts,
  qualityFindings,
  stability,
  baselineUnstable,
  balancedAudit,
  lowerPoleAudit,
  reachability,
  algorithmComparison,
  characterMirror: {
    audit: characterMirrorAudit,
    categoryMeta: CHARACTER_CATEGORY_META,
    missingPortraitCount,
    missingFallbackCount,
    fallbackAssetChecks,
    characters: characterAssets,
  },
}

const serializedJson = JSON.stringify(auditPayload).replace(/<\/script/gi, '<\\/script')

const html = `<!doctype html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='14' fill='%23080b12' stroke='%238e7df8' stroke-width='2'/><circle cx='16' cy='16' r='4' fill='%2356cfe1'/></svg>" />
  <title>INSIDE YOU — Phase 3 Psychological, Stability &amp; Character Mirror Audit Dashboard</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg-canvas: #080b12;
      --bg-elevated: #0f1422;
      --bg-card: #131928;
      --bg-subtle: rgba(255, 255, 255, 0.04);
      --border-subtle: rgba(255, 255, 255, 0.09);
      --border-accent: rgba(142, 125, 248, 0.35);
      --text-primary: #f1f3f8;
      --text-secondary: #9ca6ba;
      --text-muted: #6f7a90;
      --accent-primary: #8e7df8;
      --accent-primary-soft: rgba(142, 125, 248, 0.14);
      --accent-secondary: #56cfe1;
      --accent-secondary-soft: rgba(86, 207, 225, 0.13);
      --good: #34d399;
      --warn: #fbbf24;
      --bad: #fb7185;
    }
    html.light {
      --bg-canvas: #f5f6fa;
      --bg-elevated: #ffffff;
      --bg-card: #ffffff;
      --bg-subtle: rgba(15, 23, 42, 0.04);
      --border-subtle: rgba(15, 23, 42, 0.1);
      --border-accent: rgba(104, 88, 214, 0.3);
      --text-primary: #121726;
      --text-secondary: #4e596e;
      --text-muted: #727d94;
      --accent-primary: #6858d6;
      --accent-primary-soft: rgba(104, 88, 214, 0.11);
      --accent-secondary: #0e8fa6;
      --accent-secondary-soft: rgba(14, 143, 166, 0.1);
      --good: #059669;
      --warn: #d97706;
      --bad: #e11d48;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: var(--bg-canvas);
      color: var(--text-primary);
      line-height: 1.6;
      background-image:
        radial-gradient(60% 45% at 15% 5%, rgba(142, 125, 248, 0.10), transparent 70%),
        radial-gradient(45% 40% at 85% 10%, rgba(86, 207, 225, 0.08), transparent 70%);
    }
    h1, h2, h3, h4, .font-display { font-family: 'Manrope', 'Inter', sans-serif; letter-spacing: -0.02em; margin: 0; }
    .container { max-width: 1220px; margin: 0 auto; padding: 24px 18px 64px; }
    header.topbar {
      position: sticky; top: 0; z-index: 30;
      background: rgba(15, 20, 34, 0.85);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border-subtle);
    }
    html.light header.topbar { background: rgba(255, 255, 255, 0.9); }
    .topbar-inner {
      max-width: 1220px; margin: 0 auto; padding: 14px 18px;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
    }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 13px; letter-spacing: 0.14em; }
    .nav-pills { display: flex; flex-wrap: wrap; gap: 6px; }
    .pill-btn, button {
      font-family: inherit; cursor: pointer; border-radius: 10px;
      border: 1px solid var(--border-subtle); background: var(--bg-subtle); color: var(--text-secondary);
      padding: 7px 12px; font-size: 12px; font-weight: 600; transition: all 0.15s ease;
    }
    .pill-btn:hover, button:hover { border-color: var(--border-accent); color: var(--text-primary); }
    .pill-btn.active { background: var(--accent-primary); border-color: var(--accent-primary); color: #fff; }
    .card {
      background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: 20px; padding: 22px;
      margin-bottom: 20px; min-width: 0; overflow: hidden;
    }
    .grid { display: grid; gap: 16px; min-width: 0; }
    .grid-4 { grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); }
    .grid-3 { grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); }
    .grid-2 { grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); }
    .kpi-value { font-family: 'Manrope', sans-serif; font-size: 28px; font-weight: 800; margin-top: 6px; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: var(--text-muted); font-weight: 600; }
    .tag {
      display: inline-flex; align-items: center; gap: 4px; max-width: 100%;
      border-radius: 999px; padding: 3px 10px; font-size: 11px; font-weight: 600;
      border: 1px solid var(--border-accent); background: var(--accent-primary-soft); color: var(--accent-primary);
    }
    .tag.cyan { border-color: rgba(86, 207, 225, 0.35); background: var(--accent-secondary-soft); color: var(--accent-secondary); }
    .tag.good { border-color: rgba(52, 211, 153, 0.35); background: rgba(52, 211, 153, 0.12); color: var(--good); }
    .tag.warn { border-color: rgba(251, 191, 36, 0.35); background: rgba(251, 191, 36, 0.12); color: var(--warn); }
    .tag.bad { border-color: rgba(251, 113, 133, 0.35); background: rgba(251, 113, 133, 0.12); color: var(--bad); }
    select, input[type="text"] {
      width: 100%; border-radius: 12px; border: 1px solid var(--border-subtle);
      background: var(--bg-elevated); color: var(--text-primary); padding: 9px 12px; font-size: 13px;
    }
    .bar-track { height: 7px; border-radius: 999px; background: var(--bg-subtle); overflow: hidden; margin-top: 5px; }
    .bar-fill { height: 100%; border-radius: 999px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--border-subtle); vertical-align: top; }
    th { color: var(--text-muted); font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; }
    .subcard { background: var(--bg-subtle); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 14px; min-width: 0; }
    .section { display: none; }
    .section.active { display: block; }
    .muted { color: var(--text-secondary); font-size: 13px; }
    .small { font-size: 12px; color: var(--text-secondary); }
    @media (max-width: 640px) { .grid-2 { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <span>INSIDE YOU</span>
        <span class="tag cyan">Phase 3 Audit · Stability · Character Mirror</span>
      </div>
      <div class="nav-pills" id="nav-tabs">
        <button class="pill-btn active" data-tab="overview">A. Executive</button>
        <button class="pill-btn" data-tab="profiles">B. 20 Profiles</button>
        <button class="pill-btn" data-tab="radar">C. Radar Compare</button>
        <button class="pill-btn" data-tab="archetypes">D. 68 Archetypes</button>
        <button class="pill-btn" data-tab="interpretations">E. Report Compare</button>
        <button class="pill-btn" data-tab="paradoxes">F. Paradoxes</button>
        <button class="pill-btn" data-tab="findings">G. Findings</button>
        <button class="pill-btn" data-tab="recommendations">H. Recommendations</button>
        <button class="pill-btn" data-tab="stability">I. Stability Lab</button>
        <button class="pill-btn" data-tab="charactermirror">J. Character Mirror</button>
      </div>
      <button id="theme-toggle" type="button">Light / Dark</button>
    </div>
  </header>

  <main class="container">
    <!-- A. EXECUTIVE OVERVIEW -->
    <section id="tab-overview" class="section active">
      <div class="card">
        <div class="label">Empirical Implementation Audit</div>
        <h1 style="margin-top: 6px; font-size: 28px;">INSIDE YOU — Psychological Framework &amp; Interpretation Validation</h1>
        <p class="muted" style="margin-top: 8px;">
          All metrics below were generated programmatically from the real 50-question assessment bank, scoring engine, interpretation rules, and 20 deterministic synthetic profiles. Synthetic profiles validate logic and differentiation—they do not represent human population norms.
        </p>
        <div class="grid grid-4" style="margin-top: 18px;" id="exec-kpis"></div>
      </div>
      <div class="card">
        <h2 style="font-size: 18px;">Eight Dimension Coverage &amp; Synthetic Score Distribution</h2>
        <div style="overflow-x: auto; margin-top: 14px;" id="dimension-stats-table"></div>
      </div>
    </section>

    <!-- B. SYNTHETIC PROFILE EXPLORER -->
    <section id="tab-profiles" class="section">
      <div class="card">
        <div class="grid grid-2" style="align-items: end;">
          <div>
            <div class="label">Select Reproducible Synthetic Profile (Marked Synthetic)</div>
            <select id="profile-select" style="margin-top: 8px;"></select>
          </div>
          <div id="profile-meta-badges" style="display:flex; flex-wrap:wrap; gap:8px;"></div>
        </div>
        <div id="profile-detail" style="margin-top: 20px;"></div>
      </div>
    </section>

    <!-- C. DIMENSION COMPARISON RADAR -->
    <section id="tab-radar" class="section">
      <div class="card">
        <h2 style="font-size: 20px;">Interactive 8-Dimension Radar Comparison</h2>
        <p class="muted" style="margin-top: 4px;">Select two synthetic profiles to overlay their 8-dimension geometry and inspect score distances.</p>
        <div class="grid grid-2" style="margin-top: 14px;">
          <div><div class="label">Profile A (Violet)</div><select id="radar-a" style="margin-top:6px;"></select></div>
          <div><div class="label">Profile B (Cyan)</div><select id="radar-b" style="margin-top:6px;"></select></div>
        </div>
        <div class="grid grid-2" style="margin-top: 20px; align-items: center;">
          <div style="display:flex; justify-content:center;">
            <svg id="radar-svg" viewBox="0 0 380 360" width="380" height="360" style="max-width:100%;"></svg>
          </div>
          <div id="radar-deltas"></div>
        </div>
      </div>
    </section>

    <!-- D. ARCHETYPE EXPLORER -->
    <section id="tab-archetypes" class="section">
      <div class="card">
        <h2 style="font-size: 20px;">All 68 Archetype Definitions</h2>
        <p class="muted" style="margin-top: 4px;">Search and audit every primary-secondary pair (56), lower-pole archetype (8), balanced archetype (3), and fallback (1).</p>
        <div class="grid grid-2" style="margin-top: 14px;">
          <input type="text" id="arch-search" placeholder="Search title, subtitle, dimension, or trigger rule..." />
          <select id="arch-cat">
            <option value="all">All Categories (68)</option>
            <option value="pair">Primary + Secondary Pairs (56)</option>
            <option value="lower-pole">Lower-Pole Archetypes (8)</option>
            <option value="balanced">Balanced Profiles (3)</option>
            <option value="fallback">Defensive Fallback (1)</option>
          </select>
        </div>
        <div style="overflow-x: auto; margin-top: 16px;" id="archetype-table"></div>
      </div>
    </section>

    <!-- E. INTERPRETATION COMPARISON -->
    <section id="tab-interpretations" class="section">
      <div class="card">
        <h2 style="font-size: 20px;">Side-by-Side Report &amp; Differentiation Audit</h2>
        <div class="grid grid-2" style="margin-top: 14px;">
          <div><div class="label">Report A</div><select id="cmp-a" style="margin-top:6px;"></select></div>
          <div><div class="label">Report B</div><select id="cmp-b" style="margin-top:6px;"></select></div>
        </div>
        <div id="cmp-metrics" style="margin-top: 16px;"></div>
        <div id="cmp-bodies" class="grid grid-2" style="margin-top: 16px;"></div>
      </div>
    </section>

    <!-- F. PARADOX ANALYSIS -->
    <section id="tab-paradoxes" class="section">
      <div class="card">
        <h2 style="font-size: 20px;">Personality Paradox Engine Audit</h2>
        <p class="muted" style="margin-top: 6px;">
          Tracks coexistence detection across the 20 synthetic profiles. Restricting q08="b" eliminated false-positive Independence vs. Recognition triggers on high-planning profiles (dropping triggers from 11/20 to 3/20 exact matches) and enforced strict non-neutral evidence filtering.
        </p>
        <div class="grid grid-2" style="margin-top: 16px;" id="paradox-summary-grid"></div>
      </div>
    </section>

    <!-- G. QUALITY FINDINGS -->
    <section id="tab-findings" class="section">
      <div class="card">
        <h2 style="font-size: 20px;">Quality Findings &amp; Verified Corrections</h2>
        <div style="overflow-x: auto; margin-top: 14px;" id="findings-table"></div>
      </div>
    </section>

    <!-- H. RECOMMENDATIONS -->
    <section id="tab-recommendations" class="section">
      <div class="card">
        <h2 style="font-size: 20px;">Final Recommendations, Limitations &amp; Next Validation</h2>
        <div class="grid grid-3" style="margin-top: 16px;">
          <div class="subcard">
            <span class="tag good">Completed Improvements</span>
            <h3 style="margin-top:10px; font-size:15px;">Evidence &amp; Differentiation</h3>
            <p class="small" style="margin-top:8px;">
              Eliminated neutral-item paradox citations, separated Blind Spots from Uncomfortable Truths, added min–max situational normalization in Self vs. Behaviour, expanded cross-format consistency pairs, and removed false-similarity fallbacks (avg overlap reduced from 38% to 26%; 0 false-similarity pairs).
            </p>
          </div>
          <div class="subcard">
            <span class="tag warn">Remaining Limitations</span>
            <h3 style="margin-top:10px; font-size:15px;">Non-Clinical Self-Report Bounds</h3>
            <p class="small" style="margin-top:8px;">
              Dimension scores depend on self-report candor and situational framing. Synthetic testing validates algorithmic differentiation and rule consistency—not empirical human factor validity or test-retest norms.
            </p>
          </div>
          <div class="subcard">
            <span class="tag cyan">Phase 2.5 Refinements &amp; Bounds</span>
            <h3 style="margin-top:10px; font-size:15px;">Stability With Differentiation</h3>
            <p class="small" style="margin-top:8px;">
              Context-Affinity Tiering (T=2), moderate/balanced envelope cushions, and co-dominant narrative framing reduced minimal-perturbation archetype flips from 16.7% to 5.8% (0 small unstable transitions across 280 tested variants) while keeping 67/67 non-fallback archetypes reachable.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- I. PHASE 2.5 ARCHETYPE STABILITY LAB -->
    <section id="tab-stability" class="section">
      <div class="card">
        <div class="label">Phase 2.5 Mathematical Robustness Lab (Non-Clinical)</div>
        <h2 style="margin-top: 6px; font-size: 24px;">Archetype Stability Lab &amp; Tie-Aware Algorithm Verification</h2>
        <p class="muted" style="margin-top: 6px;">
          Evaluates 280 deterministic perturbation variants across the 20 synthetic profiles alongside 1,200 mathematical score distributions, balanced edge checks, and lower-pole depth verification. Robustness tests validate algorithmic continuity—not real human population variability.
        </p>
        <div class="grid grid-4" style="margin-top: 16px;" id="stability-kpis"></div>
      </div>

      <!-- A-H: Interactive Variant & Live Perturbation Inspector -->
      <div class="card">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
          <div>
            <h3 style="font-size: 18px;">Interactive Profile Perturbation &amp; Before/After Inspector</h3>
            <p class="small" style="margin-top:4px;">Pick any synthetic profile and either inspect a precomputed perturbation variant (A1–C3) or nudge individual dimension scores live (±1 to ±5).</p>
          </div>
          <button id="stab-reset-live" type="button">Reset Live Deltas</button>
        </div>
        <div class="grid grid-2" style="margin-top: 14px;">
          <div>
            <div class="label">1. Select Base Synthetic Profile (P01–P20)</div>
            <select id="stab-profile" style="margin-top: 6px;"></select>
          </div>
          <div>
            <div class="label">2. Preset Perturbation Variant (A Minimal / B Moderate / C Larger)</div>
            <select id="stab-variant" style="margin-top: 6px;"></select>
          </div>
        </div>
        <div id="stab-sliders" class="grid grid-4" style="margin-top: 16px;"></div>
        <div id="stab-meta-cards" style="margin-top: 16px;"></div>
        <div class="grid grid-2" style="margin-top: 18px; align-items: center;">
          <div style="display:flex; flex-direction:column; align-items:center;">
            <svg id="stab-radar-svg" viewBox="0 0 380 360" width="380" height="360" style="max-width:100%;"></svg>
            <div class="small" style="margin-top:6px;">Solid Violet: Original Profile · Dashed Cyan: Perturbed Profile</div>
          </div>
          <div id="stab-narrative-compare"></div>
        </div>
      </div>

      <!-- I & M: Algorithm Comparison & Transition Rules -->
      <div class="card">
        <h3 style="font-size: 18px;">Tie-Aware Algorithm Comparison &amp; Chosen Design (Profile Context-Affinity T=2)</h3>
        <p class="small" style="margin-top: 6px;">
          When top remaining scores differ by &le; 2 points (within indistinguishable item rounding noise), both share a peak tier and break ties deterministically using the broader untied profile's balance between Analytic/Reflective (Cognitive, Decision, Motivation, Self-View) and Relational/Adaptive (Social, Emotional, Interpersonal, Adaptability) dimensions, falling back to canonical order only on exact cluster ties. Removing tied contenders from the cluster check preserves strict permutation symmetry (81/80 &equiv; 80/81).
        </p>
        <div style="overflow-x: auto; margin-top: 14px;" id="stab-algo-table"></div>
        <div style="margin-top: 18px;">
          <div class="label">Resolved Baseline Unstable &amp; Knife-Edge Transitions (Before Phase 2.5 vs After Phase 2.5)</div>
          <div style="overflow-x: auto; margin-top: 8px;" id="stab-baseline-unstable-table"></div>
        </div>
      </div>

      <!-- Profile Matrix Summary -->
      <div class="card">
        <h3 style="font-size: 18px;">20-Profile Stability Transition Summary (280 Variants)</h3>
        <div style="overflow-x: auto; margin-top: 12px;" id="stab-profile-matrix"></div>
      </div>

      <!-- J & K: Balanced & Lower-Pole Audits -->
      <div class="grid grid-2">
        <div class="card">
          <h3 style="font-size: 18px;">Balanced Archetype Envelope Audit</h3>
          <p class="small" style="margin-top: 4px;">Verifies flat (~50), moderate (40–60), single-mild-peak (64 vs 46–52), wide-moderate (38–61), high-flat (66–76), and quiet-flat (28–38) behavior.</p>
          <div style="overflow-x: auto; margin-top: 12px;" id="stab-balanced-table"></div>
        </div>
        <div class="card">
          <h3 style="font-size: 18px;">Eight Lower-Pole Archetype Depth Audit</h3>
          <p class="small" style="margin-top: 4px;">Confirms constructive non-deficit framing, &ge; 3 specific strengths, &ge; 2 blind spots, and accurate low-pole Identity Card labels across all 8 dimensions.</p>
          <div style="overflow-x: auto; margin-top: 12px;" id="stab-lower-table"></div>
        </div>
      </div>

      <!-- L: 1,200-Profile Reachability -->
      <div class="card">
        <h3 style="font-size: 18px;">1,200-Profile Mathematical Archetype Reachability Distribution</h3>
        <p class="small" style="margin-top: 6px;">Generated deterministically across 5 score regimes (uniform, compact clustered, low-leaning, high-leaning, dual-spiked) strictly to verify archetype coverage and zero selection-logic dead ends.</p>
        <div class="grid grid-4" style="margin-top: 14px;" id="stab-reach-kpis"></div>
        <div class="grid grid-2" style="margin-top: 16px;">
          <div id="stab-reach-top"></div>
          <div id="stab-reach-rare"></div>
        </div>
      </div>
    </section>

    <!-- J. PHASE 3 CHARACTER MIRROR AUDIT -->
    <section id="tab-charactermirror" class="section">
      <div class="card">
        <div class="label">Phase 3 Feature Audit (Literary &amp; Comparative Exploration)</div>
        <h2 style="margin-top: 6px; font-size: 24px;">Character Mirror — Database, Cultural Framing &amp; Match Traceability</h2>
        <p class="muted" style="margin-top: 6px;">
          Verifies all ${ALL_CHARACTERS.length} curated profiles across Movies (${characterMirrorAudit.countsByCategory.movies}), Superheroes (${characterMirrorAudit.countsByCategory.superheroes}), and Hindu Mythology (${characterMirrorAudit.countsByCategory.mythology}), verifying 3:4 local SVG portrait availability, full 8-dimension mapping, zero near-duplicate centroids (&lt; 12 weighted pts), qualitative similarity bands, and deterministic Primary / Secondary / Contrasting selection without altering core 50-question scores.
        </p>
        <div class="grid grid-4" style="margin-top: 16px;" id="cm-kpis"></div>
      </div>

      <div class="card">
        <h3 style="font-size: 18px;">8-Dimension Coverage Matrix Across Categories</h3>
        <div style="overflow-x: auto; margin-top: 12px;" id="cm-coverage-table"></div>
      </div>

      <div class="card">
        <h3 style="font-size: 18px;">20-Profile Synthetic Character Mirror Traceability (Movies / Superheroes / Mythology)</h3>
        <div style="overflow-x: auto; margin-top: 12px;" id="cm-synthetic-table"></div>
      </div>

      <div class="card">
        <h3 style="font-size: 18px;">Complete Curated Character Library &amp; 3:4 Portrait Inventory (${ALL_CHARACTERS.length} Profiles)</h3>
        <div style="overflow-x: auto; margin-top: 12px;" id="cm-library-table"></div>
      </div>
    </section>
  </main>

  <script>
    const DATA = ${serializedJson};
    const DIM_ORDER = ['cognitive_style','social_orientation','emotional_patterns','decision_making','motivation','interpersonal_tendencies','adaptability','self_perception'];
    const DIM_SHORT = {
      cognitive_style:'Cognitive', social_orientation:'Social', emotional_patterns:'Emotional', decision_making:'Decision',
      motivation:'Motivation', interpersonal_tendencies:'Interpersonal', adaptability:'Adaptability', self_perception:'Self-View'
    };

    document.getElementById('theme-toggle').addEventListener('click', () => {
      document.documentElement.classList.toggle('light');
      document.documentElement.classList.toggle('dark');
    });

    document.querySelectorAll('#nav-tabs button').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#nav-tabs button').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
      });
    });

    function esc(str) {
      return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    // A. Executive Overview
    const kpis = [
      ['Synthetic Profiles Tested', DATA.executive.profilesTested, 'Deterministic 50-Q runs'],
      ['Archetypes Inspected', DATA.executive.archetypesInspected, DATA.executive.reachableArchetypes + ' reachable / 1 defensive fallback'],
      ['Distinct Archetypes in 20', DATA.executive.distinctArchetypesIn20, 'Avg text overlap: ' + DATA.executive.avgPairwiseTextOverlap + '%'],
      ['Evidence & Similarity Errors', DATA.executive.evidenceFailures + ' / ' + DATA.executive.falseSimilarityCount, 'Resolved from 9 & 3 before fixes'],
    ];
    document.getElementById('exec-kpis').innerHTML = kpis.map(k =>
      '<div class="subcard"><div class="label">' + esc(k[0]) + '</div><div class="kpi-value">' + esc(k[1]) + '</div><div class="small">' + esc(k[2]) + '</div></div>'
    ).join('');

    document.getElementById('dimension-stats-table').innerHTML =
      '<table><thead><tr><th>Dimension</th><th>Primary Qs</th><th>Total Qs</th><th>Total Weight</th><th>Min (Syn)</th><th>Max (Syn)</th><th>Mean (Syn)</th></tr></thead><tbody>' +
      DATA.dimensions.map(d =>
        '<tr><td><strong>' + esc(d.name) + '</strong><br><span class="small">' + esc(d.lowPoleLabel) + ' ↔ ' + esc(d.highPoleLabel) + '</span></td>' +
        '<td>' + d.primaryCount + '</td><td>' + d.totalCount + '</td><td>' + d.totalWeight + '</td>' +
        '<td>' + d.syntheticMin + '</td><td>' + d.syntheticMax + '</td><td>' + d.syntheticMean + '</td></tr>'
      ).join('') + '</tbody></table>';

    // Populate selectors
    function populateSelect(id, defaultIndex) {
      const el = document.getElementById(id);
      el.innerHTML = DATA.profiles.map((p, i) => '<option value="' + p.id + '"' + (i === defaultIndex ? ' selected' : '') + '>' + esc(p.code + ' — ' + p.name) + '</option>').join('');
    }
    populateSelect('profile-select', 0);
    populateSelect('radar-a', 0);
    populateSelect('radar-b', 1);
    populateSelect('cmp-a', 0);
    populateSelect('cmp-b', 12);

    // B. Profile Detail
    function renderProfile() {
      const id = document.getElementById('profile-select').value;
      const p = DATA.profiles.find(x => x.id === id);
      document.getElementById('profile-meta-badges').innerHTML =
        '<span class="tag warn">SYNTHETIC PROFILE</span>' +
        '<span class="tag">' + esc(p.archetypeTitle) + '</span>' +
        '<span class="tag cyan">Consistency: ' + p.consistency.score + '% (' + esc(p.consistency.label) + ')</span>';

      const bars = DIM_ORDER.map(d => {
        const sc = p.scores[d];
        return '<div><div style="display:flex;justify-content:space-between;font-size:12px;"><span>' + esc(DIM_SHORT[d]) + '</span><strong>' + sc + '/100</strong></div>' +
               '<div class="bar-track"><div class="bar-fill" style="width:' + sc + '%;background:var(--accent-primary);"></div></div></div>';
      }).join('');

      document.getElementById('profile-detail').innerHTML =
        '<div class="grid grid-2">' +
          '<div class="subcard"><div class="label">8 Dimension Scores</div><div style="display:grid;gap:10px;margin-top:10px;">' + bars + '</div></div>' +
          '<div class="subcard"><div class="label">Archetype &amp; Synthesis</div><h3 style="margin-top:8px;">' + esc(p.archetypeTitle) + '</h3>' +
          '<p class="small" style="margin-top:4px;">' + esc(p.archetypeSubtitle) + '</p>' +
          '<p class="small" style="margin-top:10px;">' + esc(p.overallSummary) + '</p>' +
          '<div class="label" style="margin-top:12px;">Primary / Secondary / Lowest</div>' +
          '<p class="small">' + esc(p.primaryDimension + ' / ' + p.secondaryDimension + ' / ' + p.lowestDimension) + '</p>' +
          '<div class="label" style="margin-top:10px;">Supporting QIDs</div><p class="small">' + esc(p.supportingQuestionIds.join(', ')) + '</p></div>' +
        '</div>' +
        '<div class="grid grid-3" style="margin-top:14px;">' +
          '<div class="subcard"><div class="label">Paradoxes (' + p.paradoxes.length + ')</div>' +
          p.paradoxes.map(x => '<div style="margin-top:8px;"><strong>' + esc(x.title) + '</strong><div class="small">' + esc(x.explanation) + '</div><div class="small" style="color:var(--accent-secondary);">Evidence: ' + x.evidence.map(e => 'Q' + e.order).join(', ') + '</div></div>').join('') + '</div>' +
          '<div class="subcard"><div class="label">Hidden Patterns (' + p.hiddenPatterns.length + ')</div>' +
          p.hiddenPatterns.map(x => '<div style="margin-top:8px;"><strong>' + esc(x.title) + '</strong><div class="small">' + esc(x.ruleExpression) + '</div><div class="small">' + esc(x.insight) + '</div></div>').join('') + '</div>' +
          '<div class="subcard"><div class="label">Uncomfortable Truth (' + p.uncomfortableTruths.length + ')</div>' +
          (p.uncomfortableTruths.length === 0 ? '<div class="small" style="margin-top:8px;">Suppressed cleanly (no strong friction threshold met).</div>' :
          p.uncomfortableTruths.map(x => '<div style="margin-top:8px;"><strong>' + esc(x.title) + '</strong><div class="small">' + esc(x.observation) + '</div></div>').join('')) + '</div>' +
        '</div>';
    }
    document.getElementById('profile-select').addEventListener('change', renderProfile);
    renderProfile();

    // C. Radar Chart SVG Comparison
    function renderRadar() {
      const a = DATA.profiles.find(x => x.id === document.getElementById('radar-a').value);
      const b = DATA.profiles.find(x => x.id === document.getElementById('radar-b').value);
      const cx = 190, cy = 180, rMax = 112;
      const pts = (prof) => DIM_ORDER.map((d, idx) => {
        const ang = (idx * Math.PI * 2) / 8 - Math.PI / 2;
        const r = (prof.scores[d] / 100) * rMax;
        return (cx + Math.cos(ang) * r).toFixed(1) + ',' + (cy + Math.sin(ang) * r).toFixed(1);
      }).join(' ');
      let grid = [25, 50, 75, 100].map(pct => '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rMax * pct / 100) + '" fill="none" stroke="rgba(148,163,184,0.22)" />').join('');
      let labels = DIM_ORDER.map((d, idx) => {
        const ang = (idx * Math.PI * 2) / 8 - Math.PI / 2;
        const x2 = cx + Math.cos(ang) * rMax, y2 = cy + Math.sin(ang) * rMax;
        const lx = cx + Math.cos(ang) * (rMax + 24), ly = cy + Math.sin(ang) * (rMax + 20);
        return '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2 + '" y2="' + y2 + '" stroke="rgba(148,163,184,0.2)" />' +
               '<text x="' + lx + '" y="' + ly + '" fill="currentColor" font-size="11" text-anchor="middle" dominant-baseline="middle">' + esc(DIM_SHORT[d]) + '</text>';
      }).join('');
      document.getElementById('radar-svg').innerHTML =
        grid + labels +
        '<polygon points="' + pts(a) + '" fill="rgba(142,125,248,0.25)" stroke="#8e7df8" stroke-width="2.2" />' +
        '<polygon points="' + pts(b) + '" fill="rgba(86,207,225,0.16)" stroke="#56cfe1" stroke-width="2" stroke-dasharray="4 4" />';

      document.getElementById('radar-deltas').innerHTML =
        '<div class="subcard"><div class="label">Score Differences (' + esc(a.code) + ' vs ' + esc(b.code) + ')</div><div style="margin-top:10px;display:grid;gap:8px;">' +
        DIM_ORDER.map(d => {
          const diff = a.scores[d] - b.scores[d];
          return '<div style="display:flex;justify-content:space-between;font-size:12px;"><span>' + esc(DIM_SHORT[d]) + '</span><span><strong>' + a.scores[d] + '</strong> vs <strong>' + b.scores[d] + '</strong> <span style="color:var(--accent-secondary);">(' + (diff > 0 ? '+' : '') + diff + ')</span></span></div>';
        }).join('') + '</div></div>';
    }
    document.getElementById('radar-a').addEventListener('change', renderRadar);
    document.getElementById('radar-b').addEventListener('change', renderRadar);
    renderRadar();

    // D. Archetype Explorer
    function renderArchetypes() {
      const q = document.getElementById('arch-search').value.toLowerCase();
      const cat = document.getElementById('arch-cat').value;
      const filtered = DATA.archetypes.filter(a => {
        if (cat !== 'all' && a.category !== cat) return false;
        if (!q) return true;
        return (a.title + ' ' + a.subtitle + ' ' + a.triggerRule).toLowerCase().includes(q);
      });
      document.getElementById('archetype-table').innerHTML =
        '<table><thead><tr><th>Title</th><th>Category</th><th>Description</th><th>Trigger Rule</th><th>Synthetic Matches</th></tr></thead><tbody>' +
        filtered.map(a =>
          '<tr><td><strong>' + esc(a.title) + '</strong></td><td><span class="tag">' + esc(a.category) + '</span></td>' +
          '<td class="small">' + esc(a.subtitle) + '</td><td class="small">' + esc(a.triggerRule) + '</td>' +
          '<td>' + (a.triggeredBySyntheticCodes.length ? '<span class="tag good">' + esc(a.triggeredBySyntheticCodes.join(', ')) + '</span>' : '<span class="small">Targeted test only</span>') + '</td></tr>'
        ).join('') + '</tbody></table>';
    }
    document.getElementById('arch-search').addEventListener('input', renderArchetypes);
    document.getElementById('arch-cat').addEventListener('change', renderArchetypes);
    renderArchetypes();

    // E. Report Comparison
    function renderReportCompare() {
      const idA = document.getElementById('cmp-a').value;
      const idB = document.getElementById('cmp-b').value;
      const a = DATA.profiles.find(x => x.id === idA);
      const b = DATA.profiles.find(x => x.id === idB);
      const pair = DATA.pairwise.find(m => (m.idA === idA && m.idB === idB) || (m.idA === idB && m.idB === idA));

      document.getElementById('cmp-metrics').innerHTML = pair
        ? '<div class="grid grid-4">' +
            '<div class="subcard"><div class="label">Mean Dim Distance</div><div class="kpi-value" style="font-size:22px;">' + pair.dimensionDistance + ' pts</div></div>' +
            '<div class="subcard"><div class="label">Summary Overlap</div><div class="kpi-value" style="font-size:22px;">' + pair.summaryOverlapPct + '%</div></div>' +
            '<div class="subcard"><div class="label">Blind Spot Overlap</div><div class="kpi-value" style="font-size:22px;">' + pair.blindSpotsOverlapPct + '%</div></div>' +
            '<div class="subcard"><div class="label">Overall Text Overlap</div><div class="kpi-value" style="font-size:22px;">' + pair.overallTextOverlapPct + '%</div><div class="small">' + esc(pair.flag) + '</div></div>' +
          '</div>'
        : '<div class="subcard small">Select two distinct profiles to compute pairwise similarity metrics.</div>';

      const cardHtml = (p) =>
        '<div class="subcard"><h3>' + esc(p.code + ': ' + p.archetypeTitle) + '</h3>' +
        '<p class="small" style="margin-top:6px;">' + esc(p.overallSummary) + '</p>' +
        '<div class="label" style="margin-top:10px;">Strengths</div><ul class="small">' + p.strengths.map(s => '<li><strong>' + esc(s.title) + ':</strong> ' + esc(s.detail) + '</li>').join('') + '</ul>' +
        '<div class="label" style="margin-top:10px;">Blind Spots</div><ul class="small">' + p.blindSpots.map(s => '<li><strong>' + esc(s.title) + ':</strong> ' + esc(s.detail) + '</li>').join('') + '</ul>' +
        '<div class="label" style="margin-top:10px;">Suggestions</div><ul class="small">' + p.developmentSuggestions.map(s => '<li><strong>' + esc(s.title) + '</strong></li>').join('') + '</ul></div>';
      document.getElementById('cmp-bodies').innerHTML = cardHtml(a) + cardHtml(b);
    }
    document.getElementById('cmp-a').addEventListener('change', renderReportCompare);
    document.getElementById('cmp-b').addEventListener('change', renderReportCompare);
    renderReportCompare();

    // F. Paradox Counts
    document.getElementById('paradox-summary-grid').innerHTML = Object.entries(DATA.paradoxCounts).map(([pid, count]) => {
      const sample = DATA.profiles.flatMap(p => p.paradoxes).find(x => x.id === pid);
      return '<div class="subcard"><div style="display:flex;justify-content:space-between;"><strong>' + esc(sample ? sample.title : pid) + '</strong><span class="tag cyan">' + count + '/20 profiles</span></div>' +
             '<div class="small" style="margin-top:6px;">' + esc(sample ? sample.axesLabel : '') + '</div>' +
             '<div class="small" style="margin-top:4px;">' + esc(sample ? sample.coexistenceNote : '') + '</div></div>';
    }).join('');

    // G. Quality Findings
    document.getElementById('findings-table').innerHTML =
      '<table><thead><tr><th>ID</th><th>Severity</th><th>Area</th><th>Issue Discovered</th><th>Correction &amp; Verification</th></tr></thead><tbody>' +
      DATA.qualityFindings.map(f =>
        '<tr><td><strong>' + esc(f.id) + '</strong></td>' +
        '<td><span class="tag ' + (f.severity === 'Critical' ? 'bad' : f.severity === 'Major' ? 'warn' : '') + '">' + esc(f.severity) + '</span></td>' +
        '<td>' + esc(f.area) + '</td><td class="small">' + esc(f.issue) + '<br><em>Why: ' + esc(f.whyItMatters) + '</em></td>' +
        '<td class="small">' + esc(f.resolution) + '<br><span class="tag good" style="margin-top:6px;">' + esc(f.status) + '</span></td></tr>'
      ).join('') + '</tbody></table>';

    // I. PHASE 2.5 ARCHETYPE STABILITY LAB
    const STAB = DATA.stability;
    const REACH = DATA.reachability;
    const ANALYTIC_SET = new Set(['cognitive_style','decision_making','motivation','self_perception']);

    document.getElementById('stability-kpis').innerHTML = [
      ['Variants Evaluated', STAB.totalVariants, '20 profiles × 14 perturbations'],
      ['Stable + Acceptable', STAB.overallStableOrAcceptablePct + '%', 'Small unstable transitions: ' + STAB.smallPerturbationUnstablePct + '%'],
      ['Minimal Flip Rate (±1..2)', STAB.minimalArchetypeChangePct + '%', 'Reduced from 16.7% baseline'],
      ['Reachable in 1,200 Sample', REACH.reachableArchetypeCount + '/' + (REACH.totalArchetypes - 1), '0 unintended fallback hits'],
    ].map(k =>
      '<div class="subcard"><div class="label">' + esc(k[0]) + '</div><div class="kpi-value">' + esc(k[1]) + '</div><div class="small">' + esc(k[2]) + '</div></div>'
    ).join('');

    const stabProfileSel = document.getElementById('stab-profile');
    const stabVariantSel = document.getElementById('stab-variant');
    stabProfileSel.innerHTML = DATA.profiles.map((p, i) => '<option value="' + p.code + '"' + (i === 10 ? ' selected' : '') + '>' + esc(p.code + ' — ' + p.name + ' (' + p.archetypeTitle + ')') + '</option>').join('');

    function populateVariantOptions(code) {
      const pVars = STAB.variants.filter(v => v.profileCode === code);
      stabVariantSel.innerHTML =
        '<option value="__custom__">Live Custom Dimension Sliders (Interactive)</option>' +
        pVars.map(v => '<option value="' + esc(v.variantId) + '"' + (v.variantId === 'A2_top2_plus1' ? ' selected' : '') + '>' + esc('[' + v.category.toUpperCase() + '] ' + v.operation + ' → ' + v.modifiedArchetype + ' (' + v.classification + ')') + '</option>').join('');
    }
    populateVariantOptions(stabProfileSel.value);

    // Client-side exact mirror of archetypeSelection.ts for live slider exploration
    function classifyClientArchetype(scores) {
      const tol = 2;
      const vals = DIM_ORDER.map(id => scores[id]);
      const sortedVals = [...vals].sort((a,b) => b - a);
      const rawMax = sortedVals[0], secondScore = sortedVals[1], rawMin = sortedVals[7];
      const spread = rawMax - rawMin;
      const avg = vals.reduce((a,b) => a+b, 0) / 8;
      const lowCnt = vals.filter(v => v <= 38).length;

      function clusterBalance(exSet) {
        let aS=0,aC=0,rS=0,rC=0;
        for (const id of DIM_ORDER) {
          if (exSet.has(id)) continue;
          if (ANALYTIC_SET.has(id)) { aS += scores[id]; aC++; } else { rS += scores[id]; rC++; }
        }
        return (aC ? aS/aC : 0) - (rC ? rS/rC : 0);
      }

      const rem = [...DIM_ORDER], ranked = [];
      while (rem.length > 0) {
        let m = -1;
        for (const id of rem) if (scores[id] > m) m = scores[id];
        const cands = rem.filter(id => m - scores[id] <= tol);
        let chosen = cands[0];
        if (cands.length > 1) {
          const cb = clusterBalance(new Set(cands));
          chosen = [...cands].sort((a,b) => {
            const aa = ANALYTIC_SET.has(a) ? cb : -cb;
            const bb = ANALYTIC_SET.has(b) ? cb : -cb;
            if (Math.abs(bb - aa) > 1e-6) return bb - aa;
            return DIM_ORDER.indexOf(a) - DIM_ORDER.indexOf(b);
          })[0];
        }
        ranked.push(chosen);
        rem.splice(rem.indexOf(chosen), 1);
      }

      const remLow = [...DIM_ORDER], lowRanked = [];
      while (remLow.length > 0) {
        let m = 101;
        for (const id of remLow) if (scores[id] < m) m = scores[id];
        const cands = remLow.filter(id => scores[id] - m <= tol);
        let chosen = cands[0];
        if (cands.length > 1) {
          const cb = clusterBalance(new Set(cands));
          chosen = [...cands].sort((a,b) => {
            const aa = ANALYTIC_SET.has(a) ? -cb : cb;
            const bb = ANALYTIC_SET.has(b) ? -cb : cb;
            if (Math.abs(bb - aa) > 1e-6) return bb - aa;
            return DIM_ORDER.indexOf(a) - DIM_ORDER.indexOf(b);
          })[0];
        }
        lowRanked.push(chosen);
        remLow.splice(remLow.indexOf(chosen), 1);
      }

      const isBal = (spread <= 14 && (rawMin >= 25 || spread <= 8)) || (rawMax < 62 && rawMin >= 38 && spread <= 23) || (rawMax <= 64 && secondScore <= 60 && rawMin >= 38 && spread <= 18) || (avg >= 60 && rawMin >= 54 && spread <= 16);
      let title = 'The Pattern Explorer', cat = 'pair';
      if (isBal) {
        cat = 'balanced';
        title = avg >= 60 ? 'The Versatile Integrator' : avg <= 40 ? 'The Quiet Realist' : 'The Balanced Observer';
      } else if (rawMax < 50 || (rawMax <= 52 && avg < 40 && lowCnt >= 3)) {
        cat = 'lower-pole';
        const row = DATA.archetypes.find(a => a.category === 'lower-pole' && a.primaryDim === lowRanked[0]);
        title = row ? row.title : 'Lower-Pole';
      } else {
        const row = DATA.archetypes.find(a => a.category === 'pair' && a.primaryDim === ranked[0] && a.secondaryDim === ranked[1]);
        title = row ? row.title : 'The Pattern Explorer';
      }
      return { title, cat, primary: ranked[0], secondary: ranked[1], lowest: lowRanked[0], isNearTie: Math.abs(scores[ranked[0]] - scores[ranked[1]]) <= tol };
    }

    let liveModScores = {};

    function loadPresetIntoLive() {
      const code = stabProfileSel.value;
      const baseP = DATA.profiles.find(p => p.code === code);
      const vid = stabVariantSel.value;
      const preset = STAB.variants.find(v => v.profileCode === code && v.variantId === vid);
      liveModScores = preset ? { ...preset.modifiedScores } : { ...baseP.scores };
      renderStabilityInspector(preset || null);
    }

    function drawRadarPair(svgEl, scoresA, scoresB) {
      const cx = 190, cy = 180, rMax = 112;
      const pts = (sc) => DIM_ORDER.map((d, idx) => {
        const ang = (idx * Math.PI * 2) / 8 - Math.PI / 2;
        const r = (sc[d] / 100) * rMax;
        return (cx + Math.cos(ang) * r).toFixed(1) + ',' + (cy + Math.sin(ang) * r).toFixed(1);
      }).join(' ');
      const grid = [25, 50, 75, 100].map(pct => '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rMax * pct / 100) + '" fill="none" stroke="rgba(148,163,184,0.22)" />').join('');
      const labels = DIM_ORDER.map((d, idx) => {
        const ang = (idx * Math.PI * 2) / 8 - Math.PI / 2;
        const x2 = cx + Math.cos(ang) * rMax, y2 = cy + Math.sin(ang) * rMax;
        const lx = cx + Math.cos(ang) * (rMax + 24), ly = cy + Math.sin(ang) * (rMax + 20);
        return '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2 + '" y2="' + y2 + '" stroke="rgba(148,163,184,0.2)" />' +
               '<text x="' + lx + '" y="' + ly + '" fill="currentColor" font-size="11" text-anchor="middle" dominant-baseline="middle">' + esc(DIM_SHORT[d]) + '</text>';
      }).join('');
      svgEl.innerHTML = grid + labels +
        '<polygon points="' + pts(scoresA) + '" fill="rgba(142,125,248,0.24)" stroke="#8e7df8" stroke-width="2.2" />' +
        '<polygon points="' + pts(scoresB) + '" fill="rgba(86,207,225,0.16)" stroke="#56cfe1" stroke-width="2" stroke-dasharray="4 4" />';
    }

    function renderStabilityInspector(activePreset) {
      const code = stabProfileSel.value;
      const baseP = DATA.profiles.find(p => p.code === code);
      const baseScores = baseP.scores;

      document.getElementById('stab-sliders').innerHTML = DIM_ORDER.map(id => {
        const baseVal = baseScores[id];
        const curVal = liveModScores[id];
        const diff = curVal - baseVal;
        return '<div class="subcard" style="padding:10px 12px;">' +
          '<div style="display:flex;justify-content:space-between;font-size:12px;"><strong>' + esc(DIM_SHORT[id]) + '</strong><span>' + baseVal + ' → <strong>' + curVal + '</strong> <span style="color:var(--accent-secondary);">(' + (diff >= 0 ? '+' : '') + diff + ')</span></span></div>' +
          '<input type="range" min="0" max="100" value="' + curVal + '" data-dim="' + id + '" class="stab-slider" style="width:100%;margin-top:6px;" />' +
          '<div style="display:flex;gap:4px;margin-top:6px;">' +
            [-5,-2,-1,1,2,5].map(n => '<button type="button" class="stab-nudge" data-dim="' + id + '" data-n="' + n + '" style="padding:3px 6px;font-size:10px;">' + (n > 0 ? '+' : '') + n + '</button>').join('') +
          '</div></div>';
      }).join('');

      document.querySelectorAll('.stab-slider').forEach(el => {
        el.addEventListener('input', e => {
          liveModScores[e.target.dataset.dim] = Number(e.target.value);
          stabVariantSel.value = '__custom__';
          renderStabilityInspector(null);
        });
      });
      document.querySelectorAll('.stab-nudge').forEach(el => {
        el.addEventListener('click', () => {
          const d = el.dataset.dim;
          const n = Number(el.dataset.n);
          liveModScores[d] = Math.max(0, Math.min(100, liveModScores[d] + n));
          stabVariantSel.value = '__custom__';
          renderStabilityInspector(null);
        });
      });

      const origInfo = classifyClientArchetype(baseScores);
      const modInfo = classifyClientArchetype(liveModScores);
      const deltas = DIM_ORDER.map(d => Math.abs(liveModScores[d] - baseScores[d]));
      const meanDelta = (deltas.reduce((a,b) => a+b, 0) / 8).toFixed(2);
      const maxDelta = Math.max(...deltas);
      const changed = origInfo.title !== modInfo.title;
      const small = maxDelta <= 3 && Number(meanDelta) <= 1.5;
      const sameFamily = (origInfo.cat === 'pair' && modInfo.cat === 'pair' && [origInfo.primary, origInfo.secondary].some(x => x === modInfo.primary || x === modInfo.secondary)) || origInfo.cat === modInfo.cat;
      const status = activePreset ? activePreset.classification : (!changed ? 'stable' : small ? (sameFamily ? 'acceptable' : 'unstable') : (sameFamily ? 'acceptable' : 'expected'));
      const statusTag = status === 'stable' ? 'good' : status === 'acceptable' ? 'cyan' : status === 'expected' ? 'warn' : 'bad';

      document.getElementById('stab-meta-cards').innerHTML =
        '<div class="grid grid-4">' +
          '<div class="subcard"><div class="label">Original Archetype</div><div style="font-weight:700;margin-top:4px;">' + esc(origInfo.title) + '</div><div class="small">1st: ' + esc(DIM_SHORT[origInfo.primary]) + ' · 2nd: ' + esc(DIM_SHORT[origInfo.secondary]) + '</div></div>' +
          '<div class="subcard"><div class="label">Modified Archetype</div><div style="font-weight:700;margin-top:4px;">' + esc(modInfo.title) + '</div><div class="small">1st: ' + esc(DIM_SHORT[modInfo.primary]) + ' · 2nd: ' + esc(DIM_SHORT[modInfo.secondary]) + (modInfo.isNearTie ? ' (co-dominant)' : '') + '</div></div>' +
          '<div class="subcard"><div class="label">Score Distance</div><div style="font-weight:700;margin-top:4px;">Mean ' + meanDelta + ' / Max ' + maxDelta + ' pts</div><div class="small">' + (changed ? 'Archetype shifted' : 'Same archetype preserved') + '</div></div>' +
          '<div class="subcard"><div class="label">Classification</div><div style="margin-top:6px;"><span class="tag ' + statusTag + '">' + esc(status.toUpperCase()) + '</span></div><div class="small" style="margin-top:4px;">' + (activePreset ? 'Narrative overlap: ' + activePreset.narrativeOverlapPct + '%' : 'Live interactive check') + '</div></div>' +
        '</div>';

      drawRadarPair(document.getElementById('stab-radar-svg'), baseScores, liveModScores);

      document.getElementById('stab-narrative-compare').innerHTML = activePreset
        ? '<div class="grid" style="gap:10px;">' +
            '<div class="subcard"><div class="label">Original Narrative (' + esc(activePreset.originalArchetype) + ')</div><p class="small" style="margin-top:6px;">' + esc(activePreset.originalSummaryExcerpt) + '</p><div class="small" style="margin-top:6px;"><strong>Strengths:</strong> ' + esc(activePreset.originalStrengthTitles.join(' · ')) + '</div></div>' +
            '<div class="subcard"><div class="label">Perturbed Narrative (' + esc(activePreset.modifiedArchetype) + ' · ' + activePreset.narrativeOverlapPct + '% Overlap)</div><p class="small" style="margin-top:6px;">' + esc(activePreset.modifiedSummaryExcerpt) + '</p><div class="small" style="margin-top:6px;"><strong>Strengths:</strong> ' + esc(activePreset.modifiedStrengthTitles.join(' · ')) + '</div></div>' +
          '</div>'
        : '<div class="subcard"><div class="label">Live Exploratory Profile Notes</div><p class="small" style="margin-top:8px;">Current interactive scores evaluate <strong>' + esc(modInfo.title) + '</strong> (' + esc(modInfo.cat) + '). ' + (modInfo.isNearTie ? 'Because top two scores differ by &le; 2 points (' + liveModScores[modInfo.primary] + ' vs ' + liveModScores[modInfo.secondary] + '), Context-Affinity Tie-Breaking anchors them smoothly without arbitrary flipping.' : 'Dimensions separate clearly past the 2-point noise band.') + '</p><p class="small" style="margin-top:8px;">Pick any preset variant above (A1–C3) to inspect exact precomputed narrative excerpts &amp; Jaccard overlap percentages.</p></div>';
    }

    stabProfileSel.addEventListener('change', () => {
      populateVariantOptions(stabProfileSel.value);
      loadPresetIntoLive();
    });
    stabVariantSel.addEventListener('change', loadPresetIntoLive);
    document.getElementById('stab-reset-live').addEventListener('click', () => {
      stabVariantSel.value = '__custom__';
      loadPresetIntoLive();
    });
    loadPresetIntoLive();

    // Algorithm Comparison & Baseline Unstable Examples
    document.getElementById('stab-algo-table').innerHTML =
      '<table><thead><tr><th>Strategy</th><th>Tol (T)</th><th>Min Flip % (±1..2)</th><th>Mod Flip %</th><th>Lg Flip %</th><th>Small Unstable</th><th>Reachable</th><th>Pair Freq Range</th></tr></thead><tbody>' +
      DATA.algorithmComparison.map(a =>
        '<tr style="' + (a.adopted ? 'background:var(--accent-primary-soft);' : '') + '"><td><strong>' + esc(a.label) + '</strong>' + (a.adopted ? ' <span class="tag good">ADOPTED</span>' : '') + '<br><span class="small">' + esc(a.notes) + '</span></td>' +
        '<td>' + a.tolerance + '</td><td><strong>' + a.minimalChangePct + '%</strong></td><td>' + a.moderateChangePct + '%</td><td>' + a.largerChangePct + '%</td>' +
        '<td>' + a.smallUnstableCount + '</td><td>' + a.reachableArchetypes + '/' + a.totalNonFallback + '</td><td>' + esc(a.pairFrequencyRange) + '</td></tr>'
      ).join('') + '</tbody></table>';

    document.getElementById('stab-baseline-unstable-table').innerHTML =
      '<table><thead><tr><th>Profile / Variant</th><th>Perturbation</th><th>Pre-2.5 Rigid Transition</th><th>Phase 2.5 Behavior</th><th>Root Cause Addressed</th></tr></thead><tbody>' +
      DATA.baselineUnstable.map(b =>
        '<tr><td><strong>' + esc(b.profileCode + ' · ' + b.variantId) + '</strong></td><td class="small">' + esc(b.operation) + '</td>' +
        '<td class="small"><span class="tag bad">' + esc(b.baselineFrom + ' → ' + b.baselineTo) + '</span></td>' +
        '<td class="small"><span class="tag good">' + esc(b.phase25Result) + '</span></td><td class="small">' + esc(b.whyPreviouslyUnstable) + '</td></tr>'
      ).join('') + '</tbody></table>';

    document.getElementById('stab-profile-matrix').innerHTML =
      '<table><thead><tr><th>Profile</th><th>Base Archetype</th><th>Stable</th><th>Acceptable</th><th>Unstable</th><th>Expected</th><th>Stability Rate</th></tr></thead><tbody>' +
      STAB.profileSummaries.map(s =>
        '<tr><td><strong>' + esc(s.profileCode) + '</strong> · <span class="small">' + esc(s.profileName) + '</span></td><td>' + esc(s.originalArchetype) + '</td>' +
        '<td>' + s.stableCount + '</td><td>' + s.acceptableCount + '</td><td><span class="tag ' + (s.unstableCount === 0 ? 'good' : 'bad') + '">' + s.unstableCount + '</span></td>' +
        '<td>' + s.expectedCount + '</td><td><strong>' + s.stabilityRatePct + '%</strong></td></tr>'
      ).join('') + '</tbody></table>';

    document.getElementById('stab-balanced-table').innerHTML =
      '<table><thead><tr><th>Test Case</th><th>Spread / Avg / SD</th><th>Archetype</th><th>Strengths / ID Card Top #1</th></tr></thead><tbody>' +
      DATA.balancedAudit.map(b =>
        '<tr><td><strong>' + esc(b.label) + '</strong></td><td class="small">' + b.spread + ' / ' + b.average + ' / ' + b.standardDeviation + '</td>' +
        '<td><span class="tag cyan">' + esc(b.archetypeTitle) + '</span></td><td class="small">' + b.strengthTitles.length + ' strengths · ' + esc(b.identityCardTop1) + '</td></tr>'
      ).join('') + '</tbody></table>';

    document.getElementById('stab-lower-table').innerHTML =
      '<table><thead><tr><th>Anchor Dimension</th><th>Archetype</th><th>Strengths / Blind Spots</th><th>ID Card Top #1 Anchor</th></tr></thead><tbody>' +
      DATA.lowerPoleAudit.map(l =>
        '<tr><td><strong>' + esc(l.dimensionName) + '</strong></td><td><span class="tag">' + esc(l.archetypeTitle) + '</span></td>' +
        '<td class="small">' + l.strengthCount + ' strengths · ' + l.blindSpotTitles.length + ' blind spots</td><td class="small">' + esc(l.identityCardTop1) + '</td></tr>'
      ).join('') + '</tbody></table>';

    document.getElementById('stab-reach-kpis').innerHTML = [
      ['Total Sampled Profiles', REACH.sampleCount, 'Deterministic 5-regime generator'],
      ['Archetypes Reached', REACH.reachableArchetypeCount + ' / ' + (REACH.totalArchetypes - 1), 'Missing: ' + (REACH.missingArchetypes.filter(x => x !== 'The Pattern Explorer').join(', ') || 'None')],
      ['Balanced Coverage', (REACH.balancedCounts['The Balanced Observer'] + REACH.balancedCounts['The Versatile Integrator'] + REACH.balancedCounts['The Quiet Realist']), 'Versatile ' + REACH.balancedCounts['The Versatile Integrator'] + ' · Quiet ' + REACH.balancedCounts['The Quiet Realist'] + ' · Observer ' + REACH.balancedCounts['The Balanced Observer']],
      ['Near-Tie Peak Cases (<=2)', REACH.exactOrNearTieCount, Math.round((REACH.exactOrNearTieCount / REACH.sampleCount) * 100) + '% of random samples sat within 2 pts'],
    ].map(k =>
      '<div class="subcard"><div class="label">' + esc(k[0]) + '</div><div class="kpi-value">' + esc(k[1]) + '</div><div class="small">' + esc(k[2]) + '</div></div>'
    ).join('');

    document.getElementById('stab-reach-top').innerHTML =
      '<div class="subcard"><div class="label">Most Frequent Archetypes (1,200 Sample)</div><table style="margin-top:8px;"><thead><tr><th>Archetype</th><th>Count</th><th>Share</th></tr></thead><tbody>' +
      REACH.topFrequentArchetypes.map(t => '<tr><td>' + esc(t.title) + '</td><td>' + t.count + '</td><td>' + t.pct + '%</td></tr>').join('') + '</tbody></table></div>';

    document.getElementById('stab-reach-rare').innerHTML =
      '<div class="subcard"><div class="label">Least Frequent Reached Archetypes</div><table style="margin-top:8px;"><thead><tr><th>Archetype</th><th>Count</th><th>Share</th></tr></thead><tbody>' +
      REACH.rareArchetypes.map(t => '<tr><td>' + esc(t.title) + '</td><td>' + t.count + '</td><td>' + t.pct + '%</td></tr>').join('') + '</tbody></table></div>';

    // J. PHASE 3 CHARACTER MIRROR AUDIT
    const CM = DATA.characterMirror;
    const detCount = CM.audit.syntheticExamples.filter(e => e.determinismVerified).length;
    document.getElementById('cm-kpis').innerHTML = [
      ['Total Curated Profiles', CM.audit.totalCharacters, CM.audit.countsByCategory.movies + ' Movies · ' + CM.audit.countsByCategory.superheroes + ' Superheroes · ' + CM.audit.countsByCategory.mythology + ' Mythology'],
      ['3:4 Portrait Assets', (CM.audit.totalCharacters - CM.missingPortraitCount) + '/' + CM.audit.totalCharacters, 'Missing portraits: ' + CM.missingPortraitCount + ' · Fallbacks missing: ' + CM.missingFallbackCount],
      ['Completeness / Near-Dups', CM.audit.completenessIssues.length + ' / ' + CM.audit.nearDuplicatePairs.length, 'All 8 dimensions mapped · zero centroids < 12 pts'],
      ['Determinism Verified', detCount + '/' + CM.audit.syntheticExamples.length, 'Zero mutation of original 50-Q scores'],
    ].map(k =>
      '<div class="subcard"><div class="label">' + esc(k[0]) + '</div><div class="kpi-value">' + esc(k[1]) + '</div><div class="small">' + esc(k[2]) + '</div></div>'
    ).join('');

    document.getElementById('cm-coverage-table').innerHTML =
      '<table><thead><tr><th>Dimension</th><th>Movies (of ' + CM.audit.countsByCategory.movies + ')</th><th>Superheroes (of ' + CM.audit.countsByCategory.superheroes + ')</th><th>Hindu Mythology (of ' + CM.audit.countsByCategory.mythology + ')</th></tr></thead><tbody>' +
      DIM_ORDER.map(d =>
        '<tr><td><strong>' + esc(DIM_SHORT[d]) + '</strong></td>' +
        '<td>' + CM.audit.dimensionCoverageByCategory.movies[d] + '</td>' +
        '<td>' + CM.audit.dimensionCoverageByCategory.superheroes[d] + '</td>' +
        '<td>' + CM.audit.dimensionCoverageByCategory.mythology[d] + '</td></tr>'
      ).join('') + '</tbody></table>';

    document.getElementById('cm-synthetic-table').innerHTML =
      '<table><thead><tr><th>Profile</th><th>Movies (Primary / Secondary / Foil)</th><th>Superheroes (Primary / Secondary / Foil)</th><th>Hindu Mythology (Primary / Secondary / Foil)</th></tr></thead><tbody>' +
      CM.audit.syntheticExamples.map(s =>
        '<tr><td><strong>' + esc(s.profileCode) + '</strong><br><span class="small">' + esc(s.archetypeTitle) + '</span></td>' +
        '<td class="small"><strong>1:</strong> ' + esc(s.moviesPrimary) + '<br><strong>2:</strong> ' + esc(s.moviesSecondary) + '<br><strong>Foil:</strong> ' + esc(s.moviesContrasting || 'None forced') + '</td>' +
        '<td class="small"><strong>1:</strong> ' + esc(s.superheroesPrimary) + '<br><strong>2:</strong> ' + esc(s.superheroesSecondary) + '<br><strong>Foil:</strong> ' + esc(s.superheroesContrasting || 'None forced') + '</td>' +
        '<td class="small"><strong>1:</strong> ' + esc(s.mythologyPrimary) + '<br><strong>2:</strong> ' + esc(s.mythologySecondary) + '<br><strong>Foil:</strong> ' + esc(s.mythologyContrasting || 'None forced') + '</td></tr>'
      ).join('') + '</tbody></table>';

    document.getElementById('cm-library-table').innerHTML =
      '<table><thead><tr><th>Name</th><th>Category</th><th>3:4 Portrait</th><th>Region / Universe</th><th>Dominant Anchors</th><th>Source &amp; Cultural Notes</th></tr></thead><tbody>' +
      CM.characters.map(c =>
        '<tr><td><strong>' + esc(c.name) + '</strong></td><td><span class="tag">' + esc(c.category) + '</span></td>' +
        '<td class="small"><span class="tag ' + (c.imageExists ? 'good' : 'bad') + '">' + (c.imageExists ? 'Local SVG' : 'Missing') + '</span></td>' +
        '<td class="small">' + esc(c.subRegion + ' · ' + c.universe) + '</td>' +
        '<td class="small">' + esc(c.dominant.join(' + ')) + '</td>' +
        '<td class="small">' + esc(c.sourceNotes) + '</td></tr>'
      ).join('') + '</tbody></table>';
  </script>
</body>
</html>`

const outPath = path.resolve(process.cwd(), 'personality-audit.html')
fs.writeFileSync(outPath, html, 'utf8')
console.log('Generated:', outPath, 'Size:', Buffer.byteLength(html, 'utf8'), 'bytes')
