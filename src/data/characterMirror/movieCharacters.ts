import { createCharacterImageMeta, type CharacterProfile } from './characterTypes.ts'
import { MOVIE_CHARACTERS_EXPANDED } from './movieCharactersExpanded.ts'

const BASE_MOVIE_CHARACTERS: CharacterProfile[] = [
  {
    id: 'mov_rancho',
    name: 'Rancho (Phunsukh Wangdu)',
    category: 'movies',
    universe: '3 Idiots (2009)',
    subRegion: 'Hindi Cinema',
    ...createCharacterImageMeta(
      'mov_rancho',
      'Rancho (Phunsukh Wangdu)',
      'movies',
      'a sunlit blackboard arc, schematic paper-plane silhouette, and glowing bulb emblem',
    ),
    shortIntro:
      'An inventive engineering student who treats understanding as joyful play rather than a race for grades.',
    personalityDescription:
      'Pairs restless conceptual curiosity with warm emotional steadiness, questioning rigid institutions without turning cynical. He solves crises through rapid improvisation and genuine care for peers.',
    dominantDimensions: ['cognitive_style', 'adaptability'],
    secondaryDimensions: ['motivation', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Breaks intimidating problems down to first principles and everyday mechanics',
      'Uses humor and practical experiments to free peers from fear-driven conformity',
      'Disappears quietly after fulfilling commitments rather than lingering for applause',
    ],
    coreValues: ['Joyful inquiry', 'Fearless originality', 'Loyal friendship'],
    strengths: ['Reframing entrenched dogma', 'Improvisation under crisis', 'Intrinsic mastery'],
    limitationsOrContradictions: [
      'Withdraws abruptly without explaining personal plans even to close friends',
      'Dismissive of procedural safeguards when they appear unimaginative',
    ],
    matchingExplanation:
      'Matches profiles driven by independent curiosity, adaptive problem-solving, and intrinsic drive rather than external status cues.',
    interestingConnectionCue:
      'Combines playful warmth in crisis with unusual emotional privacy about his own background.',
    reflectionQuestion:
      'Where are you optimizing for external approval right now at the expense of genuine curiosity?',
    dimensionProfile: {
      cognitive_style: {
        score: 94,
        weight: 1.0,
        rationale: 'Constantly challenges rote memorization with conceptual first-principles inquiry.',
      },
      adaptability: {
        score: 88,
        weight: 0.95,
        rationale: 'Reinvents approaches rapidly—from hostel dilemmas to an emergency blackout delivery.',
      },
      motivation: {
        score: 88,
        weight: 0.9,
        rationale: 'Pursues 400 patents out of pure delight in learning rather than prestige.',
      },
      interpersonal_tendencies: {
        score: 76,
        weight: 0.75,
        rationale: 'Encourages Farhan and Raju patiently through self-doubt.',
      },
      emotional_patterns: {
        score: 74,
        weight: 0.75,
        rationale: 'Maintains composure and steady empathy during high-pressure moments.',
      },
      decision_making: {
        score: 42,
        weight: 0.6,
        rationale: 'Balances inventive preparation with daring spontaneous leaps.',
      },
      self_perception: {
        score: 80,
        weight: 0.75,
        rationale: 'Anchored in personal purpose while guarding his real identity privately.',
      },
      social_orientation: {
        score: 62,
        weight: 0.5,
        rationale: 'Connects effortlessly across rooms while reserving deep trust for a few.',
      },
    },
    evidenceRules: [
      'Strong conceptual inquiry (Cognitive >= 75) + Agile improvisation (Adaptability >= 75)',
      'Intrinsic mastery without status chasing (Motivation >= 70)',
    ],
    sourceNotes: 'Rajkumar Hirani film characterization (3 Idiots, Vinod Chopra Films).',
  },
  {
    id: 'mov_amarendra_bahubali',
    name: 'Amarendra Bahubali',
    category: 'movies',
    universe: 'Baahubali: The Beginning & The Conclusion',
    subRegion: 'Telugu / Indian Cinema',
    ...createCharacterImageMeta(
      'mov_amarendra_bahubali',
      'Amarendra Bahubali',
      'movies',
      'a sandstone palace colonnade, golden shield crest, and proud crown silhouette',
    ),
    shortIntro:
      'A principled warrior-prince whose authority stems from empathy, shared trust, and moral courage.',
    personalityDescription:
      'Leads effortlessly in open arenas while listening closely to ordinary citizens and soldiers. Balances strategic resolve on the battlefield with uncompromising ethical accountability.',
    dominantDimensions: ['interpersonal_tendencies', 'motivation'],
    secondaryDimensions: ['emotional_patterns', 'social_orientation'],
    behaviouralPatterns: [
      'Stands beside subordinates and protects dignity before invoking rank',
      'Absorbs unjust political demotion calmly without betraying core duties',
      'Reads moral intent clearly behind formal courtroom rules',
    ],
    coreValues: ['Dharma & fairness', 'Protective loyalty', 'Humble courage'],
    strengths: ['Inspiring shared morale', 'Emotional steadiness under betrayal', 'Compassionate leadership'],
    limitationsOrContradictions: [
      'Trusting family loyalty blinded him to prolonged court conspiracy',
      'Prioritizes principled promises even when political caution would suggest retreat',
    ],
    matchingExplanation:
      'Resonates with profiles combining cooperative fairness, calm emotional fortitude, and strong duty toward people.',
    interestingConnectionCue:
      'Commands massive crowds openly yet accepts harsh exile quietly to protect someone else’s honor.',
    reflectionQuestion:
      'When loyalty and tactical self-protection conflict, how carefully do you verify whether trust is truly earned?',
    dimensionProfile: {
      interpersonal_tendencies: {
        score: 90,
        weight: 0.95,
        rationale: 'Wins loyalty across ranks by treating soldiers and commoners with genuine respect.',
      },
      motivation: {
        score: 90,
        weight: 0.9,
        rationale: 'Sustains disciplined excellence even after losing royal privilege.',
      },
      emotional_patterns: {
        score: 86,
        weight: 0.9,
        rationale: 'Holds dignity and calm composure despite humiliation from Sivagami and Bhallaladeva.',
      },
      social_orientation: {
        score: 84,
        weight: 0.8,
        rationale: 'Energizes armies and public gatherings naturally.',
      },
      self_perception: {
        score: 88,
        weight: 0.85,
        rationale: 'Identity remains intact whether wearing a crown or living among villagers.',
      },
      decision_making: {
        score: 74,
        weight: 0.7,
        rationale: 'Combines battlefield tactical creativity with clear ethical judgment.',
      },
      adaptability: {
        score: 74,
        weight: 0.65,
        rationale: 'Adjusts swiftly to exile and sudden combat disadvantages.',
      },
      cognitive_style: {
        score: 60,
        weight: 0.45,
        rationale: 'Pragmatic, duty-focused reasoning over abstract theorizing.',
      },
    },
    evidenceRules: [
      'High collaborative fairness (Interpersonal >= 75) + Regulated resolve (Emotional >= 75)',
      'Strong principled self-anchoring',
    ],
    sourceNotes: 'S. S. Rajamouli film saga characterization (Baahubali 1 & 2).',
  },
  {
    id: 'mov_mahendra_bahubali',
    name: 'Mahendra Bahubali (Sivudu)',
    category: 'movies',
    universe: 'Baahubali: The Beginning & The Conclusion',
    subRegion: 'Telugu / Indian Cinema',
    ...createCharacterImageMeta(
      'mov_mahendra_bahubali',
      'Mahendra Bahubali (Sivudu)',
      'movies',
      'towering mist-veiled waterfall cliffs, rising crescent dawn, and bold climber silhouette',
    ),
    shortIntro:
      'An instinctive explorer driven by tangible curiosity, relentless daring, and visceral loyalty.',
    personalityDescription:
      'Learns through direct physical action rather than cautious blueprints, scaling the insurmountable waterfall through trial and sheer nerve before stepping into rapid liberation struggle.',
    dominantDimensions: ['adaptability', 'motivation'],
    secondaryDimensions: ['decision_making', 'cognitive_style'],
    behaviouralPatterns: [
      'Repeatedly attempts steep physical challenges immediately upon seeing them',
      'Acts swiftly on intuitive conviction before formal consensus is built',
      'Maintains grounded simplicity with villagers even amid sudden royal revelations',
    ],
    coreValues: ['Fearless initiative', 'Direct authenticity', 'Devotion to roots'],
    strengths: ['Rapid decisive action', 'Unfazed resilience after falls', 'High kinetic energy'],
    limitationsOrContradictions: [
      'Rushes straight toward daunting risks before checking downstream consequences',
      'Prefers tangible action over drawn-out strategic politics',
    ],
    matchingExplanation:
      'Aligns with lower-deliberation, high-adaptability profiles that value concrete action, intuition, and grit over abstract caution.',
    interestingConnectionCue:
      'Unbothered by complex court pedigree—focuses immediately on restoring concrete freedom for suffering people.',
    reflectionQuestion:
      'When your instinct pulls you toward an ambitious leap, what single check protects you from avoidable setbacks?',
    dimensionProfile: {
      adaptability: {
        score: 92,
        weight: 0.95,
        rationale: 'Transitions seamlessly from village climber to guerilla rebel leader.',
      },
      motivation: {
        score: 86,
        weight: 0.9,
        rationale: 'Tries countless ascents up the waterfall without quitting.',
      },
      decision_making: {
        score: 22,
        weight: 0.9,
        rationale: 'Acts by rapid visceral instinct rather than cautious planning.',
      },
      cognitive_style: {
        score: 34,
        weight: 0.7,
        rationale: 'Grounded in hands-on tangible experience rather than theory.',
      },
      emotional_patterns: {
        score: 46,
        weight: 0.6,
        rationale: 'Expresses intense passion tempered by folk warmth.',
      },
      social_orientation: {
        score: 54,
        weight: 0.5,
        rationale: 'Comfortable rallying allies yet content in solitary climbs.',
      },
      interpersonal_tendencies: {
        score: 68,
        weight: 0.55,
        rationale: 'Deeply protective of his adoptive mother and Avantika.',
      },
      self_perception: {
        score: 74,
        weight: 0.6,
        rationale: 'Follows gut conviction directly without pretentious self-doubt.',
      },
    },
    evidenceRules: [
      'Intuitive rapid decision-making (Decision <= 40) + High kinetic adaptability',
      'Concrete pragmatic orientation with bold persistence',
    ],
    sourceNotes: 'S. S. Rajamouli film characterization (Mahendra / Sivudu).',
  },
  {
    id: 'mov_sitarama_raju',
    name: 'Alluri Sitarama Raju',
    category: 'movies',
    universe: 'RRR (2022)',
    subRegion: 'Telugu Cinema',
    ...createCharacterImageMeta(
      'mov_sitarama_raju',
      'Alluri Sitarama Raju',
      'movies',
      'deep ember fire-and-water contrast, stoic archer outline, and longbow crescent',
    ),
    shortIntro:
      'A stoic long-horizon strategist who locks intense emotion behind patient, solitary discipline.',
    personalityDescription:
      'Operates inside an adversarial system for years with razor-sharp composure, absorbing public misunderstanding silently in service of a distant objective—until trusted friendship tests that compartment.',
    dominantDimensions: ['decision_making', 'motivation'],
    secondaryDimensions: ['emotional_patterns', 'social_orientation'],
    behaviouralPatterns: [
      'Executes multi-year plans quietly without confiding in surrounding peers',
      'Suppresses immediate emotional shock to protect long-term operational cover',
      'Maintains iron physical and mental routine past extreme isolation',
    ],
    coreValues: ['Oath-bound perseverance', 'Strategic patience', 'Sacrificial resolve'],
    strengths: ['Sustained long-range secrecy', 'Composure under acute hostility', 'Deliberate discipline'],
    limitationsOrContradictions: [
      'Guarded self-isolation inflicts real pain on allies like Bheem who cannot read his intent',
      'Reluctant to soften a fixed vow even when unforeseen bonds emerge',
    ],
    matchingExplanation:
      'Speaks closely to deliberate, solitary, goal-locked profiles comfortable bearing unspoken burdens silently.',
    interestingConnectionCue:
      'Beneath cold outward obedience lies fierce loyalty waiting for the exact strategic hour.',
    reflectionQuestion:
      'Where might guarding your true intentions too tightly shield a plan while accidentally hurting people in the dark?',
    dimensionProfile: {
      motivation: {
        score: 96,
        weight: 1.0,
        rationale: 'Endures years of isolation and hostility toward one unwavering mission.',
      },
      decision_making: {
        score: 92,
        weight: 0.95,
        rationale: 'Orchestrates every calculated move inside the British police ranks.',
      },
      social_orientation: {
        score: 24,
        weight: 0.9,
        rationale: 'Operates deeply alone despite working inside large crowds.',
      },
      emotional_patterns: {
        score: 88,
        weight: 0.85,
        rationale: 'Locks down immediate pain with austere stoic composure.',
      },
      interpersonal_tendencies: {
        score: 26,
        weight: 0.85,
        rationale: 'Withholds trust rigidly for mission safety.',
      },
      self_perception: {
        score: 90,
        weight: 0.8,
        rationale: 'Never wavers about his pledge despite public contempt.',
      },
      adaptability: {
        score: 36,
        weight: 0.75,
        rationale: 'Remains unbendingly anchored to his original sacrificial oath.',
      },
      cognitive_style: {
        score: 52,
        weight: 0.65,
        rationale: 'Focused pragmatic execution over detached philosophical curiosity.',
      },
    },
    evidenceRules: [
      'Deliberate long-horizon strategy (Decision >= 80) + High drive + Solitary focus (Social <= 35)',
    ],
    sourceNotes: 'S. S. Rajamouli film character portrait (inspired hero archetype in RRR).',
  },
  {
    id: 'mov_rani_mehra',
    name: 'Rani Mehra',
    category: 'movies',
    universe: 'Queen (2013)',
    subRegion: 'Hindi Cinema',
    ...createCharacterImageMeta(
      'mov_rani_mehra',
      'Rani Mehra',
      'movies',
      'a warm twilight city arch, compass motif, and solo traveler silhouette in quiet stride',
    ),
    shortIntro:
      'A sheltered planner who turns unexpected disruption into quiet, grounded self-discovery.',
    personalityDescription:
      'Starts deeply rooted in routine and cautious deference, yet gradually builds autonomous curiosity and warm cross-cultural friendships when forced to travel alone across unfamiliar cities.',
    dominantDimensions: ['adaptability', 'self_perception'],
    secondaryDimensions: ['interpersonal_tendencies', 'emotional_patterns'],
    behaviouralPatterns: [
      'Transitions from seeking external reassurance to trusting everyday personal judgment',
      'Listens openly across language and cultural barriers with genuine kindness',
      'Processes heartbreak steadily rather than becoming bitter or cynical',
    ],
    coreValues: ['Self-respect', 'Quiet kindness', 'Courageous openness'],
    strengths: ['Growth through surprise disruption', 'Sincere cross-cultural empathy', 'Grounded authenticity'],
    limitationsOrContradictions: [
      'Initially suppresses candid objections out of habit and accommodation',
      'Needs major disruption before trusting her own autonomy',
    ],
    matchingExplanation:
      'Fits thoughtful, moderately steady or evolving profiles balancing gentle interpersonal warmth with emerging self-confidence.',
    interestingConnectionCue:
      'Never becomes aggressive to claim independence—she simply stops shrinking herself to fit someone else’s script.',
    reflectionQuestion:
      'What ordinary preference have you been deferring to someone else that actually deserves your own vote?',
    dimensionProfile: {
      self_perception: {
        score: 72,
        weight: 0.9,
        rationale: 'Reclaims clear self-worth and returns the engagement ring calmly.',
      },
      adaptability: {
        score: 78,
        weight: 0.9,
        rationale: 'Navigates Paris and Amsterdam solo after initial shock and panic.',
      },
      interpersonal_tendencies: {
        score: 84,
        weight: 0.85,
        rationale: 'Connects warmly with Vijaylakshmi and hostel roommates.',
      },
      emotional_patterns: {
        score: 58,
        weight: 0.75,
        rationale: 'Grieves honestly early on, then regains balanced composure and joy.',
      },
      cognitive_style: {
        score: 46,
        weight: 0.65,
        rationale: 'Grounded everyday curiosity in food and lived culture.',
      },
      social_orientation: {
        score: 48,
        weight: 0.6,
        rationale: 'Introverted at first yet genuinely warmed by close friends.',
      },
      decision_making: {
        score: 58,
        weight: 0.55,
        rationale: 'Balanced practical caution maturing into self-directed clarity.',
      },
      motivation: {
        score: 56,
        weight: 0.65,
        rationale: 'Values everyday contentment and gentle personal agency over status climbing.',
      },
    },
    evidenceRules: [
      'Warm interpersonal openness paired with evolving Adaptability & Self-View clarity',
    ],
    sourceNotes: 'Vikas Bahl film characterization (Queen, Phantom Films).',
  },
  {
    id: 'mov_munna_bhai',
    name: 'Munna Bhai (Murli Prasad Sharma)',
    category: 'movies',
    universe: 'Munna Bhai M.B.B.S. (2003)',
    subRegion: 'Hindi Cinema',
    ...createCharacterImageMeta(
      'mov_munna_bhai',
      'Munna Bhai (Murli Prasad Sharma)',
      'movies',
      'vibrant marigold warmth, stethoscope arc, and friendly upbeat street silhouette',
    ),
    shortIntro:
      'An expansive, street-smart connector who trusts immediate human warmth over institutional jargon.',
    personalityDescription:
      'Disrupts sterile hospital bureaucracy not with complex theories, but with lively humor, physical affection (`jadoo ki jhappi`), and instinctive concern for neglected patients.',
    dominantDimensions: ['social_orientation', 'interpersonal_tendencies'],
    secondaryDimensions: ['decision_making', 'cognitive_style'],
    behaviouralPatterns: [
      'Breaks ice effortlessly across social hierarchies using candor and warmth',
      'Solves emotional crises by direct human presence before checking formal policy',
      'Gets restless inside dry abstract memorization or stiff formal etiquette',
    ],
    coreValues: ['Human warmth', 'Dignity of ordinary people', 'Loyal camaraderie'],
    strengths: ['Instant rapport building', 'Cuts through emotional isolation', 'Pragmatic street wisdom'],
    limitationsOrContradictions: [
      'Impatient with formal study, patient documentation, and systematic planning',
      'Relies on blunt bluffing or impulsive fixes before verifying structural limits',
    ],
    matchingExplanation:
      'Resonates strongly with outgoing, empathetic, present-paced profiles who put direct human warmth ahead of rigid systems.',
    interestingConnectionCue:
      'Behind tough outward swagger hides fierce embarrassment at disappointing his father and gentle tenderness toward strangers.',
    reflectionQuestion:
      'Where could pairing a touch more structured planning with your natural warmth make your impact last twice as long?',
    dimensionProfile: {
      social_orientation: {
        score: 94,
        weight: 1.0,
        rationale: 'Feeds off lively social camaraderie with Circuit and patients.',
      },
      interpersonal_tendencies: {
        score: 90,
        weight: 0.95,
        rationale: 'Reads unspoken loneliness in Anand, Zaheer, and hospital staff.',
      },
      decision_making: {
        score: 26,
        weight: 0.85,
        rationale: 'Improvises boldly on instinct rather than cautious foresight.',
      },
      cognitive_style: {
        score: 24,
        weight: 0.8,
        rationale: 'Resists abstract theory in favor of concrete, lived reality.',
      },
      adaptability: {
        score: 80,
        weight: 0.7,
        rationale: 'Reinvents hospital routines through unorthodox empathy.',
      },
      emotional_patterns: {
        score: 52,
        weight: 0.55,
        rationale: 'Expresses open spontaneous feeling alongside deep warmth.',
      },
      motivation: {
        score: 56,
        weight: 0.65,
        rationale: 'Lives cheerfully in present flow unless pride or love stirs him into action.',
      },
      self_perception: {
        score: 68,
        weight: 0.55,
        rationale: 'Unpretentious acceptance of who he is beneath temporary bluffing.',
      },
    },
    evidenceRules: [
      'High Social & Interpersonal warmth paired with Concrete/Intuitive execution',
    ],
    sourceNotes: 'Rajkumar Hirani film characterization (Munna Bhai M.B.B.S.).',
  },
  {
    id: 'mov_sherlock_holmes',
    name: 'Sherlock Holmes',
    category: 'movies',
    universe: 'Sherlock / Classic Detective Cinema',
    subRegion: 'International Cinema',
    ...createCharacterImageMeta(
      'mov_sherlock_holmes',
      'Sherlock Holmes',
      'movies',
      'London fog arches, magnifying lens halo, and sharp trench-coat profile',
    ),
    shortIntro:
      'An incisive, solitary pattern-seeker who dissects puzzles systematically while guarding emotional closeness.',
    personalityDescription:
      'Lives for subtle anomalies and causal deduction, conserving social energy strictly for demanding intellectual problems or rare trusted allies like Watson.',
    dominantDimensions: ['cognitive_style', 'decision_making'],
    secondaryDimensions: ['social_orientation', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Notices overlooked clues and tests hypotheses against empirical contradiction',
      'Grows visibly restless during ordinary routine without stimulating complexity',
      'Keeps wide interpersonal distance even while respecting truth sharply',
    ],
    coreValues: ['Unvarnished truth', 'Intellectual rigor', 'Autonomous mastery'],
    strengths: ['Rapid diagnostic synthesis', 'Unaffected by social peer pressure', 'Sharp observation'],
    limitationsOrContradictions: [
      'Neglects emotional nuance and tact when chasing abstract truth',
      'Prone to boredom and cynicism whenever challenges flatten out',
    ],
    matchingExplanation:
      'Matches high-cognitive, analytical, low-social, guarded profiles who trust observation and solitude.',
    interestingConnectionCue:
      'Claims pure cold detachment, yet risks everything quietly when his sole close friend faces danger.',
    reflectionQuestion:
      'When accuracy feels clear to you, what small bridge of empathy helps others actually hear what you noticed?',
    dimensionProfile: {
      cognitive_style: {
        score: 96,
        weight: 1.0,
        rationale: 'Lives continuously inside hypothesis testing, anomalies, and cross-domain logic.',
      },
      social_orientation: {
        score: 14,
        weight: 0.95,
        rationale: 'Struggles with casual small talk and restores focus exclusively alone.',
      },
      decision_making: {
        score: 84,
        weight: 0.85,
        rationale: 'Evaluates causal chains carefully before declaring conclusions.',
      },
      interpersonal_tendencies: {
        score: 20,
        weight: 0.9,
        rationale: 'Blunt, guarded boundaries and skepticism toward consensus.',
      },
      emotional_patterns: {
        score: 66,
        weight: 0.55,
        rationale: 'Controlled intellect masking occasional restlessness when cases stall.',
      },
      adaptability: {
        score: 68,
        weight: 0.65,
        rationale: 'Revises theories instantly when new physical evidence breaks an assumption.',
      },
      motivation: {
        score: 66,
        weight: 0.7,
        rationale: 'Energized selectively by complex riddles—grows bored quickly by mundane routine.',
      },
      self_perception: {
        score: 82,
        weight: 0.7,
        rationale: 'Unconcerned with convention or external flattery.',
      },
    },
    evidenceRules: [
      'Peak Cognitive Depth (Cognitive >= 85) + Low Social (Social <= 30) + Guarded Boundaries',
    ],
    sourceNotes: 'Arthur Conan Doyle literary detective tradition & cinema adaptations.',
  },
  {
    id: 'mov_hermione_granger',
    name: 'Hermione Granger',
    category: 'movies',
    universe: 'Harry Potter Film Series',
    subRegion: 'International Cinema',
    ...createCharacterImageMeta(
      'mov_hermione_granger',
      'Hermione Granger',
      'movies',
      'starlit archive shelves, glowing hourglass astrolabe, and scholar quill silhouette',
    ),
    shortIntro:
      'A conscientious planner who prepares thoroughly for contingencies while defending friends fiercely.',
    personalityDescription:
      'Combines encyclopedic curiosity with meticulous contingency preparation (packing an enchanted bag weeks before crises). Steady loyalty anchors her perfectionistic urgency.',
    dominantDimensions: ['decision_making', 'motivation'],
    secondaryDimensions: ['cognitive_style', 'adaptability'],
    behaviouralPatterns: [
      'Researches ahead thoroughly and builds backup contingencies before risky outings',
      'Voices honest ethical objections directly even to close friends',
      'Relies on proven references first when sudden surprises hit',
    ],
    coreValues: ['Fairness', 'Prepared responsibility', 'Steadfast loyalty'],
    strengths: ['Thorough preparation', 'Moral clarity under pressure', 'Relentless study drive'],
    limitationsOrContradictions: [
      'Initial anxiety spikes when events violate rules or invalidate prepared schedules',
      'Can sound sharp when peers skip homework or overlook obvious risks',
    ],
    matchingExplanation:
      'Resonates strongly with structured, high-achievement, high-planning profiles who stabilize ambiguity through diligent foresight.',
    interestingConnectionCue:
      'Prides herself on textbook order, yet breaks school and ministry laws immediately whenever fairness demands it.',
    reflectionQuestion:
      'When meticulous preparation covers most risks, what lets you trust spontaneous action on smaller uncertainties?',
    dimensionProfile: {
      decision_making: {
        score: 94,
        weight: 1.0,
        rationale: 'Always anticipates downstream consequences and packs contingency backups.',
      },
      motivation: {
        score: 94,
        weight: 0.95,
        rationale: 'Applies disciplined persistence past exhaustion for both learning and justice.',
      },
      cognitive_style: {
        score: 94,
        weight: 0.9,
        rationale: 'Reads broadly across obscure domains to connect clues.',
      },
      interpersonal_tendencies: {
        score: 62,
        weight: 0.75,
        rationale: 'Loyal defender of vulnerable peers alongside sharp candid directness.',
      },
      adaptability: {
        score: 34,
        weight: 0.75,
        rationale: 'Unsettled by unscripted chaos initially, though brave when forced.',
      },
      emotional_patterns: {
        score: 42,
        weight: 0.65,
        rationale: 'Feels intense distress under failure pressure yet steadies for allies.',
      },
      social_orientation: {
        score: 64,
        weight: 0.6,
        rationale: 'Vocal debater and eager participant in structured academic settings.',
      },
      self_perception: {
        score: 74,
        weight: 0.65,
        rationale: 'Follows through reliably on stated ethical intentions.',
      },
    },
    evidenceRules: [
      'Systematic Planning (Decision >= 80) + Sustained Mastery (Motivation >= 80)',
    ],
    sourceNotes: 'Warner Bros. Harry Potter film characterization (based on J. K. Rowling novels).',
  },
  {
    id: 'mov_forrest_gump',
    name: 'Forrest Gump',
    category: 'movies',
    universe: 'Forrest Gump (1994)',
    subRegion: 'International Cinema',
    ...createCharacterImageMeta(
      'mov_forrest_gump',
      'Forrest Gump',
      'movies',
      'an open highway horizon, drifting white feather emblem, and quiet bench silhouette',
    ),
    shortIntro:
      'An unhurried, concrete realist whose quiet persistence and open loyalty remain steady across decades.',
    personalityDescription:
      'Takes life step by literal step without cynical over-analysis, keeping simple promises completely intact across war, business, and grief through calm routine and genuine affection.',
    dominantDimensions: ['interpersonal_tendencies', 'motivation'],
    secondaryDimensions: ['cognitive_style', 'emotional_patterns'],
    behaviouralPatterns: [
      'Honors spoken promises literally across years—from Bubba’s boat to Jenny’s memory',
      'Responds calmly to sudden chaos by focusing strictly on the concrete next step',
      'Unimpressed by status symbols, money, or social pretension',
    ],
    coreValues: ['Word-keeping loyalty', 'Simple honesty', 'Patience'],
    strengths: ['Steadfast promise keeping', 'Resilient simplicity', 'Warm unpretentious presence'],
    limitationsOrContradictions: [
      'Rarely questions hidden agendas or complex abstract subtext',
      'Follows trusted voices long after others might pivot course',
    ],
    matchingExplanation:
      'Connects well with concrete, calm, steady-routine profiles who value direct promises and loyalty over status-driven overthinking.',
    interestingConnectionCue:
      'Achieves extraordinary scope not through grand strategy, but by simply refusing to quit or betray a promise.',
    reflectionQuestion:
      'Which simple core commitment in your life thrives best when you ignore noisy comparisons around you?',
    dimensionProfile: {
      cognitive_style: {
        score: 16,
        weight: 0.95,
        rationale: 'Strictly concrete, direct interpretation of situations without abstract speculation.',
      },
      motivation: {
        score: 74,
        weight: 0.8,
        rationale: 'Keeps moving gently through simple commitments without vanity metrics.',
      },
      interpersonal_tendencies: {
        score: 92,
        weight: 0.95,
        rationale: 'Extends unwavering generosity and trust toward friends.',
      },
      emotional_patterns: {
        score: 86,
        weight: 0.85,
        rationale: 'Bears profound loss quietly with simple serene tenderness.',
      },
      adaptability: {
        score: 34,
        weight: 0.7,
        rationale: 'Follows familiar habits literally rather than strategic reinventing.',
      },
      decision_making: {
        score: 36,
        weight: 0.65,
        rationale: 'Acts directly on plain spoken word without over-calculation.',
      },
      social_orientation: {
        score: 32,
        weight: 0.75,
        rationale: 'Quiet bench storyteller content in gentle solitude until spoken to.',
      },
      self_perception: {
        score: 80,
        weight: 0.7,
        rationale: 'Completely unbothered by status hierarchy; knows his true priorities.',
      },
    },
    evidenceRules: [
      'Concrete grounding (Cognitive <= 35) + High Interpersonal Warmth & Quiet Persistence',
    ],
    sourceNotes: 'Robert Zemeckis film characterization (Forrest Gump, Paramount Pictures).',
  },
  {
    id: 'mov_rocky_balboa',
    name: 'Rocky Balboa',
    category: 'movies',
    universe: 'Rocky Film Series',
    subRegion: 'International Cinema',
    ...createCharacterImageMeta(
      'mov_rocky_balboa',
      'Rocky Balboa',
      'movies',
      'dawn stone steps overlooking a muted skyline and determined boxer silhouette',
    ),
    shortIntro:
      'A concrete, enduring fighter who measures victory by self-respect and absorbing pressure without breaking.',
    personalityDescription:
      'Speaks plainly, works quietly through early-morning discipline, and carries humble devotion toward Adrian and neighborhood friends while absorbing setbacks longer than anyone predicts.',
    dominantDimensions: ['motivation', 'emotional_patterns'],
    secondaryDimensions: ['cognitive_style', 'self_perception'],
    behaviouralPatterns: [
      'Builds endurance through relentless daily repetition before dawn',
      'Evaluates success internally ("going the distance") rather than external scorecards',
      'Responds calmly when humiliated, channeling hurt into patient preparation',
    ],
    coreValues: ['Self-respect', 'Blue-collar perseverance', 'Loyal devotion'],
    strengths: ['Durability under setback', 'Concrete common-sense warmth', 'Quiet humility'],
    limitationsOrContradictions: [
      'Absorbs punishing punishment too long out of stubborn pride',
      'Uncomfortable with slick strategic or conceptual politics',
    ],
    matchingExplanation:
      'Resonates with practical, persistent, grounded profiles whose resilience comes from quiet endurance rather than flashiness.',
    interestingConnectionCue:
      'Before facing Apollo Creed, he defines victory purely privately—just standing upright at the final bell.',
    reflectionQuestion:
      'What quiet standard of self-respect keeps you going even when external applause fades?',
    dimensionProfile: {
      motivation: {
        score: 94,
        weight: 1.0,
        rationale: 'Continues rising through training and blows after others count him out.',
      },
      cognitive_style: {
        score: 28,
        weight: 0.85,
        rationale: 'Concrete, earthy wisdom focused strictly on tangible effort.',
      },
      emotional_patterns: {
        score: 50,
        weight: 0.8,
        rationale: 'Combines tender hurt and deep grief with patient working-class grit.',
      },
      self_perception: {
        score: 76,
        weight: 0.8,
        rationale: 'Grounded clarity on his own limits and worth without arrogance.',
      },
      interpersonal_tendencies: {
        score: 72,
        weight: 0.7,
        rationale: 'Respectful gentleness toward Adrian, Mickey, and Paulie.',
      },
      social_orientation: {
        score: 62,
        weight: 0.55,
        rationale: 'Warmly neighborly on street corners yet quiet inside gym routines.',
      },
      decision_making: {
        score: 52,
        weight: 0.6,
        rationale: 'Relies on honest daily discipline over subtle tactical calculations.',
      },
      adaptability: {
        score: 56,
        weight: 0.55,
        rationale: 'Learns humbly when pressed to switch fighting stances mid-camp.',
      },
    },
    evidenceRules: [
      'High Persistence (Motivation >= 80) + Concrete Pragmatism (Cognitive <= 35) + Grounded Self-View',
    ],
    sourceNotes: 'Sylvester Stallone screenplay & film series characterization (Rocky).',
  },
  {
    id: 'mov_naina_talwar',
    name: 'Naina Talwar',
    category: 'movies',
    universe: 'Yeh Jawaani Hai Deewani (2013)',
    subRegion: 'Hindi Cinema',
    ...createCharacterImageMeta(
      'mov_naina_talwar',
      'Naina Talwar',
      'movies',
      'snowlit mountain horizon, crisp spectacles outline, and calm reflective journal motif',
    ),
    shortIntro:
      'A thoughtful, conscientious observer who prefers predictable mastery yet learns balanced spontaneity.',
    personalityDescription:
      'Balances careful academic responsibility and guarded privacy with quiet emotional depth, gradually discovering that letting go of strict scripts deepens both joy and connection.',
    dominantDimensions: ['decision_making', 'self_perception'],
    secondaryDimensions: ['emotional_patterns', 'social_orientation'],
    behaviouralPatterns: [
      'Plans diligently and honors responsibilities before chasing novelty',
      'Watches group dynamics calmly from the side before speaking honestly',
      'Maintains firm self-respect when choosing life pacing over restless chasing',
    ],
    coreValues: ['Stability with growth', 'Honest boundaries', 'Steady care'],
    strengths: ['Reliable foresight', 'Grounded emotional balance', 'Quiet self-knowing'],
    limitationsOrContradictions: [
      'Hesitates around spontaneous trips out of fear of wasting planned effort',
      'Keeps strong affection silent until late turning points',
    ],
    matchingExplanation:
      'Fits reflective, measured profiles leaning toward careful decisions, selective social pacing, and balanced inner steadiness.',
    interestingConnectionCue:
      'Balances deep romantic longing with enough self-respect to refuse abandoning her grounded life arbitrarily.',
    reflectionQuestion:
      'Where could giving yourself permission for an unscheduled afternoon enrich the very goals you plan so carefully?',
    dimensionProfile: {
      decision_making: {
        score: 90,
        weight: 0.95,
        rationale: 'Organizes academic, professional, and personal plans carefully ahead.',
      },
      self_perception: {
        score: 82,
        weight: 0.85,
        rationale: 'Chooses authentic stability calmly rather than losing identity to infatuation.',
      },
      social_orientation: {
        score: 28,
        weight: 0.85,
        rationale: 'Quietly shy in noisy groups; opens gradually in trusted friendship.',
      },
      emotional_patterns: {
        score: 64,
        weight: 0.75,
        rationale: 'Feels romantic and family pressure acutely yet restores steady calm.',
      },
      adaptability: {
        score: 42,
        weight: 0.75,
        rationale: 'Starts routine-anchored and gradually embraces unfamiliar freedom.',
      },
      interpersonal_tendencies: {
        score: 76,
        weight: 0.75,
        rationale: 'Observant, caring friend who sets thoughtful boundaries.',
      },
      cognitive_style: {
        score: 60,
        weight: 0.65,
        rationale: 'Practical medical studiousness balanced with quiet daydreams.',
      },
      motivation: {
        score: 78,
        weight: 0.7,
        rationale: 'Consistent diligent career ambition built systematically over years.',
      },
    },
    evidenceRules: [
      'Deliberate Decision-Making + Selective Social Rhythm + Steady Emotional Awareness',
    ],
    sourceNotes: 'Ayan Mukerji film characterization (Yeh Jawaani Hai Deewani).',
  },
  {
    id: 'mov_ved_vardhan',
    name: 'Ved Vardhan Sahni',
    category: 'movies',
    universe: 'Tamasha (2015)',
    subRegion: 'Hindi Cinema',
    ...createCharacterImageMeta(
      'mov_ved_vardhan',
      'Ved Vardhan Sahni',
      'movies',
      'stage curtain split between monochrome routine lines and warm theatrical gold rays',
    ),
    shortIntro:
      'An imaginative spirit split between external routine compliance and vivid expressive authenticity.',
    personalityDescription:
      'Demonstrates striking context sensitivity—performing mechanically inside rigid corporate expectations while bursting into fearless storytelling creativity once social masks drop.',
    dominantDimensions: ['adaptability', 'cognitive_style'],
    secondaryDimensions: ['self_perception', 'emotional_patterns'],
    behaviouralPatterns: [
      'Shifts dramatically between structured outward compliance and spontaneous artistic play',
      'Experiences deep restlessness when daily work contradicts creative identity',
      'Needs honest reflection to integrate external roles with authentic voice',
    ],
    coreValues: ['Authentic self-expression', 'Creative truth', 'Emotional honesty'],
    strengths: ['Imaginative storytelling', 'Vibrant adaptability once unblocked', 'Empathy with raw emotion'],
    limitationsOrContradictions: [
      'Strong gulf between daily habit mask and private expressive core causes strain',
      'Emotional reactivity flares sharply when identity conflict stays repressed',
    ],
    matchingExplanation:
      'Reflects imaginative, emotionally intense profiles or users experiencing sharp contrast between outer conformity and inner instincts.',
    interestingConnectionCue:
      'Reads polite scripts smoothly by day, yet only feels fully real when stepping completely outside conventional expectations.',
    reflectionQuestion:
      'What part of your everyday routine feels borrowed from other people’s scripts rather than genuinely yours?',
    dimensionProfile: {
      cognitive_style: {
        score: 84,
        weight: 0.9,
        rationale: 'Rich imaginative narrative framing and conceptual hunger.',
      },
      self_perception: {
        score: 24,
        weight: 0.95,
        rationale: 'Deep identity split between outer conformity and hidden self until breakthrough.',
      },
      emotional_patterns: {
        score: 32,
        weight: 0.85,
        rationale: 'Visceral emotional intensity bubbling beneath forced composure.',
      },
      adaptability: {
        score: 82,
        weight: 0.8,
        rationale: 'Transforms completely across Corsica vs corporate routine contexts.',
      },
      social_orientation: {
        score: 66,
        weight: 0.55,
        rationale: 'Magnetically expressive when relaxed, withdrawn under rigid pressure.',
      },
      decision_making: {
        score: 36,
        weight: 0.6,
        rationale: 'Caught between mechanical conformity and impulsive leaps.',
      },
      motivation: {
        score: 56,
        weight: 0.65,
        rationale: 'Drifts passively in routine jobs until awakened by genuine creative storytelling.',
      },
      interpersonal_tendencies: {
        score: 64,
        weight: 0.6,
        rationale: 'Warmly playful when unmasked yet distant while pretending corporate compliance.',
      },
    },
    evidenceRules: [
      'High Cognitive Creativity paired with Fluid/Shifting Self-View & Emotional Intensity',
    ],
    sourceNotes: 'Imtiaz Ali film characterization (Tamasha).',
  },
]

export const MOVIE_CHARACTERS: CharacterProfile[] = [
  ...BASE_MOVIE_CHARACTERS,
  ...MOVIE_CHARACTERS_EXPANDED,
]
