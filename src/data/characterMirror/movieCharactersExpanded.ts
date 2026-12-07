import { createCharacterImageMeta, type CharacterProfile } from './characterTypes.ts'

export const MOVIE_CHARACTERS_EXPANDED: CharacterProfile[] = [
  {
    id: 'mov_komaram_bheem',
    name: 'Komaram Bheem',
    category: 'movies',
    universe: 'RRR (2022)',
    subRegion: 'Telugu Cinema',
    ...createCharacterImageMeta(
      'mov_komaram_bheem',
      'Komaram Bheem',
      'movies',
      'deep forest monsoon canopy, radiant full moon, and fearless protector silhouette',
    ),
    shortIntro:
      'An openhearted forest protector driven by visceral kinship loyalty and direct physical courage.',
    personalityDescription:
      'Operates completely from immediate human affection and tangible duty rather than political disguise. His unvarnished sincerity disarms even guarded adversaries while his protective fury erupts instantly when innocent kinship is endangered.',
    dominantDimensions: ['interpersonal_tendencies', 'emotional_patterns'],
    secondaryDimensions: ['decision_making', 'cognitive_style'],
    behaviouralPatterns: [
      'Responds directly from heart-first honesty rather than concealed long-range stratagems',
      'Fuses roaring crisis bravery with gentle shyness in everyday personal moments',
      'Rushes straight toward rescuing family regardless of personal odds',
    ],
    coreValues: ['Kinship loyalty', 'Sincere candor', 'Fearless protection'],
    strengths: ['Disarming authenticity', 'Unbreakable protective nerve', 'Concrete resourcefulness'],
    limitationsOrContradictions: [
      'Direct emotional trust leaves him vulnerable to sophisticated double-agents',
      'Acts swiftly on protective impulse before tracing distant tactical traps',
    ],
    matchingExplanation:
      'Connects warmly with expressive, concrete, people-first profiles whose strength lies in direct loyalty rather than guarded calculation.',
    interestingConnectionCue:
      'Walks gently into sophisticated city rooms out of pure promise to rescue one kidnapped child.',
    reflectionQuestion:
      'When trusting openness draws allies close, what quiet check protects you from mistaking polite charm for genuine loyalty?',
    dimensionProfile: {
      interpersonal_tendencies: {
        score: 94,
        weight: 0.95,
        rationale: 'Fiercely tender brotherly warmth toward allies and oppressed communities.',
      },
      emotional_patterns: {
        score: 26,
        weight: 0.95,
        rationale: 'Wears heartfelt sorrow, joy, and righteous anger openly without masking.',
      },
      decision_making: {
        score: 24,
        weight: 0.9,
        rationale: 'Follows immediate moral urgency rather than multi-year covert calculation.',
      },
      cognitive_style: {
        score: 24,
        weight: 0.85,
        rationale: 'Grounded in forest craft, concrete intuition, and plain honesty.',
      },
      social_orientation: {
        score: 76,
        weight: 0.75,
        rationale: 'Warmly approachable camaraderie alongside deep roots with his village community.',
      },
      motivation: {
        score: 92,
        weight: 0.85,
        rationale: 'Unstoppable perseverance until Malli returns safely home.',
      },
      adaptability: {
        score: 42,
        weight: 0.75,
        rationale: 'Earnest tribal directness makes slick political subterfuge deeply unnatural.',
      },
      self_perception: {
        score: 84,
        weight: 0.7,
        rationale: 'Zero identity confusion—stays openly true to his Gond heritage.',
      },
    },
    evidenceRules: [
      'High Interpersonal Kinship + Expressive Emotion + Concrete Direct Action (Decision <= 40)',
    ],
    sourceNotes: 'S. S. Rajamouli film characterization (RRR, DVV Entertainment).',
  },
  {
    id: 'mov_sita_mahalakshmi',
    name: 'Sita Mahalakshmi',
    category: 'movies',
    universe: 'Sita Ramam (2022)',
    subRegion: 'Telugu Cinema',
    ...createCharacterImageMeta(
      'mov_sita_mahalakshmi',
      'Sita Mahalakshmi',
      'movies',
      'vintage cursive letters, snow-draped Kashmir hills, and poised palace silhouette',
    ),
    shortIntro:
      'A serene, dignified idealist who steps quietly away from inherited privilege to protect unconditional integrity.',
    personalityDescription:
      'Balances regal emotional poise with playful warmth and unshakeable personal conviction—relinquishing royal wealth silently rather than compromising peace, dignity, or truth.',
    dominantDimensions: ['self_perception', 'emotional_patterns'],
    secondaryDimensions: ['decision_making', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Communicates deep care with quiet restraint rather than melodramatic display',
      'Makes clean irreversible choices calmly when values clash with inherited status',
      'Honors both personal conviction and compassionate duty without bitterness',
    ],
    coreValues: ['Grace under pressure', 'Unconditional dignity', 'Quiet steadfastness'],
    strengths: ['Composed emotional clarity', 'Moral autonomy over comfort', 'Discreet empathy'],
    limitationsOrContradictions: [
      'Withholds painful truths gracefully for so long that others misunderstand her choices',
      'Accepts heavy silent sacrifice rather than demanding immediate explanation',
    ],
    matchingExplanation:
      'Fits calm, poised, value-anchored individuals who prioritize inner integrity and graceful restraint over loud self-assertion.',
    interestingConnectionCue:
      'Chooses ordinary simplicity over a royal palace cleanly—without once asking for sympathy or credit.',
    reflectionQuestion:
      'When graceful restraint protects harmony quietly, how do you verify your own truth is still shared with those who love you?',
    dimensionProfile: {
      self_perception: {
        score: 92,
        weight: 0.95,
        rationale: 'Walks away calmly from royal fortune with total clarity on personal worth.',
      },
      emotional_patterns: {
        score: 86,
        weight: 0.85,
        rationale: 'Balances serene dignity under war grief with tender composed grace.',
      },
      decision_making: {
        score: 54,
        weight: 0.75,
        rationale: 'Guided quietly by heartfelt conviction rather than hurried impulse.',
      },
      interpersonal_tendencies: {
        score: 76,
        weight: 0.75,
        rationale: 'Deeply generous warmth paired with firm royal boundaries.',
      },
      social_orientation: {
        score: 30,
        weight: 0.75,
        rationale: 'Intensely private poise avoiding empty social display in favor of intimate sincerity.',
      },
      cognitive_style: {
        score: 60,
        weight: 0.7,
        rationale: 'Poetic imagination balanced with grounded quiet observation.',
      },
      motivation: {
        score: 54,
        weight: 0.7,
        rationale: 'Serene faithfulness to love and peace completely free of noisy status ambition.',
      },
      adaptability: {
        score: 40,
        weight: 0.75,
        rationale: 'Unhurried steadfast devotion preserving quiet timeless values across upheaval.',
      },
    },
    evidenceRules: [
      'High Self-Alignment + Emotional Poise paired with Quiet Selective Reserve',
    ],
    sourceNotes: 'Hanu Raghavapudi screenplay & film characterization (Sita Ramam).',
  },
  {
    id: 'mov_kabir_khan',
    name: 'Coach Kabir Khan',
    category: 'movies',
    universe: 'Chak De! India (2007)',
    subRegion: 'Hindi Cinema',
    ...createCharacterImageMeta(
      'mov_kabir_khan',
      'Coach Kabir Khan',
      'movies',
      'stadium floodlights over a dark hockey turf silhouette and sharp whistle outline',
    ),
    shortIntro:
      'A stoic, exacting tactician transforming personal stigma into disciplined collective excellence.',
    personalityDescription:
      'Absorbs years of unfair public scrutiny quietly without seeking pity, channelling relentless tactical structure and austere patience into uniting divided individuals under a shared purpose.',
    dominantDimensions: ['decision_making', 'motivation'],
    secondaryDimensions: ['emotional_patterns', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Holds non-negotiable standards calmly until internal cliques dissolve into mutual respect',
      'Controls emotional reactions visibly so teammates learn poise under pressure',
      'Prefers letting disciplined execution speak louder than defensive interviews',
    ],
    coreValues: ['Collective unity', 'Merit over ego', 'Austere perseverance'],
    strengths: ['Strategic team alignment', 'Unshaken composure under scorn', 'Tactical precision'],
    limitationsOrContradictions: [
      'Guarded austerity makes warmth hard to recognize until trust is tested in crisis',
      'Expects teammates to swallow discomfort almost as sternly as he absorbs it',
    ],
    matchingExplanation:
      'Parallels methodical, self-contained leaders who maintain composure, clear rules, and high persistence when leading through friction.',
    interestingConnectionCue:
      'Walks calmly off the winning pitch alone without chasing headlines—measuring vindication privately.',
    reflectionQuestion:
      'Where could sharing a little more visible warmth alongside your high standards help allies stay steady during tough drills?',
    dimensionProfile: {
      decision_making: {
        score: 92,
        weight: 0.95,
        rationale: 'Builds precise tactical game plans exploiting opponent flaws (chakravyuh formations).',
      },
      motivation: {
        score: 94,
        weight: 0.95,
        rationale: 'Transforms years of disgrace into tireless coaching discipline.',
      },
      emotional_patterns: {
        score: 62,
        weight: 0.85,
        rationale: 'Channels simmering austerity and sharp tough-love intensity into razor focus.',
      },
      social_orientation: {
        score: 42,
        weight: 0.75,
        rationale: 'Private away from spotlights yet sharp and commanding across noisy locker rooms.',
      },
      interpersonal_tendencies: {
        score: 58,
        weight: 0.8,
        rationale: 'Tough unsentimental coach who earns deep fierce unity across divided players.',
      },
      adaptability: {
        score: 78,
        weight: 0.85,
        rationale: 'Adapts lineups, psychology, and tactical roles fluidly mid-tournament.',
      },
      cognitive_style: {
        score: 80,
        weight: 0.75,
        rationale: 'Systems-level pattern diagnosis across player psychology and match tactics.',
      },
      self_perception: {
        score: 72,
        weight: 0.75,
        rationale: 'Carries quiet private sting over public stigma seeking clean vindication.',
      },
    },
    evidenceRules: [
      'Deliberate Strategy + High Drive + Emotional Restraint alongside Solitary Privacy',
    ],
    sourceNotes: 'Shimit Amin & Jaideep Sahni film characterization (Chak De! India, YRF).',
  },
  {
    id: 'mov_geet_dhillon',
    name: 'Geet Dhillon',
    category: 'movies',
    universe: 'Jab We Met (2007)',
    subRegion: 'Hindi Cinema',
    ...createCharacterImageMeta(
      'mov_geet_dhillon',
      'Geet Dhillon',
      'movies',
      'warm sunset train rails, lively golden glow rings, and spirited traveler outline',
    ),
    shortIntro:
      'An effervescent, spontaneous enthusiast whose unfiltered optimism gradually matures into grounded realism.',
    personalityDescription:
      'Brings kinetic warmth and fearless spontaneity into gloomy rooms effortlessly—speaking candidly in immediate motion—yet endures genuine shock when impulsive leaps collide with painful betrayal.',
    dominantDimensions: ['social_orientation', 'adaptability'],
    secondaryDimensions: ['decision_making', 'emotional_patterns'],
    behaviouralPatterns: [
      'Talks through problems aloud with lively humor before cautious calculation finishes',
      'Embraces sudden detours enthusiastically without rigid itineraries',
      'Experiences deep vulnerable crash when misplaced trust shatters idealistic plans',
    ],
    coreValues: ['Joyful authenticity', 'Spontaneous courage', 'Heartfelt honesty'],
    strengths: ['Infectious social lift', 'Uninhibited emotional presence', 'Brave resilience'],
    limitationsOrContradictions: [
      'Rushes into grand romantic leaps before checking whether partners share character',
      'Struggles silently when bright spontaneity fades under real disappointment',
    ],
    matchingExplanation:
      'Mirrors expressive, outgoing, spontaneous individuals energized by momentum, conversation, and learning through lived detours.',
    interestingConnectionCue:
      'Inspires quiet guarded friends simply by treating everyday life as worth living aloud.',
    reflectionQuestion:
      'When lively instinct pulls you fast toward a new leap, what quiet question keeps optimism anchored in realism?',
    dimensionProfile: {
      social_orientation: {
        score: 96,
        weight: 1.0,
        rationale: 'Draws instant energy talking openly with strangers on trains and streets.',
      },
      adaptability: {
        score: 88,
        weight: 0.85,
        rationale: 'Turns missed trains and detours smoothly into joyful adventures.',
      },
      decision_making: {
        score: 14,
        weight: 0.95,
        rationale: 'Makes radical life leaps purely on gut impulse without contingency checks.',
      },
      emotional_patterns: {
        score: 26,
        weight: 0.9,
        rationale: 'Swings vividly from exuberant cheer into deep numbed heartbreak.',
      },
      interpersonal_tendencies: {
        score: 74,
        weight: 0.75,
        rationale: 'Generous, nurturing curiosity pulling withdrawn strangers out of isolation.',
      },
      cognitive_style: {
        score: 40,
        weight: 0.6,
        rationale: 'Lives vividly inside immediate lived sensation rather than abstract theorizing.',
      },
      motivation: {
        score: 44,
        weight: 0.7,
        rationale: 'Driven by excitement and spontaneous flow over rigid goal ladders.',
      },
      self_perception: {
        score: 56,
        weight: 0.7,
        rationale: 'Starts candid ("main apni favourite hoon"), deeply rattled after betrayal.',
      },
    },
    evidenceRules: [
      'High Social Expressiveness (>= 85) + Rapid Spontaneity (Decision <= 30) + Emotional Candor',
    ],
    sourceNotes: 'Imtiaz Ali screenplay & film characterization (Jab We Met).',
  },
  {
    id: 'mov_piku_banerjee',
    name: 'Piku Banerjee',
    category: 'movies',
    universe: 'Piku (2015)',
    subRegion: 'Hindi Cinema',
    ...createCharacterImageMeta(
      'mov_piku_banerjee',
      'Piku Banerjee',
      'movies',
      'architectural drafting lines, warm terracotta palette, and sharp candid poise',
    ),
    shortIntro:
      'A blunt, hyper-conscientious architect balancing fierce everyday competence with restless caregiving strain.',
    personalityDescription:
      'Refuses sugarcoating or false cheer while quietly sacrificing personal ease to uphold practical responsibility—demonstrating how visible impatience often coexists with profound practical loyalty.',
    dominantDimensions: ['motivation', 'emotional_patterns'],
    secondaryDimensions: ['interpersonal_tendencies', 'decision_making'],
    behaviouralPatterns: [
      'Speaks unvarnished blunt truth mid-argument while simultaneously organizing every logistical detail',
      'Feels acute irritability under constant obligation yet refuses abandoning family duty',
      'Finds subtle grounded relief when humor pierces rigid domestic tension',
    ],
    coreValues: ['Practical loyalty', 'Unsentimental honesty', 'Independent capability'],
    strengths: ['Reliable competence under stress', 'Refusal of fake politeness', 'Devoted caregiving'],
    limitationsOrContradictions: [
      'Short-tempered directness pushes away potential allies before they recognize her warmth',
      'Absorbs chronic stress rigidly until exhausting personal outlets',
    ],
    matchingExplanation:
      'Resonates strongly with hardworking, conscientious, candid realists whose intense devotion appears through gritty daily deeds rather than soft words.',
    interestingConnectionCue:
      'Complains fiercely all the way down the highway—yet quietly preserves her eccentric father’s dignity above everything.',
    reflectionQuestion:
      'When steady responsibility leaves you understandably frayed, what small personal boundary lets affection breathe without resentment?',
    dimensionProfile: {
      motivation: {
        score: 86,
        weight: 0.9,
        rationale: 'Carries architectural firm deadlines and demanding full-time eldercare together.',
      },
      emotional_patterns: {
        score: 26,
        weight: 0.95,
        rationale: 'Chronically irritable, candidly stressed, and emotionally intense over daily friction.',
      },
      interpersonal_tendencies: {
        score: 48,
        weight: 0.85,
        rationale: 'Bluntly prickly with newcomers while profoundly faithful to family.',
      },
      decision_making: {
        score: 76,
        weight: 0.8,
        rationale: 'Pragmatic planner organizing travel contingencies, finances, and care schedules.',
      },
      cognitive_style: {
        score: 68,
        weight: 0.65,
        rationale: 'Sharp architectural realism balanced with ironic modern humor.',
      },
      social_orientation: {
        score: 44,
        weight: 0.7,
        rationale: 'Guarded from casual crowds; invests energy narrowly in work and home.',
      },
      adaptability: {
        score: 50,
        weight: 0.6,
        rationale: 'Reluctant around chaotic surprises initially, gradually softens during road trip.',
      },
      self_perception: {
        score: 82,
        weight: 0.75,
        rationale: 'Completely candid about flaws, limits, and independent standards.',
      },
    },
    evidenceRules: [
      'High Practical Conscientiousness + Visceral Emotional Candor + Blunt Boundaries',
    ],
    sourceNotes: 'Shoojit Sircar & Juhi Chaturvedi film characterization (Piku).',
  },
  {
    id: 'mov_nedumaaran',
    name: 'Nedumaaran Rajangam (Maara)',
    category: 'movies',
    universe: 'Soorarai Pottru (2020)',
    subRegion: 'Tamil Cinema',
    ...createCharacterImageMeta(
      'mov_nedumaaran',
      'Nedumaaran Rajangam (Maara)',
      'movies',
      'rising jet-stream arcs across cobalt dawn clouds and determined aviator outline',
    ),
    shortIntro:
      'A relentless, volcanic dreamer dismantling entrenched barriers so ordinary families can reach the sky.',
    personalityDescription:
      'Fuses bold conceptual ambition and scrappy adaptive resilience with raw, volatile pride when dismissed by entrenched gatekeepers—learning gradually how humility and partnership outlast solo fury.',
    dominantDimensions: ['motivation', 'adaptability'],
    secondaryDimensions: ['cognitive_style', 'emotional_patterns'],
    behaviouralPatterns: [
      'Pitches audacious visions repeatedly despite bureaucratic rejection and financial ruin',
      'Explodes honestly when elitist arrogance belittles humble dignity',
      'Builds resourceful grassroots support across villagers and supportive partners once humbled',
    ],
    coreValues: ['Equal opportunity', 'Fearless grit', 'Grassroots dignity'],
    strengths: ['Unbreakable stubborn stamina', 'Audacious problem reframing', 'Bold urgency'],
    limitationsOrContradictions: [
      'Hot defensive temper escalates boardroom negotiations unnecessarily',
      'Obsessive fixation on victory periodically strains loved ones beside him',
    ],
    matchingExplanation:
      'Matches intensely driven, imaginative, emotionally candid builders motivated by challenging unfair gatekeepers.',
    interestingConnectionCue:
      'Discovers true flight only when swallowing fierce personal pride to ask ordinary villagers for small crowdfunded faith.',
    reflectionQuestion:
      'When passionate urgency pushes you to fight gatekeepers head-on, where could collaborative humility open the door faster?',
    dimensionProfile: {
      motivation: {
        score: 96,
        weight: 1.0,
        rationale: 'Refuses defeat across ten years of sabotage, bankruptcy, and bureaucratic blocks.',
      },
      adaptability: {
        score: 78,
        weight: 0.85,
        rationale: 'Pivots business models, aircraft charters, and grassroots funding ingeniously.',
      },
      emotional_patterns: {
        score: 28,
        weight: 0.9,
        rationale: 'Raw, explosive temper and tears under humiliating setbacks.',
      },
      cognitive_style: {
        score: 78,
        weight: 0.8,
        rationale: 'Reframes aviation economics radically for everyday rural passengers.',
      },
      decision_making: {
        score: 46,
        weight: 0.7,
        rationale: 'Balances relentless hustle with bold high-stakes improvisational bets.',
      },
      social_orientation: {
        score: 68,
        weight: 0.65,
        rationale: 'Magnetically rallies rural allies and friends yet clashes inside stiff elites.',
      },
      interpersonal_tendencies: {
        score: 66,
        weight: 0.65,
        rationale: 'Fiercely tender with Bommi after stubborn pride yields.',
      },
      self_perception: {
        score: 74,
        weight: 0.7,
        rationale: 'Grounded roots colliding at times with defensive ego pride.',
      },
    },
    evidenceRules: [
      'Peak Drive (>= 85) + Adaptive Grit alongside Visceral Emotional Fire',
    ],
    sourceNotes: 'Sudha Kongara film characterization (Soorarai Pottru).',
  },
  {
    id: 'mov_george_kutty',
    name: 'Georgekutty',
    category: 'movies',
    universe: 'Drishyam (2013)',
    subRegion: 'Malayalam Cinema',
    ...createCharacterImageMeta(
      'mov_george_kutty',
      'Georgekutty',
      'movies',
      'rain-washed misty hills, layered calendar grid, and calm protective cable-operator silhouette',
    ),
    shortIntro:
      'An understated concrete pragmatist whose methodical foresight and ice-calm restraint guard family above all.',
    personalityDescription:
      'Never boasts of intellect or education—instead pairing quiet small-town routine and keen behavioral observation with patient, layered contingency discipline under severe crisis.',
    dominantDimensions: ['decision_making', 'emotional_patterns'],
    secondaryDimensions: ['social_orientation', 'cognitive_style'],
    behaviouralPatterns: [
      'Rehearses timeline details calmly across innocent daily witnesses without arousing panic',
      'Maintains unhurried small-town composure under hostile interrogation',
      'Learns practical systems through everyday attentive observation rather than formal status',
    ],
    coreValues: ['Protective family duty', 'Quiet vigilance', 'Pragmatic realism'],
    strengths: ['Composure under interrogation', 'Forward timeline architecture', 'Discretion'],
    limitationsOrContradictions: [
      'Compartmentalizes moral openness completely inside a defensive wall of secrecy',
      'Carries solitary guilt quietly to keep family protected from truth',
    ],
    matchingExplanation:
      'Aligns with practical, calm, cautious, methodical profiles who observe people quietly and build resilient real-world contingencies.',
    interestingConnectionCue:
      'Turns casual cinema storytelling habits into razor-sharp real-world behavioral forecasting.',
    reflectionQuestion:
      'Where does careful foresight protect stability—versus leaving you carrying silent tension completely alone?',
    dimensionProfile: {
      decision_making: {
        score: 94,
        weight: 1.0,
        rationale: 'Anticipates interrogation psychology and forensic gaps layers ahead.',
      },
      emotional_patterns: {
        score: 92,
        weight: 0.95,
        rationale: 'Unflinching nervous composure throughout severe questioning and pressure.',
      },
      cognitive_style: {
        score: 28,
        weight: 0.85,
        rationale: 'Sharp practical memory and streetwise observation over academic theory.',
      },
      social_orientation: {
        score: 48,
        weight: 0.7,
        rationale: 'Warm, affable small-town neighbor outward while guarding secrets deeply.',
      },
      interpersonal_tendencies: {
        score: 68,
        weight: 0.75,
        rationale: 'Gentle family warmth contrasting sharp distance toward police inquiries.',
      },
      motivation: {
        score: 76,
        weight: 0.75,
        rationale: 'Steady modest persistence solely protecting peaceful household life.',
      },
      adaptability: {
        score: 84,
        weight: 0.85,
        rationale: 'Re-adapts cover stories calmly whenever new police clues surface.',
      },
      self_perception: {
        score: 74,
        weight: 0.7,
        rationale: 'Knows humbly both his limitations and the silent cost of deception.',
      },
    },
    evidenceRules: [
      'Deliberate Contingency Planning (>= 85) + Calm Poise (>= 80) + Practical Grounding',
    ],
    sourceNotes: 'Jeethu Joseph screenplay & film characterization (Drishyam).',
  },
  {
    id: 'mov_chihiro',
    name: 'Chihiro Ogino',
    category: 'movies',
    universe: 'Spirited Away (2001)',
    subRegion: 'Animation / International Cinema',
    ...createCharacterImageMeta(
      'mov_chihiro',
      'Chihiro Ogino',
      'movies',
      'amber paper-lantern reflections across twilight bridge rails and brave small silhouette',
    ),
    shortIntro:
      'An initially hesitant newcomer who grows into quiet attentive courage and serene compassion.',
    personalityDescription:
      'Begins anxious and reluctant when uprooted from familiar routines, yet steadies herself step by step inside a surreal spirit world—showing humble attentiveness, quiet discernment, and kindness toward lonely strangers.',
    dominantDimensions: ['adaptability', 'interpersonal_tendencies'],
    secondaryDimensions: ['emotional_patterns', 'self_perception'],
    behaviouralPatterns: [
      'Moves past early panic by focusing earnestly on tangible daily tasks',
      'Treats overlooked or unsettling beings (Radish Spirit, No-Face) with calm respect',
      'Retains her real name and core memories despite subtle manipulative pressure',
    ],
    coreValues: ['Humble attentiveness', 'Keeping one’s true name', 'Gentle bravery'],
    strengths: ['Adaptation past initial fear', 'Quiet discernment of truth', 'Compassionate poise'],
    limitationsOrContradictions: [
      'Withdraws timidly before crisis forces her forward into responsibility',
      'Quietly absorbs fear until calm action restores agency',
    ],
    matchingExplanation:
      'Resonates warmly with thoughtful, quiet, sensitive profiles whose courage surfaces quietly through steady care rather than loud bravado.',
    interestingConnectionCue:
      'Conquers chaotic tests not by fighting aggressively, but simply by refusing greed and remembering who she truly is.',
    reflectionQuestion:
      'What seemingly overwhelming change became clearer the moment you focused carefully on one small helpful task right in front of you?',
    dimensionProfile: {
      adaptability: {
        score: 88,
        weight: 0.9,
        rationale: 'Navigates surreal bathhouse rules and train journeys despite trembling fear.',
      },
      interpersonal_tendencies: {
        score: 92,
        weight: 0.95,
        rationale: 'Calmly sees loneliness behind No-Face and rescues Haku gently.',
      },
      self_perception: {
        score: 74,
        weight: 0.8,
        rationale: 'Guards her true name and passes Zeniba & Yubaba discernment tests cleanly.',
      },
      social_orientation: {
        score: 22,
        weight: 0.85,
        rationale: 'Shy, quiet child observer forming deep cautious trust slowly.',
      },
      emotional_patterns: {
        score: 42,
        weight: 0.8,
        rationale: 'Starts visibly anxious and tearful before finding steady courage.',
      },
      decision_making: {
        score: 58,
        weight: 0.65,
        rationale: 'Observant caution paired with brave heartfelt intuitive leaps.',
      },
      cognitive_style: {
        score: 76,
        weight: 0.75,
        rationale: 'Symbolic intuition noticing patterns behind shifting names and tests.',
      },
      motivation: {
        score: 72,
        weight: 0.7,
        rationale: 'Quietly refuses quitting even amid exhausting bathhouse labor.',
      },
    },
    evidenceRules: [
      'Gentle Empathy + Reflective Discernment + Quiet Adaptive Growth',
    ],
    sourceNotes: 'Hayao Miyazaki / Studio Ghibli film characterization (Spirited Away).',
  },
  {
    id: 'mov_po',
    name: 'Po (The Dragon Warrior)',
    category: 'movies',
    universe: 'Kung Fu Panda Series',
    subRegion: 'Animation / International Cinema',
    ...createCharacterImageMeta(
      'mov_po',
      'Po (The Dragon Warrior)',
      'movies',
      'bamboo mist courtyard, yin-yang scroll rings, and playful joyful silhouette',
    ),
    shortIntro:
      'A clumsy, heartfelt enthusiast who turns playful curiosity and self-acceptance into unexpected calm.',
    personalityDescription:
      'Brings buoyant humor, zero pretentiousness, and warm camaraderie wherever rigid training grows solemn—eventually discovering inner peace not by imitating solemn masters, but by accepting his own lively style.',
    dominantDimensions: ['social_orientation', 'adaptability'],
    secondaryDimensions: ['interpersonal_tendencies', 'self_perception'],
    behaviouralPatterns: [
      'Uses genuine enthusiasm and lighthearted humor to disarm stern masters and rivals',
      'Learns toughest skills creatively when connected to joy and everyday curiosity',
      'Doubts his worth silently against polished heroes until realizing authenticity IS strength',
    ],
    coreValues: ['Joyful authenticity', 'Compassionate fellowship', 'Inner peace through self-acceptance'],
    strengths: ['Playful creative agility', 'Zero cynicism', 'Resilient upbeat optimism'],
    limitationsOrContradictions: [
      'Masks genuine insecurity beneath energetic jokes and distraction',
      'Struggles with solemn monotonous drills until finding personal meaning inside them',
    ],
    matchingExplanation:
      'Matches outgoing, playful, adaptable, self-realizing profiles who learn best through curiosity, humor, and relaxed authenticity.',
    interestingConnectionCue:
      'Unlocks ancient secrets on a blank mirror scroll purely because there was never any secret outside owning himself.',
    reflectionQuestion:
      'Where have you been trying to copy someone else’s serious template when your own playful rhythm already holds the strength?',
    dimensionProfile: {
      social_orientation: {
        score: 82,
        weight: 0.85,
        rationale: 'Eager, friendly conversationalist energizing noodles shops and Jade Palace.',
      },
      adaptability: {
        score: 90,
        weight: 0.9,
        rationale: 'Improvises joyful bouncy counters even against rigid classical techniques.',
      },
      interpersonal_tendencies: {
        score: 88,
        weight: 0.85,
        rationale: 'Treats Fierce Five and villagers warmly without status arrogance.',
      },
      self_perception: {
        score: 48,
        weight: 0.8,
        rationale: 'Evolves from deep fanboy self-doubt toward serene inner-peace acceptance.',
      },
      emotional_patterns: {
        score: 74,
        weight: 0.75,
        rationale: 'Recovers cheerfully from mockery and reaches tranquil inner poise.',
      },
      decision_making: {
        score: 44,
        weight: 0.7,
        rationale: 'Spontaneous, experimental action over solemn rulebook blueprints.',
      },
      cognitive_style: {
        score: 74,
        weight: 0.8,
        rationale: 'Encyclopedic Kung Fu lore imagination and conceptual reinterpretation.',
      },
      motivation: {
        score: 80,
        weight: 0.75,
        rationale: 'Tireless training dedication overcoming every early physical setback.',
      },
    },
    evidenceRules: [
      'High Social Warmth + Joyful Adaptability paired with Creative Improvisation',
    ],
    sourceNotes: 'DreamWorks Animation film series characterization (Kung Fu Panda).',
  },
  {
    id: 'mov_carl_fredricksen',
    name: 'Carl Fredricksen',
    category: 'movies',
    universe: 'Up (2009)',
    subRegion: 'Animation / International Cinema',
    ...createCharacterImageMeta(
      'mov_carl_fredricksen',
      'Carl Fredricksen',
      'movies',
      'pastel morning clouds lifting colorful balloon arcs over a quiet porch silhouette',
    ),
    shortIntro:
      'A gruff, routine-anchored realist clinging fiercely to cherished memory before learning new wonder.',
    personalityDescription:
      'Guards wounded devotion behind stubborn crankiness and rigid daily schedules—taking life literally across quiet decades until an earnest young companion persuades him to release heavy relics for living adventure.',
    dominantDimensions: ['adaptability', 'decision_making'],
    secondaryDimensions: ['social_orientation', 'emotional_patterns'],
    behaviouralPatterns: [
      'Protects predictable daily habits rigidly against intrusive change',
      'Shows care through quiet practical gestures long before admitting fondness aloud',
      'Carries enduring faithful loyalty to one shared promise across years',
    ],
    coreValues: ['Faithful remembrance', 'Practical integrity', 'Courage to let go'],
    strengths: ['Steadfast word-keeping', 'Concrete mechanical self-reliance', 'Quiet devotion'],
    limitationsOrContradictions: [
      'Clings stubbornly to physical nostalgia even when it isolates him from living connection',
      'Gruff defensive tone disguises tender grief and affection',
    ],
    matchingExplanation:
      'Speaks closely to lower-adaptability, deliberate, concrete, quiet profiles who value enduring loyalty and predictable anchors.',
    interestingConnectionCue:
      'Literally leaves cherished furniture behind cleanly mid-flight once realizing people matter more than preserved rooms.',
    reflectionQuestion:
      'What cherished old habit or possession has quietly shifted from comforting memory into heavy baggage keeping new life grounded?',
    dimensionProfile: {
      adaptability: {
        score: 18,
        weight: 1.0,
        rationale: 'Fiercely resists neighborhood changes and uninvited disruption before arc.',
      },
      decision_making: {
        score: 78,
        weight: 0.85,
        rationale: 'Deliberately rigs balloons and precise checklist logistics for Paradise Falls.',
      },
      social_orientation: {
        score: 24,
        weight: 0.9,
        rationale: 'Strongly prefers quiet solitude inside his home until Russell persists.',
      },
      cognitive_style: {
        score: 30,
        weight: 0.8,
        rationale: 'Practical, concrete craftsman focused on physical keepsakes and tools.',
      },
      interpersonal_tendencies: {
        score: 52,
        weight: 0.75,
        rationale: 'Gruff protective crust hiding deep quiet tenderness toward Ellie and Russell.',
      },
      emotional_patterns: {
        score: 56,
        weight: 0.7,
        rationale: 'Carries decades of tender sorrow quietly behind crusty impatience.',
      },
      motivation: {
        score: 76,
        weight: 0.75,
        rationale: 'Completes Ellie’s lifelong dream past age and frailty.',
      },
      self_perception: {
        score: 80,
        weight: 0.7,
        rationale: 'Plainly aware of his limitations and true love without vanity.',
      },
    },
    evidenceRules: [
      'Low Adaptability (<= 30) + Solitary Reserve + Concrete Faithful Endurance',
    ],
    sourceNotes: 'Pete Docter & Bob Peterson screenplay / Pixar characterization (Up).',
  },
  {
    id: 'mov_atticus_finch',
    name: 'Atticus Finch',
    category: 'movies',
    universe: 'To Kill a Mockingbird (1962)',
    subRegion: 'International Cinema',
    ...createCharacterImageMeta(
      'mov_atticus_finch',
      'Atticus Finch',
      'movies',
      'courtroom colonnade shadows, crisp brass reading glasses, and serene principled posture',
    ),
    shortIntro:
      'A quietly articulate moral realist modeling calm empathy and principled fairness amid hostile bias.',
    personalityDescription:
      'Combines unhurried courtroom clarity and patient fatherly explanation ("walking around in someone else’s skin") with quiet physical courage completely free of chest-beating vanity.',
    dominantDimensions: ['self_perception', 'emotional_patterns'],
    secondaryDimensions: ['decision_making', 'cognitive_style'],
    behaviouralPatterns: [
      'Speaks with measured calm courtesy even when facing intense hostility or insults',
      'Tests every conclusion carefully against human fairness before pronouncing judgment',
      'Models consistent private integrity—identically fair in kitchens and courtrooms alike',
    ],
    coreValues: ['Equal human dignity', 'Intellectual honesty', 'Calm moral courage'],
    strengths: ['Unrattled equanimity under hate', 'Patient empathy', 'Clear ethical consistency'],
    limitationsOrContradictions: [
      'Deep faith in legal institutions leaves him shaken when prejudice corrupts verdicts',
      'Gentle modesty makes him avoid calling attention to real physical risks until acute danger hits',
    ],
    matchingExplanation:
      'Fits calm, reflective, ethical, self-anchored profiles who pursue fairness through reasoned persuasion rather than loud confrontation.',
    interestingConnectionCue:
      'Never mentions his famous marksmanship skill even to his own children—believing true strength rests in conscience, not force.',
    reflectionQuestion:
      'When consensus around you feels impatient or biased, what calm habit helps you hold empathy without surrendering clarity?',
    dimensionProfile: {
      self_perception: {
        score: 96,
        weight: 1.0,
        rationale: 'Lives identically in private town streets and public courtrooms.',
      },
      emotional_patterns: {
        score: 94,
        weight: 0.95,
        rationale: 'Absorbs threats cleanly without shouting or vengeance.',
      },
      decision_making: {
        score: 92,
        weight: 0.95,
        rationale: 'Methodical, evidence-anchored legal reasoning balancing compassion.',
      },
      cognitive_style: {
        score: 88,
        weight: 0.85,
        rationale: 'Articulate jurisprudence and structural analysis of civic bias.',
      },
      interpersonal_tendencies: {
        score: 88,
        weight: 0.85,
        rationale: 'Deep empathy ("climb inside someone’s skin") alongside firm moral boundaries.',
      },
      social_orientation: {
        score: 52,
        weight: 0.65,
        rationale: 'Courteous neighborly presence yet deeply refreshed reading quietly on the porch.',
      },
      motivation: {
        score: 72,
        weight: 0.7,
        rationale: 'Takes thankless cases steadily out of quiet conscience rather than ambition.',
      },
      adaptability: {
        score: 32,
        weight: 0.75,
        rationale: 'Unhurried principled constancy over rapid improvisational pivoting.',
      },
    },
    evidenceRules: [
      'Peak Self-Integrity + Serene Emotional Restraint + Reasoned Fairness',
    ],
    sourceNotes: 'Harper Lee novel & Robert Mulligan film adaptation characterization.',
  },
  {
    id: 'mov_elizabeth_bennet',
    name: 'Elizabeth Bennet',
    category: 'movies',
    universe: 'Pride and Prejudice (2005)',
    subRegion: 'International Cinema',
    ...createCharacterImageMeta(
      'mov_elizabeth_bennet',
      'Elizabeth Bennet',
      'movies',
      'English countryside dawn mist arches, parchment wit motif, and poised independent silhouette',
    ),
    shortIntro:
      'An incisive, witty observer learning honestly to question her own quick social judgments.',
    personalityDescription:
      'Combines sharp conversational sparkle and stubborn independence against pressure with enough intellectual honesty to read painful truth clearly and admit where early pride misled her.',
    dominantDimensions: ['cognitive_style', 'self_perception'],
    secondaryDimensions: ['social_orientation', 'adaptability'],
    behaviouralPatterns: [
      'Reads absurd social pretensions rapidly through sharp humor and candid questioning',
      'Refuses comfortable marriage pressures out of uncompromising self-respect',
      'Revises proud first impressions honestly once clear counter-evidence arrives',
    ],
    coreValues: ['Authentic self-respect', 'Intellectual honesty', 'Clear discernment'],
    strengths: ['Incisive social wit', 'Autonomous boundary setting', 'Capacity for honest self-correction'],
    limitationsOrContradictions: [
      'Quick confidence in reading people blinds her early to Darcy’s restraint and Wickham’s charm',
      'Protective irony keeps genuine tenderness guarded until truth catches up',
    ],
    matchingExplanation:
      'Matches curious, articulate, independent profiles confident in questioning conventions yet humble enough to revise assumptions.',
    interestingConnectionCue:
      'Turns the harsh mirror inward mid-letter ("Till this moment, I never knew myself") rather than defending flawed pride.',
    reflectionQuestion:
      'Where might your quick first read of someone’s demeanor miss quiet character that only patience reveals?',
    dimensionProfile: {
      cognitive_style: {
        score: 82,
        weight: 0.9,
        rationale: 'Sharp wit dissecting social absurdity, irony, and motive.',
      },
      self_perception: {
        score: 86,
        weight: 0.9,
        rationale: 'Rejects unauthentic convention cleanly while confronting personal prejudice.',
      },
      social_orientation: {
        score: 80,
        weight: 0.85,
        rationale: 'Animated conversationalist thriving inside spirited witty dialogue.',
      },
      adaptability: {
        score: 76,
        weight: 0.75,
        rationale: 'Updates entrenched judgment honestly once presented clear evidence.',
      },
      interpersonal_tendencies: {
        score: 48,
        weight: 0.8,
        rationale: 'Fiercely protective toward Jane while slicing candidly through arrogant flattery.',
      },
      decision_making: {
        score: 38,
        weight: 0.75,
        rationale: 'Spontaneous quick impressions early on learning deeper pause through humility.',
      },
      emotional_patterns: {
        score: 56,
        weight: 0.7,
        rationale: 'Spirited pride and tart vulnerability guarded behind bright wit.',
      },
      motivation: {
        score: 60,
        weight: 0.65,
        rationale: 'Values genuine contentment and equality above status climbing.',
      },
    },
    evidenceRules: [
      'Independent Wit + Self-Clarity + Intellectual Self-Correction',
    ],
    sourceNotes: 'Jane Austen novel & Joe Wright film adaptation characterization.',
  },
  {
    id: 'mov_katniss_everdeen',
    name: 'Katniss Everdeen',
    category: 'movies',
    universe: 'The Hunger Games Film Series',
    subRegion: 'International Cinema',
    ...createCharacterImageMeta(
      'mov_katniss_everdeen',
      'Katniss Everdeen',
      'movies',
      'evergreen forest dusk, crisp golden mockingjay crest arc, and taut bow silhouette',
    ),
    shortIntro:
      'A hyper-vigilant survivor driven by concrete protective instinct who distrusts spectacle completely.',
    personalityDescription:
      'Prefers silent woodland self-sufficiency over polished rhetoric, acting boldly out of protective care for vulnerable family while struggling deeply against performative political manipulation.',
    dominantDimensions: ['social_orientation', 'interpersonal_tendencies'],
    secondaryDimensions: ['adaptability', 'emotional_patterns'],
    behaviouralPatterns: [
      'Volunteers immediately out of protective love rather than ideological speeches',
      'Scans rooms skeptically for hidden traps and distrusts easy political flattery',
      'Adapts tactile survival instincts rapidly while hating forced social performance',
    ],
    coreValues: ['Protective loyalty', 'Concrete honesty', 'Refusal of exploitation'],
    strengths: ['Resourceful crisis survival', 'Unflinching defense of the weak', 'Skepticism of propaganda'],
    limitationsOrContradictions: [
      'Severe hyper-vigilance blocks trusting teammates until shared survival proves intent',
      'Freezes or erupts candidly whenever forced into performative diplomacy',
    ],
    matchingExplanation:
      'Fits fiercely independent, protective, lower-social, skeptical realists who act through tangible loyalty rather than social polish.',
    interestingConnectionCue:
      'Becomes a rebellion’s symbol completely reluctantly—caring primarily about saving one younger sister and protecting friends.',
    reflectionQuestion:
      'When sharp vigilance protects you inside uncertain systems, how do you recognize genuine allies worthy of lowering your guard?',
    dimensionProfile: {
      social_orientation: {
        score: 18,
        weight: 0.95,
        rationale: 'Deeply uncomfortable in Capitol cameras; restores sanity alone in woods.',
      },
      interpersonal_tendencies: {
        score: 26,
        weight: 0.9,
        rationale: 'Fiercely guarded skepticism toward consensus combined with quiet fierce care for Rue & Prim.',
      },
      adaptability: {
        score: 76,
        weight: 0.85,
        rationale: 'Reacts nimbly across hostile arenas when rules shift overnight.',
      },
      cognitive_style: {
        score: 36,
        weight: 0.75,
        rationale: 'Concrete hunter-tracker focus over abstract propaganda theories.',
      },
      emotional_patterns: {
        score: 38,
        weight: 0.85,
        rationale: 'Carries raw trauma, protective fury, and strained nervous vigilance.',
      },
      decision_making: {
        score: 48,
        weight: 0.65,
        rationale: 'Tactical survival caution balanced by impulsive defiant leaps.',
      },
      motivation: {
        score: 78,
        weight: 0.7,
        rationale: 'Relentless endurance strictly to protect loved ones from harm.',
      },
      self_perception: {
        score: 64,
        weight: 0.65,
        rationale: 'Rejects gilded rebel persona cleanly even while confused by her symbol status.',
      },
    },
    evidenceRules: [
      'Solitary Self-Reliance (Social <= 28) + Guarded Boundaries + Concrete Survival Adaptability',
    ],
    sourceNotes: 'Suzanne Collins novel & film series characterization (The Hunger Games).',
  },
  {
    id: 'mov_chitti_babu',
    name: 'Chitti Babu',
    category: 'movies',
    universe: 'Rangasthalam (2018)',
    subRegion: 'Telugu Cinema',
    ...createCharacterImageMeta(
      'mov_chitti_babu',
      'Chitti Babu',
      'movies',
      'Godavari river dusk ripples, rustic water-pump wheel silhouette, and golden harvest sky',
    ),
    shortIntro:
      'An exuberant, playful villager whose sunny warmth masks fierce hidden loyalty and moral awakening.',
    personalityDescription:
      'Navigates partial deafness and social condescension with lively teasing humor and hands-on craft—refusing self-pity cleanly—until betrayal against his brother awakens unrelenting concrete resolve.',
    dominantDimensions: ['social_orientation', 'cognitive_style'],
    secondaryDimensions: ['interpersonal_tendencies', 'emotional_patterns'],
    behaviouralPatterns: [
      'Deflects social slights cheerfully with infectious humor and village banter',
      'Reads real intent through close visual attentiveness and lip-reading pragmatism',
      'Turns lighthearted simplicity into uncompromising follow-through once family trust is broken',
    ],
    coreValues: ['Joyful resilience', 'Brotherly devotion', 'Unpretentious dignity'],
    strengths: ['Practical grit', 'Magnetic community warmth', 'Zero self-pity'],
    limitationsOrContradictions: [
      'Dismisses corrupt village politics naively until violence hits home personally',
      'Holds deep silent shock once betrayal destroys sunny assumptions',
    ],
    matchingExplanation:
      'Resonates with warm, hands-on, concrete, socially lively profiles who value laughter and tangible devotion until loyalty is tested.',
    interestingConnectionCue:
      'Transforms an overlooked rural vulnerability cleanly into sharp observant presence nobody anticipates.',
    reflectionQuestion:
      'When cheerful optimism smooths over quiet friction around you, what early sign tells you it is time to engage seriously?',
    dimensionProfile: {
      social_orientation: {
        score: 76,
        weight: 0.85,
        rationale: 'Lives vividly inside lively village kinship while retreating into quiet solitude once grief hits.',
      },
      cognitive_style: {
        score: 18,
        weight: 0.9,
        rationale: 'Purely tangible everyday wisdom focused on river irrigation and craft.',
      },
      interpersonal_tendencies: {
        score: 56,
        weight: 0.85,
        rationale: 'Deeply devoted to brother and villagers yet turns guarded and fiercely skeptical toward corrupt power.',
      },
      emotional_patterns: {
        score: 36,
        weight: 0.85,
        rationale: 'Mask of cheerful buoyancy shatters into raw simmering heartbreak and wrath after betrayal.',
      },
      decision_making: {
        score: 26,
        weight: 0.8,
        rationale: 'Acts spontaneously on mischievous curiosity and visceral instinct before calculating consequences.',
      },
      adaptability: {
        score: 70,
        weight: 0.8,
        rationale: 'Improvises playful witty workarounds around partial deafness effortlessly.',
      },
      motivation: {
        score: 66,
        weight: 0.75,
        rationale: 'Easygoing river mechanic contented with simple dignity until family injustice awakens fierce persistence.',
      },
      self_perception: {
        score: 78,
        weight: 0.7,
        rationale: 'Comfortable in simple selfhood without craving status validation.',
      },
    },
    evidenceRules: [
      'Concrete Warmth + High Social Camaraderie paired with Protective Awakening',
    ],
    sourceNotes: 'Sukumar screenplay & film characterization (Rangasthalam).',
  },
]
