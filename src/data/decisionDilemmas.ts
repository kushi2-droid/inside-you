import type { DecisionDilemma } from '../types/assessment.ts'

export const DECISION_DILEMMAS: DecisionDilemma[] = [
  {
    id: 'dilemma_1',
    title: 'The Unfinished Blueprint vs. Immediate Opportunity',
    category: 'Career & Timing',
    scenario:
      'A compelling opportunity opens up unexpectedly—a role, creative collaboration, or trip—requiring a yes or no by tomorrow morning. Your current plan feels safe and solid, yet incomplete information surrounds the new option.',
    choices: [
      {
        id: 'a',
        label: 'Spend tonight mapping worst-case downsides and exit clauses; say yes only if the risk stays bounded.',
        reflectedTendencies: [
          { dimensionId: 'decision_making', direction: 'Deliberate consequence mapping', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Structured flexibility', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Protects you from blind spots and impulsive regret, though fast-moving peers may view caution as hesitation.',
        followUpQuestion: 'What specific evidence would let you decide calmly without infinite research?',
      },
      {
        id: 'b',
        label: 'Say yes on intuition—opportunities rarely arrive neatly packaged, and you trust yourself to adapt.',
        reflectedTendencies: [
          { dimensionId: 'adaptability', direction: 'High change readiness', strength: 'primary' },
          { dimensionId: 'decision_making', direction: 'Intuitive rapid commitment', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Captures rare asymmetric upside and momentum, while accepting greater short-term friction or ambiguity.',
        followUpQuestion: 'What small safeguard can you keep in place if assumptions shift next month?',
      },
      {
        id: 'c',
        label: 'Decline politely to protect the steady commitments and momentum you already built.',
        reflectedTendencies: [
          { dimensionId: 'motivation', direction: 'Long-horizon commitment', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Preference for continuity', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Preserves focus and prevents shiny-object drift, though occasionally closes doors that looked uncertain at first.',
        followUpQuestion: 'Are you declining out of genuine alignment—or mostly to avoid short-term disruption?',
      },
      {
        id: 'd',
        label: 'Call two trusted people whose judgment you respect and talk the dilemma aloud before choosing.',
        reflectedTendencies: [
          { dimensionId: 'social_orientation', direction: 'Collaborative processing', strength: 'primary' },
          { dimensionId: 'interpersonal_tendencies', direction: 'Perspective-seeking trust', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Surfaces blind angles quickly, provided outside opinions do not drown out your own quieter criteria.',
        followUpQuestion: 'Which voice are you hoping will confirm what you already lean toward?',
      },
    ],
  },
  {
    id: 'dilemma_2',
    title: 'Honesty That Riskily Disrupts Harmony',
    category: 'Relationships & Boundaries',
    scenario:
      'A close collaborator or friend presents work they are visibly proud of before sharing it publicly. You notice a major conceptual flaw that could embarrass them later—but pointing it out right now will clearly deflate their excitement.',
    choices: [
      {
        id: 'a',
        label: 'Ask gentle exploratory questions that help them spot the flaw themselves before you state it directly.',
        reflectedTendencies: [
          { dimensionId: 'interpersonal_tendencies', direction: 'Tactful perspective-taking', strength: 'primary' },
          { dimensionId: 'emotional_patterns', direction: 'High empathic pacing', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Preserves dignity and ownership simultaneously, though indirect questions can miss the mark if time is short.',
        followUpQuestion: 'If they miss your hint, are you willing to name the issue clearly anyway?',
      },
      {
        id: 'b',
        label: 'Acknowledge their effort warmly, then lay out the exact flaw plainly so they avoid public fallout.',
        reflectedTendencies: [
          { dimensionId: 'self_perception', direction: 'Direct value alignment', strength: 'primary' },
          { dimensionId: 'cognitive_style', direction: 'Clarity-first honesty', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Prioritizes long-term integrity over short-term comfort; requires steady emotional bandwidth if they react defensively.',
        followUpQuestion: 'Are you delivering truth to protect them—or to satisfy your own precision?',
      },
      {
        id: 'c',
        label: 'Offer light encouragement now and wait until tomorrow when the initial high has settled.',
        reflectedTendencies: [
          { dimensionId: 'emotional_patterns', direction: 'Measured timing & regulation', strength: 'primary' },
          { dimensionId: 'decision_making', direction: 'Strategic pacing', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Avoids bruising the moment while staying constructive, as long as you actually follow up before they ship.',
        followUpQuestion: 'Is waiting serving their readiness—or helping you postpone an awkward moment?',
      },
      {
        id: 'd',
        label: 'Stay supportive and withhold the critique unless they explicitly ask for deep feedback.',
        reflectedTendencies: [
          { dimensionId: 'interpersonal_tendencies', direction: 'Harmony & boundary caution', strength: 'primary' },
          { dimensionId: 'social_orientation', direction: 'Low friction engagement', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Keeps immediate warmth intact, though unspoken reservations can quietly erode candor over time.',
        followUpQuestion: 'What kind of honesty would you want from a friend if the roles were reversed?',
      },
    ],
  },
  {
    id: 'dilemma_3',
    title: 'Invisible Progress vs. Visible Shortcut',
    category: 'Motivation & Mastery',
    scenario:
      'You are midway through building a hard skill or creative project. You can take a shortcut that delivers an impressive-looking surface result this week, or keep grinding on fundamentals nobody will applaud for months.',
    choices: [
      {
        id: 'a',
        label: 'Stay on the deeper fundamentals—real craftsmanship matters to you more than quick applause.',
        reflectedTendencies: [
          { dimensionId: 'motivation', direction: 'Intrinsic mastery drive', strength: 'primary' },
          { dimensionId: 'self_perception', direction: 'Internal standards', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Builds durable skill and quiet confidence, though long stretches without feedback can test stamina.',
        followUpQuestion: 'How will you keep your energy steady during quiet months without external praise?',
      },
      {
        id: 'b',
        label: 'Ship the visible version now to gather real-world feedback, then strengthen fundamentals underneath.',
        reflectedTendencies: [
          { dimensionId: 'adaptability', direction: 'Iterative pragmatism', strength: 'primary' },
          { dimensionId: 'cognitive_style', direction: 'Hypothesis-in-motion', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Combines external momentum with real feedback, provided you actually return to deepen the foundation.',
        followUpQuestion: 'Once external praise arrives, will you still invest in the unglamorous core?',
      },
      {
        id: 'c',
        label: 'Take the visible shortcut—momentum and recognition keep your engagement alive.',
        reflectedTendencies: [
          { dimensionId: 'motivation', direction: 'Reward & momentum sensitivity', strength: 'primary' },
          { dimensionId: 'social_orientation', direction: 'External audience energy', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Sustains enthusiasm and avoids perfectionist stalling, though shallow roots can wobble under harder tests.',
        followUpQuestion: 'Where does visibility genuinely serve your goal versus masking impatience?',
      },
    ],
  },
  {
    id: 'dilemma_4',
    title: 'When Everyone Disagrees in Your Space',
    category: 'Group Dynamics',
    scenario:
      'During a group planning session, two vocal voices pull in opposite directions while quieter members check out. Tension is rising and the meeting has twenty minutes left.',
    choices: [
      {
        id: 'a',
        label: 'Interrupt kindly, summarize both sides neutrally, and invite the quieter members into the room.',
        reflectedTendencies: [
          { dimensionId: 'social_orientation', direction: 'Active group facilitation', strength: 'primary' },
          { dimensionId: 'interpersonal_tendencies', direction: 'Inclusive mediation', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Restores balance and broad ownership quickly, though stepping into the middle carries social exposure.',
        followUpQuestion: 'What helps you facilitate without taking over ownership from the group?',
      },
      {
        id: 'b',
        label: 'Propose an objective two-criterion matrix on a shared note so debate moves from ego to trade-offs.',
        reflectedTendencies: [
          { dimensionId: 'decision_making', direction: 'Criteria-anchored judgment', strength: 'primary' },
          { dimensionId: 'cognitive_style', direction: 'Analytical framing', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Cuts through noisy deadlock effectively, though purely analytical reframing can miss underlying emotional stakes.',
        followUpQuestion: 'Is the conflict actually about logic—or an unspoken question of trust or territory?',
      },
      {
        id: 'c',
        label: 'Stay quiet during the heat, then message the key people thoughtfully afterward to propose clarity.',
        reflectedTendencies: [
          { dimensionId: 'social_orientation', direction: 'Selective 1-on-1 depth', strength: 'primary' },
          { dimensionId: 'emotional_patterns', direction: 'Reflective pacing', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Avoids adding fuel to noisy debate and produces thoughtful follow-ups, though the meeting itself ends unresolved.',
        followUpQuestion: 'When does holding back preserve calm, and when does speaking up early save everyone time?',
      },
    ],
  },
  {
    id: 'dilemma_5',
    title: 'The Broken Promise to Yourself',
    category: 'Self-Alignment',
    scenario:
      'For the third week running, a personal habit you care about (writing, exercise, rest, or focused study) keeps getting crowded out by other people’s urgent requests.',
    choices: [
      {
        id: 'a',
        label: 'Audit your calendar calmly, decline two lower-value requests, and shrink the habit to a realistic baseline.',
        reflectedTendencies: [
          { dimensionId: 'self_perception', direction: 'Grounded self-calibration', strength: 'primary' },
          { dimensionId: 'interpersonal_tendencies', direction: 'Clear boundary setting', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Rebuilds intention–action integrity sustainably without harsh self-criticism.',
        followUpQuestion: 'Which outside request are you saying yes to mainly out of guilt rather than commitment?',
      },
      {
        id: 'b',
        label: 'Wake up an hour earlier tomorrow and force yourself back onto the original ambitious target.',
        reflectedTendencies: [
          { dimensionId: 'motivation', direction: 'Willpower & grit', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Holding original structure', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Demonstrates fierce resolve in the short term, though ignoring capacity limits risks recurring burnout cycles.',
        followUpQuestion: 'Is doubling down fixing the real bottleneck, or punishing yourself for normal fatigue?',
      },
      {
        id: 'c',
        label: 'Notice what keeps pulling you away—maybe your real priorities have quietly shifted this season.',
        reflectedTendencies: [
          { dimensionId: 'cognitive_style', direction: 'Questioning underlying assumptions', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Fluid reorientation', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Prevents chasing outdated goals out of habit, provided curiosity doesn’t become an easy excuse to drop hard things.',
        followUpQuestion: 'If nobody judged you for dropping this goal, would you genuinely miss doing it?',
      },
    ],
  },
  {
    id: 'dilemma_6',
    title: 'Shared Credit When Someone Else Disappeared',
    category: 'Fairness & Boundaries',
    scenario:
      'A joint project turned out remarkably well, largely because you absorbed extra late nights after a partner dropped off communication. Now everyone is praising the "great teamwork."',
    choices: [
      {
        id: 'a',
        label: 'Accept the praise gracefully in public, then have an honest one-on-one conversation with your partner about expectations.',
        reflectedTendencies: [
          { dimensionId: 'interpersonal_tendencies', direction: 'Private accountability & grace', strength: 'primary' },
          { dimensionId: 'emotional_patterns', direction: 'Regulated composure', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Avoids public drama while still addressing the broken balance directly.',
        followUpQuestion: 'What clear agreement will stop you from silently carrying someone else next time?',
      },
      {
        id: 'b',
        label: 'Clarify politely who owned which pieces during the debrief so reality isn’t rewritten.',
        reflectedTendencies: [
          { dimensionId: 'self_perception', direction: 'Direct factual boundaries', strength: 'primary' },
          { dimensionId: 'decision_making', direction: 'Transparent accountability', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Protects fair attribution cleanly, though tone matters so fairness does not sound punitive.',
        followUpQuestion: 'Can you state your contribution factually without turning defensive?',
      },
      {
        id: 'c',
        label: 'Let it go completely and simply choose solo work or different partners next time.',
        reflectedTendencies: [
          { dimensionId: 'interpersonal_tendencies', direction: 'Quiet boundary withdrawal', strength: 'primary' },
          { dimensionId: 'social_orientation', direction: 'Solo preference reinforcement', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Saves immediate confrontation energy, though silently exiting teaches partners nothing about what failed.',
        followUpQuestion: 'Do you walk away too quickly before giving someone one clear chance to repair?',
      },
    ],
  },
  {
    id: 'dilemma_7',
    title: 'Proven Routine vs. Untested Reinvention',
    category: 'Creativity & Change',
    scenario:
      'Your tried-and-true workflow reliably earns solid results. A newer, messy approach promises much higher upside—yet adopting it means feeling clumsy and slower for at least a month.',
    choices: [
      {
        id: 'a',
        label: 'Carve out a low-stakes side sandbox to test the new method before touching core work.',
        reflectedTendencies: [
          { dimensionId: 'cognitive_style', direction: 'Structured experimentation', strength: 'primary' },
          { dimensionId: 'decision_making', direction: 'Risk-bounded innovation', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Balances exploration with dependable execution, though splitting focus can slow early mastery.',
        followUpQuestion: 'How will you avoid letting "safe testing" stay on the shelf indefinitely?',
      },
      {
        id: 'b',
        label: 'Switch decisively into the messy new way—comfort is often how skills quietly stagnate.',
        reflectedTendencies: [
          { dimensionId: 'adaptability', direction: 'Bold method reinvention', strength: 'primary' },
          { dimensionId: 'motivation', direction: 'Growth over comfort', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Accelerates deep learning rapidly, provided short-term dips don’t wreck critical commitments.',
        followUpQuestion: 'What helps you stay patient during the awkward dip of relearning?',
      },
      {
        id: 'c',
        label: 'Stick with your reliable method—proven consistency beats chasing unproven novelty.',
        reflectedTendencies: [
          { dimensionId: 'cognitive_style', direction: 'Pragmatic continuity', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Routine stability', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Protects high reliability and calm focus, though long-term shifts around you might eventually outpace the method.',
        followUpQuestion: 'Is your current method still optimal—or simply familiar?',
      },
    ],
  },
  {
    id: 'dilemma_8',
    title: 'After an Unexpected Public Mistake',
    category: 'Emotional Recovery',
    scenario:
      'You spoke confidently in front of peers and realized five minutes later that a key detail you cited was flatly wrong.',
    choices: [
      {
        id: 'a',
        label: 'Send a brief, matter-of-fact correction right away owning the slip cleanly.',
        reflectedTendencies: [
          { dimensionId: 'self_perception', direction: 'Grounded accountability', strength: 'primary' },
          { dimensionId: 'emotional_patterns', direction: 'Swift shame regulation', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Builds immense credibility fast—requiring only that you resist over-apologizing afterward.',
        followUpQuestion: 'How quickly do you forgive yourself once you have corrected a mistake publicly?',
      },
      {
        id: 'b',
        label: 'Replay the moment mentally for hours before slowly bringing yourself to correct it privately.',
        reflectedTendencies: [
          { dimensionId: 'emotional_patterns', direction: 'Lingering self-critique', strength: 'primary' },
          { dimensionId: 'self_perception', direction: 'Sensitivity to external judgment', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Shows high care for accuracy, though prolonged rumination turns small errors heavier than others saw.',
        followUpQuestion: 'If a peer fixed an error cleanly, would you judge them half as harshly as yourself?',
      },
      {
        id: 'c',
        label: 'Check whether anyone noticed; if it was minor, update future notes silently and move forward.',
        reflectedTendencies: [
          { dimensionId: 'decision_making', direction: 'Pragmatic proportionality', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Low-friction recovery', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Keeps perspective proportionate on trivial slips, as long as silence doesn’t leave others acting on bad facts.',
        followUpQuestion: 'Where is your line between keeping perspective and avoiding mild embarrassment?',
      },
    ],
  },
  {
    id: 'dilemma_9',
    title: 'Two Conflicting Invitations on a Exhausted Friday',
    category: 'Social Energy',
    scenario:
      'You finished a demanding week feeling mentally spent. A close friend invites you to a quiet catch-up, while another invites you to a high-energy celebration where key connections will be.',
    choices: [
      {
        id: 'a',
        label: 'Choose the high-energy celebration for an hour to stay connected, then leave early on purpose.',
        reflectedTendencies: [
          { dimensionId: 'social_orientation', direction: 'Paced social engagement', strength: 'primary' },
          { dimensionId: 'decision_making', direction: 'Intentional energy budgeting', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Honors broader connection without draining your weekend battery completely.',
        followUpQuestion: 'Do you actually stick to leaving early once momentum picks up?',
      },
      {
        id: 'b',
        label: 'Choose the quiet one-on-one catch-up—meaningful depth restores you better than crowds.',
        reflectedTendencies: [
          { dimensionId: 'social_orientation', direction: 'Selective depth preference', strength: 'primary' },
          { dimensionId: 'emotional_patterns', direction: 'Self-attuned recharge', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Nourishes close trust and energy cleanly while deliberately trading away broader networking.',
        followUpQuestion: 'When do quiet choices nourish you vs. shrinking your wider circle unnecessarily?',
      },
      {
        id: 'c',
        label: 'Skip both tonight guilt-free and schedule real time with the close friend tomorrow afternoon.',
        reflectedTendencies: [
          { dimensionId: 'self_perception', direction: 'Boundary & rest clarity', strength: 'primary' },
          { dimensionId: 'social_orientation', direction: 'Solitary restoration priority', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Protects genuine recovery rather than socializing on empty.',
        followUpQuestion: 'Are you protecting rest proactively or waiting until exhaustion chooses for you?',
      },
    ],
  },
  {
    id: 'dilemma_10',
    title: 'Unspoken Tension Between Two Friends',
    category: 'Interpersonal Dynamics',
    scenario:
      'Two close friends seem noticeably cold toward each other during a group dinner, and later both text you privately asking "Did they seem weird to you?"',
    choices: [
      {
        id: 'a',
        label: 'Acknowledge gently to each that tension felt real, and encourage them warmly to talk directly.',
        reflectedTendencies: [
          { dimensionId: 'interpersonal_tendencies', direction: 'Healthy triangle boundaries', strength: 'primary' },
          { dimensionId: 'self_perception', direction: 'Non-enabling honesty', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Refuses gossip without dismissing feelings, preserving trust with both sides.',
        followUpQuestion: 'How do you resist becoming the permanent go-between when friends avoid conflict?',
      },
      {
        id: 'b',
        label: 'Listen sympathetically and subtly help translate how each friend might have misread the other.',
        reflectedTendencies: [
          { dimensionId: 'emotional_patterns', direction: 'Empathic mediation', strength: 'primary' },
          { dimensionId: 'interpersonal_tendencies', direction: 'Perspective bridging', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Softens unnecessary suspicion quickly, provided you don’t accidentally speak on someone else’s behalf.',
        followUpQuestion: 'Are you helping them reconnect—or carrying emotional labor that belongs to them?',
      },
      {
        id: 'c',
        label: 'Downplay it casually—"Probably just a long week"—to keep yourself cleanly out of drama.',
        reflectedTendencies: [
          { dimensionId: 'interpersonal_tendencies', direction: 'Conflict avoidance / detachment', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Low-friction neutrality', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Keeps your own peace tidy, though close friends may feel slightly brushed off.',
        followUpQuestion: 'Does staying neutral protect your peace or keep conversations surface-level?',
      },
    ],
  },
  {
    id: 'dilemma_11',
    title: 'Vague Instructions From Someone in Charge',
    category: 'Cognitive Framing',
    scenario:
      'You are asked to lead an unfamiliar initiative with a single vague sentence of guidance and a deadline next Friday.',
    choices: [
      {
        id: 'a',
        label: 'Draft a concrete 1-page proposal of what success looks like and ask for a quick thumbs-up before building.',
        reflectedTendencies: [
          { dimensionId: 'decision_making', direction: 'Proactive framing & alignment', strength: 'primary' },
          { dimensionId: 'cognitive_style', direction: 'Structured synthesis', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Turns ambiguity into crisp alignment without sounding helpless.',
        followUpQuestion: 'How comfortable are you proposing constraints when nobody gave you a checklist?',
      },
      {
        id: 'b',
        label: 'Treat the blank canvas as creative freedom and build an inventive prototype right away.',
        reflectedTendencies: [
          { dimensionId: 'cognitive_style', direction: 'Exploratory creativity', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Ambiguity fluency', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Unlocks fresh originality quickly, carrying minor risk that hidden expectations differ.',
        followUpQuestion: 'When does blank-canvas freedom energize you most—and when do you crave clear rules?',
      },
      {
        id: 'c',
        label: 'Go back immediately and request clear criteria, constraints, and examples before starting.',
        reflectedTendencies: [
          { dimensionId: 'cognitive_style', direction: 'Concrete clarity preference', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Cautious execution', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Prevents wasted rework cleanly, though overly hesitant questioning can miss chances to show initiative.',
        followUpQuestion: 'What minimum clarity do you genuinely need before taking a first step?',
      },
    ],
  },
  {
    id: 'dilemma_12',
    title: 'Advice From Two People You Equally Respect',
    category: 'Judgment & Autonomy',
    scenario:
      'One mentor tells you "Play the long steady game and stay where you are." Another equally sharp mentor tells you "Leave now before you get too comfortable."',
    choices: [
      {
        id: 'a',
        label: 'Write down the unspoken assumptions behind both views and test which matches your actual values today.',
        reflectedTendencies: [
          { dimensionId: 'cognitive_style', direction: 'Assumption-testing analysis', strength: 'primary' },
          { dimensionId: 'self_perception', direction: 'Values-anchored filtering', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Moves you from borrowing someone else’s risk tolerance to owning your own criteria.',
        followUpQuestion: 'Whose life goals does each mentor’s advice silently assume you share?',
      },
      {
        id: 'b',
        label: 'Design a reversible 90-day experiment that tests leaving or stretching without burning bridges.',
        reflectedTendencies: [
          { dimensionId: 'decision_making', direction: 'Reversible optionality', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Experimental pacing', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Gathers real evidence while lowering binary pressure.',
        followUpQuestion: 'Are you keeping options open wisely—or hedging against full commitment?',
      },
      {
        id: 'c',
        label: 'Notice which answer secretly felt relieving or disappointing in your stomach—and honor that signal.',
        reflectedTendencies: [
          { dimensionId: 'emotional_patterns', direction: 'Intuitive somatic attunement', strength: 'primary' },
          { dimensionId: 'decision_making', direction: 'Instinct-guided tiebreaker', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Surfaces genuine desire beneath overthinking quickly, provided temporary fear isn’t mistaken for truth.',
        followUpQuestion: 'Was that gut feeling pulled by excitement—or running away from discomfort?',
      },
    ],
  },
  {
    id: 'dilemma_13',
    title: 'Losing Enthusiasm Halfway Through a Commitment',
    category: 'Persistence & Pivot',
    scenario:
      'Three months into an optional class, volunteer role, or side project you chose eagerly, the fun discovery phase is gone and only repetitive work remains.',
    choices: [
      {
        id: 'a',
        label: 'Honor your original commitment through a clear finish line—discipline matters most when novelty fades.',
        reflectedTendencies: [
          { dimensionId: 'motivation', direction: 'Sustained grit & follow-through', strength: 'primary' },
          { dimensionId: 'self_perception', direction: 'Promise integrity', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Builds deep endurance and trust in your own word, provided the effort still serves some real purpose.',
        followUpQuestion: 'How do you tell healthy persistence apart from stubborn sunk-cost inertia?',
      },
      {
        id: 'b',
        label: 'Redesign your angle inside the commitment—pair up with someone or add a fresh learning challenge.',
        reflectedTendencies: [
          { dimensionId: 'cognitive_style', direction: 'Creative re-engagement', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Flexible motivation renewal', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Keeps commitments intact while restoring genuine energy.',
        followUpQuestion: 'What small tweak usually brings stagnant work back to life for you?',
      },
      {
        id: 'c',
        label: 'Exit gracefully and hand off cleanly—time is better invested where genuine curiosity pulls you.',
        reflectedTendencies: [
          { dimensionId: 'adaptability', direction: 'Willingness to drop sunk costs', strength: 'primary' },
          { dimensionId: 'motivation', direction: 'Curiosity-led pacing', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Frees energy for higher-fit pursuits cleanly, as long as quitting doesn’t repeat every time work turns repetitive.',
        followUpQuestion: 'Have you dropped similar projects right at this exact plateau before?',
      },
    ],
  },
  {
    id: 'dilemma_14',
    title: 'Sudden Plan Collapse Hours Before Launch',
    category: 'Adaptability Under Stress',
    scenario:
      'You spent weeks preparing an event, presentation, or trip. Two hours before start time, a key dependency breaks completely.',
    choices: [
      {
        id: 'a',
        label: 'Take sixty calm seconds to accept the break, triage the essential 20%, and improvise around it.',
        reflectedTendencies: [
          { dimensionId: 'emotional_patterns', direction: 'Rapid emotional reset', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Pragmatic improvisation', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Saves the core purpose smoothly under intense pressure.',
        followUpQuestion: 'What helps you drop frustration fastest when ideal conditions evaporate?',
      },
      {
        id: 'b',
        label: 'Rally everyone around a fast contingency drill—delegating fixes energetically in real time.',
        reflectedTendencies: [
          { dimensionId: 'social_orientation', direction: 'Crisis mobilization', strength: 'primary' },
          { dimensionId: 'decision_making', direction: 'Rapid tactical coordination', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Turns chaos into collective focus rapidly, as long as urgency stays calm rather than frantic.',
        followUpQuestion: 'How do people around you feel during your crisis-mode pace?',
      },
      {
        id: 'c',
        label: 'Reschedule cleanly if quality would drop below your standard—better delayed than sloppy.',
        reflectedTendencies: [
          { dimensionId: 'self_perception', direction: 'Quality & standard protection', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Controlled reset preference', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Protects standards and calm execution cleanly when rescheduling is viable.',
        followUpQuestion: 'When is holding out for quality wise, and when is perfectionism blocking momentum?',
      },
    ],
  },
  {
    id: 'dilemma_15',
    title: 'Unpopular Opinion in a Unanimous Room',
    category: 'Autonomy & Courage',
    scenario:
      'Everyone around a table enthusiastically supports an idea that you strongly suspect rests on a flawed assumption.',
    choices: [
      {
        id: 'a',
        label: 'Voice the concern calmly framed as a constructive stress-test ("What happens if X fails?").',
        reflectedTendencies: [
          { dimensionId: 'cognitive_style', direction: 'Critical counter-testing', strength: 'primary' },
          { dimensionId: 'interpersonal_tendencies', direction: 'Diplomatic dissent', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Protects the group from blind groupthink without attacking anyone’s enthusiasm.',
        followUpQuestion: 'What makes raising a dissenting question feel safe—or risky—for you?',
      },
      {
        id: 'b',
        label: 'Speak plainly right out—truth matters more than matching the room’s excitement.',
        reflectedTendencies: [
          { dimensionId: 'self_perception', direction: 'Independent conviction', strength: 'primary' },
          { dimensionId: 'decision_making', direction: 'Direct risk warning', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Cuts cleanly through consensus inertia, requiring careful framing so people hear logic over critique.',
        followUpQuestion: 'How can you stay firm on a flaw without hardening the room against hearing it?',
      },
      {
        id: 'c',
        label: 'Hold back in the big room and share your worry quietly afterward with the main organizer.',
        reflectedTendencies: [
          { dimensionId: 'social_orientation', direction: 'Private 1-on-1 candor', strength: 'primary' },
          { dimensionId: 'emotional_patterns', direction: 'Low-exposure tact', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Respects public momentum while delivering candid feedback safely behind the scenes.',
        followUpQuestion: 'Are you choosing private timing strategically—or avoiding public pushback?',
      },
    ],
  },
  {
    id: 'dilemma_16',
    title: 'Accepting Help When You Usually Work Solo',
    category: 'Trust & Collaboration',
    scenario:
      'You are carrying a heavy workload alone when an earnest peer offers to take half of it—though you know they work faster and messier than your usual standard.',
    choices: [
      {
        id: 'a',
        label: 'Hand off a well-scoped slice with clear guardrails and let them execute in their own style.',
        reflectedTendencies: [
          { dimensionId: 'interpersonal_tendencies', direction: 'Calibrated trust & delegation', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Tolerance for varied styles', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Builds shared capacity and frees your bandwidth while accepting minor stylistic differences.',
        followUpQuestion: 'Which quality details truly matter versus which are just personal preference?',
      },
      {
        id: 'b',
        label: 'Accept gratefully only on mechanical prep work while keeping core judgment strictly in your hands.',
        reflectedTendencies: [
          { dimensionId: 'decision_making', direction: 'Core-risk containment', strength: 'primary' },
          { dimensionId: 'self_perception', direction: 'Ownership protection', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Reduces workload safely without risking critical standards.',
        followUpQuestion: 'Do peers feel trusted—or strictly treated as assistants—under this division?',
      },
      {
        id: 'c',
        label: 'Thank them warmly and decline—fixing messy handoffs often takes longer than finishing solo.',
        reflectedTendencies: [
          { dimensionId: 'interpersonal_tendencies', direction: 'Self-reliant autonomy', strength: 'primary' },
          { dimensionId: 'social_orientation', direction: 'Independent execution focus', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Guarantees clean execution today at the cost of never building trusted partners for larger challenges.',
        followUpQuestion: 'How much invisible exhaustion comes from believing nobody else can do it right?',
      },
    ],
  },
  {
    id: 'dilemma_17',
    title: 'Discovering an Old Habit No Longer Fits Who You Are',
    category: 'Identity & Growth',
    scenario:
      'Friends keep inviting you into a role you used to enjoy ("the planner", "the fixer", or "the life of the party"), yet lately that persona feels draining and outdated.',
    choices: [
      {
        id: 'a',
        label: 'Name the shift lightly and step back from that role—let people meet who you are becoming.',
        reflectedTendencies: [
          { dimensionId: 'self_perception', direction: 'Evolving identity honesty', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Personal renewal', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Aligns outer expectations with inner growth, even if familiar circles take a beat to adjust.',
        followUpQuestion: 'Which outdated label do people still hand you mainly out of habit?',
      },
      {
        id: 'b',
        label: 'Transition gradually—keep showing up occasionally while introducing new sides of yourself quietly.',
        reflectedTendencies: [
          { dimensionId: 'interpersonal_tendencies', direction: 'Gentle social pacing', strength: 'primary' },
          { dimensionId: 'emotional_patterns', direction: 'Balanced transition care', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Smooths group comfort while shifting your energy steadily.',
        followUpQuestion: 'Are you pacing transitions kindly—or delaying honest boundaries?',
      },
      {
        id: 'c',
        label: 'Play the familiar role anyway so things stay comfortable for everyone else.',
        reflectedTendencies: [
          { dimensionId: 'self_perception', direction: 'External expectation adaptation', strength: 'primary' },
          { dimensionId: 'interpersonal_tendencies', direction: 'Harmony prioritization', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Keeps immediate group dynamics predictable at the quiet cost of feeling unseen.',
        followUpQuestion: 'What happens inside you when people appreciate a mask you’ve outgrown?',
      },
    ],
  },
  {
    id: 'dilemma_18',
    title: 'Choosing Between Breadth and Obsessive Depth',
    category: 'Curiosity & Focus',
    scenario:
      'You have free evenings for the next six months. You can either dive deeply into mastering one demanding discipline or sample four fascinating unrelated interests.',
    choices: [
      {
        id: 'a',
        label: 'Commit cleanly to one deep discipline—nothing matches the quiet satisfaction of real mastery.',
        reflectedTendencies: [
          { dimensionId: 'motivation', direction: 'Focused deep mastery', strength: 'primary' },
          { dimensionId: 'decision_making', direction: 'Deliberate narrowing', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Produces real compounding skill over time while deliberately saying no to intriguing detours.',
        followUpQuestion: 'What makes choosing one focus feel grounding rather than restrictive?',
      },
      {
        id: 'b',
        label: 'Sample four diverse areas—unexpected cross-connections are where your best insights come from.',
        reflectedTendencies: [
          { dimensionId: 'cognitive_style', direction: 'Cross-domain curiosity', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Exploratory breadth', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Feeds synthesis and vitality richly, provided breadth doesn’t turn into restless half-starts.',
        followUpQuestion: 'How do you keep broad curiosity from leaving every thread unfinished?',
      },
      {
        id: 'c',
        label: 'Pair one primary deep pillar with one playful Friday-night side curiosity.',
        reflectedTendencies: [
          { dimensionId: 'decision_making', direction: 'Structured balance', strength: 'primary' },
          { dimensionId: 'cognitive_style', direction: 'Guided exploration', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Reconciles mastery and wonder cleanly if you protect energy across both.',
        followUpQuestion: 'Which pillar actually anchors your week right now?',
      },
    ],
  },
  {
    id: 'dilemma_19',
    title: 'When Someone Misreads Your Quiet Intent',
    category: 'Communication Clarity',
    scenario:
      'You discover a coworker or friend felt hurt because they interpreted your brief, focused silence this week as disapproval.',
    choices: [
      {
        id: 'a',
        label: 'Reach out warmly right away, clarify what was actually happening internally, and listen to how it landed.',
        reflectedTendencies: [
          { dimensionId: 'interpersonal_tendencies', direction: 'Empathetic repair', strength: 'primary' },
          { dimensionId: 'emotional_patterns', direction: 'Relational awareness', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Clears misinterpretations rapidly without forcing yourself to change your natural focus style.',
        followUpQuestion: 'How can one short proactive check-in keep intense focus from looking cold?',
      },
      {
        id: 'b',
        label: 'Clarify factually that nothing personal was meant, without over-explaining your routine.',
        reflectedTendencies: [
          { dimensionId: 'self_perception', direction: 'Calm boundary clarity', strength: 'primary' },
          { dimensionId: 'social_orientation', direction: 'Direct low-drama communication', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Keeps things straightforward and honest, though adding a touch of warmth prevents sounding clipped.',
        followUpQuestion: 'When does brevity feel clean to you yet feel distant to someone else?',
      },
      {
        id: 'c',
        label: 'Feel frustrated that people keep misreading normal concentration as hostility.',
        reflectedTendencies: [
          { dimensionId: 'emotional_patterns', direction: 'Defensive irritation', strength: 'primary' },
          { dimensionId: 'interpersonal_tendencies', direction: 'Guarded boundary frustration', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Highlights real need for uninterrupted focus while pointing to an opportunity for clearer signaling.',
        followUpQuestion: 'What tiny signal could protect your deep focus without leaving allies guessing?',
      },
    ],
  },
  {
    id: 'dilemma_20',
    title: 'Facing a Major Choice With Zero Precedent',
    category: 'Life Navigation',
    scenario:
      'You stand at a genuine crossroads—relocating, switching fields, or redefining a major relationship—where nobody else’s past playbook applies cleanly.',
    choices: [
      {
        id: 'a',
        label: 'Spend dedicated solo days writing out values, non-negotiables, and second-order outcomes cleanly.',
        reflectedTendencies: [
          { dimensionId: 'self_perception', direction: 'Anchored inner compass', strength: 'primary' },
          { dimensionId: 'decision_making', direction: 'Principled forecasting', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Turns overwhelming noise into deeply personal clarity.',
        followUpQuestion: 'If no one could applaud or critique your decision, which path still makes sense?',
      },
      {
        id: 'b',
        label: 'Run small real-world interviews and micro-experiments to gather lived data instead of purely thinking.',
        reflectedTendencies: [
          { dimensionId: 'cognitive_style', direction: 'Empirical curiosity', strength: 'primary' },
          { dimensionId: 'adaptability', direction: 'Action-based discovery', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Replaces speculation with tangible lived feedback rapidly.',
        followUpQuestion: 'What tiny real-world test could you run inside the next seven days?',
      },
      {
        id: 'c',
        label: 'Talk deeply with two people who know your true patterns best to check your own blind spots.',
        reflectedTendencies: [
          { dimensionId: 'social_orientation', direction: 'Trusted relational sounding board', strength: 'primary' },
          { dimensionId: 'interpersonal_tendencies', direction: 'Open perspective integration', strength: 'secondary' },
        ],
        tradeOffExplanation:
          'Grounds bold choices in honest external reflection before committing.',
        followUpQuestion: 'What blind spot are you hoping someone who cares about you will name gently?',
      },
    ],
  },
]
