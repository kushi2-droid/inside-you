import { createCharacterImageMeta, type CharacterProfile } from './characterTypes.ts'

export const SUPERHERO_CHARACTERS_EXPANDED: CharacterProfile[] = [
  {
    id: 'sup_scarlet_witch',
    name: 'Scarlet Witch (Wanda Maximoff)',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_scarlet_witch',
      'Scarlet Witch (Wanda Maximoff)',
      'superheroes',
      'scarlet chaos-aura hexagons around a twin-crown silhouette',
    ),
    shortIntro:
      'An intensely feeling intuitive guided by profound devotion—and tested fiercely by unhealed grief.',
    personalityDescription:
      'Operates from deep emotional sensitivity and fierce private loyalty—holding immense protective care quietly while struggling terribly whenever overwhelming loss fractures emotional restraint.',
    dominantDimensions: ['emotional_patterns', 'social_orientation'],
    secondaryDimensions: ['adaptability', 'self_perception'],
    behaviouralPatterns: [
      'Retreats quietly into tight domestic sanctuaries whenever grief grows unbearable',
      'Acts swiftly on intuitive feeling and protective attachment rather than detached systems',
      'Experiences deep internal fracture between longing for ordinary peace and immense turmoil',
    ],
    coreValues: ['Chosen home & kinship', 'Emotional truth', 'Fierce protection'],
    strengths: ['Deep intuitive sensitivity', 'Fearless loyalty to loved ones', 'Imaginative world-building'],
    limitationsOrContradictions: [
      'Intense unhealed grief overrides sober ethical boundaries and collateral care',
      'Isolates away from supportive community right when counsel would stabilize perspective',
    ],
    matchingExplanation:
      'Speaks empathetically to deeply feeling, private, highly intuitive profiles who wrestle consciously with emotional overwhelm after deep loss.',
    interestingConnectionCue:
      'Seeks simply quiet ordinary love more fiercely than conquest—yet learns too slowly how denial deepens pain.',
    reflectionQuestion:
      'When strong hurt tempts you to withdraw completely or force an idealized fix, what grounded anchor keeps compassion intact?',
    dimensionProfile: {
      emotional_patterns: {
        score: 16,
        weight: 1.0,
        rationale: 'Extreme visceral grief and longing shaping reality directly.',
      },
      social_orientation: {
        score: 26,
        weight: 0.85,
        rationale: 'Withdraws intensely into quiet private cabins away from crowded arenas.',
      },
      adaptability: {
        score: 64,
        weight: 0.7,
        rationale: 'Reinvents fractured surroundings fluidly out of emotional need.',
      },
      self_perception: {
        score: 36,
        weight: 0.85,
        rationale: 'Fractured identity wrestling between gentle caregiver and feared power.',
      },
      cognitive_style: {
        score: 70,
        weight: 0.65,
        rationale: 'Subtle imaginative intuition into mythic and arcane patterns.',
      },
      decision_making: {
        score: 30,
        weight: 0.8,
        rationale: 'Pulled strongly by emotional urgency over cautious multi-perspective foresight.',
      },
      interpersonal_tendencies: {
        score: 40,
        weight: 0.75,
        rationale: 'Boundless love for inner circle paired with distant distrust of institutions.',
      },
      motivation: {
        score: 82,
        weight: 0.75,
        rationale: 'Relentless focus once committed to reclaiming loved ones.',
      },
    },
    evidenceRules: [
      'Acute Emotional Depth (Emotional <= 30) + Private Reserve + Intuitive Motivation',
    ],
    sourceNotes: 'Wanda Maximoff / Scarlet Witch Marvel Comics & MCU characterization.',
  },
  {
    id: 'sup_hulk_banner',
    name: 'Bruce Banner (The Hulk)',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_hulk_banner',
      'Bruce Banner (The Hulk)',
      'superheroes',
      'emerald gamma molecular rings cradling a composed scientist profile',
    ),
    shortIntro:
      'A gentle, deeply analytical scientist practicing daily patience around powerful hidden intensity.',
    personalityDescription:
      'Balances scholarly curiosity and soft-spoken compassion with chronic vigilance against explosive reactivity—gradually turning bitter internal suppression into calm integrated acceptance.',
    dominantDimensions: ['cognitive_style', 'emotional_patterns'],
    secondaryDimensions: ['decision_making', 'self_perception'],
    behaviouralPatterns: [
      'Retreats to humble clinics away from spotlight to apply practical science peacefully',
      'Monitors emotional pressure carefully—choosing calm de-escalation first',
      'Explores integration across opposing sides ("Smart Hulk") rather than eternal warfare',
    ],
    coreValues: ['Do no harm', 'Scientific curiosity', 'Inner integration'],
    strengths: ['Deep interdisciplinary intellect', 'Gentle compassionate restraint', 'Humble persistence'],
    limitationsOrContradictions: [
      'Years of chronic self-suppression alienate him from his own protective anger',
      'Carries nagging guilt over unpredictable outbursts into isolated caution',
    ],
    matchingExplanation:
      'Matches contemplative, intellectually curious, self-monitoring profiles balancing high sensitivity beneath calm outward gentleness.',
    interestingConnectionCue:
      'Discovers lasting steadiness only once accepting intensity calmly as an ally rather than an enemy to lock away.',
    reflectionQuestion:
      'What quiet signal lets you release mounting pressure constructively before suppression boils over?',
    dimensionProfile: {
      cognitive_style: {
        score: 92,
        weight: 0.95,
        rationale: 'Elite biochemistry and nuclear physics inquiry paired with philosophical self-study.',
      },
      emotional_patterns: {
        score: 54,
        weight: 0.85,
        rationale: 'Practices careful calm breathing over deep explosive reactivity beneath.',
      },
      social_orientation: {
        score: 30,
        weight: 0.8,
        rationale: 'Prefers quiet labs and remote clinics to protect others and recharge.',
      },
      decision_making: {
        score: 76,
        weight: 0.75,
        rationale: 'Cautious, safety-first ethical calculation before unleashing intervention.',
      },
      interpersonal_tendencies: {
        score: 76,
        weight: 0.75,
        rationale: 'Gentle, considerate listener earning deep trust from teammates.',
      },
      self_perception: {
        score: 48,
        weight: 0.8,
        rationale: 'Splits identity sharply across Banner vs Hulk for years before integrating cleanly.',
      },
      adaptability: {
        score: 62,
        weight: 0.65,
        rationale: 'Navigates fugitive exile calmly while mastering radical integration later.',
      },
      motivation: {
        score: 74,
        weight: 0.65,
        rationale: 'Dedicated quietly to finding cures and helping overlooked clinics.',
      },
    },
    evidenceRules: [
      'High Scientific Depth + Gentle Restraint wrestling with Divided Self-Integration',
    ],
    sourceNotes: 'Bruce Banner / Hulk Marvel Comics & MCU characterization.',
  },
  {
    id: 'sup_thor',
    name: 'Thor Odinson',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_thor',
      'Thor Odinson',
      'superheroes',
      'royal storm-indigo sky cracked by silver bifrost rays and Mjolnir hammer silhouette',
    ),
    shortIntro:
      'A booming, warmhearted warrior humbled by loss into generous humility and open resilience.',
    personalityDescription:
      'Begins rash, exuberant, and hungry for glory—gradually stripped of royal ego through defeat and grief until discovering sturdy humor, protective camaraderie, and humble readiness to step aside for worthy duty.',
    dominantDimensions: ['social_orientation', 'interpersonal_tendencies'],
    secondaryDimensions: ['decision_making', 'adaptability'],
    behaviouralPatterns: [
      'Fills heavy rooms effortlessly with booming warmth, celebration, and playful candor',
      'Charges straight into perilous odds relying on visceral nerve rather than cautious blueprints',
      'Rebuilds quietly after devastating defeat without holding stiff resentment toward peers',
    ],
    coreValues: ['Loyal fellowship', 'Courageous humility', 'Generous heart'],
    strengths: ['Warm group morale', 'Fearless front-line grit', 'Humble growth after arrogance'],
    limitationsOrContradictions: [
      'Impulsive pride provokes needless escalation before maturity slows him down',
      'Avoids deep grief temporarily behind distraction and booming humor',
    ],
    matchingExplanation:
      'Resonates warmly with bold, gregarious, big-hearted profiles whose wisdom grows through lived humility rather than stiff caution.',
    interestingConnectionCue:
      'Earns the hammer back only the second he gives up glory completely to save ordinary strangers quietly.',
    reflectionQuestion:
      'What setback helped strip away hollow pride and reveal steadier purpose underneath?',
    dimensionProfile: {
      social_orientation: {
        score: 94,
        weight: 0.95,
        rationale: 'Lively camaraderie in taverns, cosmic battles, and grand feasts alike.',
      },
      interpersonal_tendencies: {
        score: 80,
        weight: 0.85,
        rationale: 'Warmly affectionate and quick to rally allies with earnest enthusiasm.',
      },
      decision_making: {
        score: 22,
        weight: 0.85,
        rationale: 'Leaps swiftly into frontal challenges over slow cautious planning.',
      },
      cognitive_style: {
        score: 24,
        weight: 0.8,
        rationale: 'Concrete action-first warrior sensibility mistrusting intricate plotting.',
      },
      emotional_patterns: {
        score: 48,
        weight: 0.75,
        rationale: 'Exuberant mythic laughter balanced by heavy rock-bottom grief before steady recovery.',
      },
      adaptability: {
        score: 72,
        weight: 0.75,
        rationale: 'Transitions gracefully across nine realms, cosmic comedy, and unlikely allies.',
      },
      motivation: {
        score: 84,
        weight: 0.75,
        rationale: 'Courageous endurance rising back repeatedly after devastating loss.',
      },
      self_perception: {
        score: 78,
        weight: 0.75,
        rationale: 'Discovers proud worthy selfhood far deeper than royal title expectations.',
      },
    },
    evidenceRules: [
      'Boisterous Social Energy + Direct Instinctual Action + Generous Fellowship',
    ],
    sourceNotes: 'Thor Odinson Marvel Comics & MCU characterization.',
  },
  {
    id: 'sup_loki',
    name: 'Loki Laufeyson',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_loki',
      'Loki Laufeyson',
      'superheroes',
      'emerald and burnished brass horned silhouette amid fractured glass illusion shards',
    ),
    shortIntro:
      'A brilliant, mercurial improviser oscillating between lonely theatricality and quiet redemptive care.',
    personalityDescription:
      'Reads room egos sharply and pivots illusions faster than enemies can blink—using wit and cunning defensiveness to mask deep confusion over belonging before finally choosing selfless burden.',
    dominantDimensions: ['adaptability', 'cognitive_style'],
    secondaryDimensions: ['self_perception', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Rewrites alliances and narratives dynamically to keep control in unpredictable chaos',
      'Uses sharp irony to guard wounded longing for recognition and acceptance',
      'Measures power subtly through psychological insight rather than brute collisions',
    ],
    coreValues: ['Clever autonomy', 'Hidden belonging', 'Self-written destiny'],
    strengths: ['Master improvisational agility', 'Sharp psychological insight', 'Theatrical wit'],
    limitationsOrContradictions: [
      'Refusal to stay transparent breeds chronic mutual distrust even with close family',
      'Seeks applause and dreads insignificance at once',
    ],
    matchingExplanation:
      'Mirrors clever, highly adaptable, paradoxical profiles navigating playful brilliance alongside deep private questions of identity.',
    interestingConnectionCue:
      'Accepts eternal lonely stewardship cleanly in silence once realizing true purpose means freeing friends.',
    reflectionQuestion:
      'Where does wearing clever social armor protect you—versus blocking genuine belonging right next to you?',
    dimensionProfile: {
      adaptability: {
        score: 94,
        weight: 0.95,
        rationale: 'Shapeshifting improvisation across timelines, prisons, and royal courts.',
      },
      cognitive_style: {
        score: 88,
        weight: 0.9,
        rationale: 'Quick strategic misdirection and sharp reading of hidden vulnerabilities.',
      },
      interpersonal_tendencies: {
        score: 22,
        weight: 0.85,
        rationale: 'Guarded cynicism and frequent betrayal before late selfless awakening.',
      },
      self_perception: {
        score: 22,
        weight: 0.95,
        rationale: 'Painfully fractured sense of origin and worth across millennia.',
      },
      emotional_patterns: {
        score: 36,
        weight: 0.8,
        rationale: 'Sharp wounded envy and dramatic longing hidden under cool smirk.',
      },
      social_orientation: {
        score: 68,
        weight: 0.7,
        rationale: 'Loves commanding dramatic attention while keeping inner self utterly solitary.',
      },
      decision_making: {
        score: 48,
        weight: 0.65,
        rationale: 'Combines intricate schemes with opportunistic impulsive betrayals.',
      },
      motivation: {
        score: 68,
        weight: 0.65,
        rationale: 'Shifting drive moving from throne-hunger to protective devotion.',
      },
    },
    evidenceRules: [
      'Peak Adaptability (>= 85) + Conceptual Cunning + Fractured Self-View (Self <= 35)',
    ],
    sourceNotes: 'Loki Laufeyson Marvel Comics, MCU, and Loki series characterization.',
  },
  {
    id: 'sup_hawkeye',
    name: 'Hawkeye (Clint Barton)',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_hawkeye',
      'Hawkeye (Clint Barton)',
      'superheroes',
      'violet-slate horizon, crisp bowstring tension arcs, and focused marksman aim',
    ),
    shortIntro:
      'A dryly humorous, grounded family realist anchoring cosmic chaos with sharp situational focus.',
    personalityDescription:
      'Never boasts of grand destiny—holding high-stakes field composure with unassuming precision, calm team loyalty, and quiet devotion to ordinary family life far from headlines.',
    dominantDimensions: ['cognitive_style', 'emotional_patterns'],
    secondaryDimensions: ['decision_making', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Spots subtle tactical angles quietly from elevated vantage points',
      'Keeps rookie teammates grounded through plain-spoken steadiness ("step outside, you are an Avenger")',
      'Separates home family life strictly from noisy public celebrity',
    ],
    coreValues: ['Steady reliability', 'Grounded family protection', 'No-nonsense courage'],
    strengths: ['Calm crisis marksmanship', 'Protective mentorship', 'Clear-eyed realism'],
    limitationsOrContradictions: [
      'Grieves privately by withdrawing into harsh vigilante isolation when family vanishes',
      'Underplays real personal exhaustion out of stubborn dependability',
    ],
    matchingExplanation:
      'Fits practical, steady, unpretentious profiles who stabilize dramatic rooms through calm realism and dependable loyalty.',
    interestingConnectionCue:
      'Wins lasting respect among gods and geniuses strictly through precision, nerve, and common sense.',
    reflectionQuestion:
      'What quiet everyday anchor restores balance best for you after high-pressure demands?',
    dimensionProfile: {
      cognitive_style: {
        score: 24,
        weight: 0.9,
        rationale: 'Purely concrete, spatial-tactical craft over grand cosmic abstractions.',
      },
      emotional_patterns: {
        score: 46,
        weight: 0.85,
        rationale: 'Dry cynical grit and raw bitter Ronin grief fought back daily.',
      },
      decision_making: {
        score: 52,
        weight: 0.75,
        rationale: 'Balances sharpshooter trajectory timing with scrappy mid-fight instincts.',
      },
      interpersonal_tendencies: {
        score: 44,
        weight: 0.85,
        rationale: 'Prickly sarcastic detachment guarding deeply loyal mentorship for select partners.',
      },
      social_orientation: {
        score: 26,
        weight: 0.85,
        rationale: 'Values peaceful isolated farmhouse refuge cleanly away from spotlights.',
      },
      adaptability: {
        score: 84,
        weight: 0.8,
        rationale: 'Improvises scrappy non-superpowered tricks dynamically when gear fails.',
      },
      motivation: {
        score: 68,
        weight: 0.7,
        rationale: 'Grumpy reluctant commitment to getting unglamorous jobs done right.',
      },
      self_perception: {
        score: 80,
        weight: 0.75,
        rationale: 'Knows sharply what he brings ("a guy with a bow") without delusion or shame.',
      },
    },
    evidenceRules: [
      'Concrete Realism + Calm Equanimity + Loyal Grounded Self-View',
    ],
    sourceNotes: 'Clint Barton / Hawkeye Marvel Comics & MCU characterization.',
  },
  {
    id: 'sup_ms_marvel',
    name: 'Ms. Marvel (Kamala Khan)',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_ms_marvel',
      'Ms. Marvel (Kamala Khan)',
      'superheroes',
      'electric gold lightning bolt emblem framed by bright violet-indigo community rooftops',
    ),
    shortIntro:
      'A joyful, community-rooted dreamer balancing creative enthusiasm, family love, and civic care.',
    personalityDescription:
      'Enters hero life with infectious curiosity and affectionate respect for Jersey City neighbors—discovering gradually how personal heritage and collaborative teamwork outshine starry-eyed imitation.',
    dominantDimensions: ['social_orientation', 'interpersonal_tendencies'],
    secondaryDimensions: ['adaptability', 'cognitive_style'],
    behaviouralPatterns: [
      'Turns fan imagination into inventive neighborhood rescue teamwork',
      'Juggles loyal family traditions with earnest independent aspirations',
      'Connects easily across generations through warmth, humor, and earnest listening',
    ],
    coreValues: ['Neighborhood solidarity', 'Creative joy', 'Respectful courage'],
    strengths: ['Infectious teamwork spirit', 'Open-hearted curiosity', 'Grounded heritage'],
    limitationsOrContradictions: [
      'Rushes impulsively into crises trying to prove herself worthy fast',
      'Feels acute guilt whenever secret hero work conflicts with family honesty',
    ],
    matchingExplanation:
      'Connects warmly with collaborative, upbeat, imaginative profiles balancing close family roots with bright outward curiosity.',
    interestingConnectionCue:
      'Never loses everyday affection for corner stores, family dinners, and awkward teenage joy amid cosmic stakes.',
    reflectionQuestion:
      'How do you weave your everyday community roots harmoniously into bigger ambitions rather than treating them as opposites?',
    dimensionProfile: {
      social_orientation: {
        score: 92,
        weight: 0.9,
        rationale: 'Thrives visibly around friends Bruno, Nakia, and neighborhood gatherings.',
      },
      interpersonal_tendencies: {
        score: 88,
        weight: 0.95,
        rationale: 'Warm, inclusive listener deeply devoted to protecting everyday neighbors.',
      },
      adaptability: {
        score: 86,
        weight: 0.8,
        rationale: 'Adjusts flexibly between teen school challenges and sudden cosmic twists.',
      },
      cognitive_style: {
        score: 80,
        weight: 0.75,
        rationale: 'Vibrant creative storytelling imagination and playful fan-theory curiosity.',
      },
      decision_making: {
        score: 20,
        weight: 0.85,
        rationale: 'Follows bright hopeful instinct eagerly before all logistics lock in.',
      },
      emotional_patterns: {
        score: 32,
        weight: 0.8,
        rationale: 'Effervescent fan excitement swinging earnestly into frazzled teen stress and remorse.',
      },
      motivation: {
        score: 56,
        weight: 0.75,
        rationale: 'Good-hearted dreamy procrastinator learning steady everyday discipline.',
      },
      self_perception: {
        score: 26,
        weight: 0.9,
        rationale: 'Juggles deep adolescent self-doubt and hero impostor pressure before embracing her own voice.',
      },
    },
    evidenceRules: [
      'High Community Warmth + Enthusiastic Social Energy + Creative Curiosity',
    ],
    sourceNotes: 'Kamala Khan / Ms. Marvel Marvel Comics & MCU characterization.',
  },
  {
    id: 'sup_storm',
    name: 'Storm (Ororo Munroe)',
    category: 'superheroes',
    universe: 'Marvel / X-Men Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_storm',
      'Storm (Ororo Munroe)',
      'superheroes',
      'silver lightning arcs breaking across serene indigo atmosphere behind a regal cape silhouette',
    ),
    shortIntro:
      'A serene, regal leader whose wide philosophical perspective harmonizes fierce strength with calm control.',
    personalityDescription:
      'Regulates sweeping elemental forces specifically by mastering inner tranquility—offering measured dignity, protective steadiness, and thoughtful unity across deeply fractured teams.',
    dominantDimensions: ['emotional_patterns', 'self_perception'],
    secondaryDimensions: ['decision_making', 'cognitive_style'],
    behaviouralPatterns: [
      'Practices deliberate inner calm continuously so intense emotion never unleashes collateral storm',
      'Mediates bitter team conflicts with dignified patience and authoritative grace',
      'Balances serene detachment cleanly with deep reverence for living nature',
    ],
    coreValues: ['Serene stewardship', 'Principled unity', 'Reverence for life'],
    strengths: ['Poised crisis leadership', 'Emotional mastery', 'Wide unifying vision'],
    limitationsOrContradictions: [
      'Royal dignified reserve makes peers mistake quiet composure for emotional distance',
      'Hides private claustrophobic trauma strictly out of protective leadership habit',
    ],
    matchingExplanation:
      'Parallels calm, self-regulated, reflective leaders who hold broad philosophical perspective while steadying tense rooms gracefully.',
    interestingConnectionCue:
      'Won leadership over X-Men cleanly even without powers—purely through tactical clarity and unshakeable poise.',
    reflectionQuestion:
      'Where does steady composure help guide stressed rooms cleanly—and with whom can you safely voice your quiet personal burdens?',
    dimensionProfile: {
      emotional_patterns: {
        score: 62,
        weight: 0.85,
        rationale: 'Maintains fierce elemental discipline over intense passion tied directly to atmospheric storms.',
      },
      self_perception: {
        score: 92,
        weight: 0.9,
        rationale: 'Regal, grounded clarity across shifting titles from Cairo street orphan to X-Men leader.',
      },
      decision_making: {
        score: 66,
        weight: 0.8,
        rationale: 'Balances elemental field instinct with steady strategic judgment.',
      },
      cognitive_style: {
        score: 62,
        weight: 0.7,
        rationale: 'Ecological intuition paired with wide philosophical grounding.',
      },
      interpersonal_tendencies: {
        score: 68,
        weight: 0.75,
        rationale: 'Protective dignified mentor balancing fierce autonomy with compassion.',
      },
      social_orientation: {
        score: 28,
        weight: 0.8,
        rationale: 'Commands rooms majestically while deeply needing restorative solitude in open sky.',
      },
      adaptability: {
        score: 84,
        weight: 0.85,
        rationale: 'Rides changing winds effortlessly—from Wakandan throne room to punk Morlock tunnels.',
      },
      motivation: {
        score: 84,
        weight: 0.75,
        rationale: 'Enduring commitment to mutant-human coexistence.',
      },
    },
    evidenceRules: [
      'Peak Emotional Equanimity + Grounded Leadership + Wide Conceptual Poise',
    ],
    sourceNotes: 'Ororo Munroe / Storm X-Men comics & screen characterization (Marvel).',
  },
  {
    id: 'sup_nightwing',
    name: 'Nightwing (Dick Grayson)',
    category: 'superheroes',
    universe: 'DC Universe',
    subRegion: 'DC',
    ...createCharacterImageMeta(
      'sup_nightwing',
      'Nightwing (Dick Grayson)',
      'superheroes',
      'cobalt flying-V wing emblem across twilight city cables and agile acrobat silhouette',
    ),
    shortIntro:
      'An agile, encouraging bridge-builder transforming stern solitary training into joyful collaborative leadership.',
    personalityDescription:
      'Inherits rigorous tactical discipline from Batman yet consciously chooses openness, humor, and shared trust—becoming the DC universe’s trusted connective tissue across generations of allies.',
    dominantDimensions: ['interpersonal_tendencies', 'adaptability'],
    secondaryDimensions: ['social_orientation', 'emotional_patterns'],
    behaviouralPatterns: [
      'Keeps high-tension squads coordinated through encouraging candor and quick acrobatic energy',
      'Transforms solitary lessons cleanly into trusting collaborative teamwork',
      'Adapts plans fluently in motion while cheering peers past self-doubt',
    ],
    coreValues: ['Trusting fellowship', 'Independent voice', 'Hopeful discipline'],
    strengths: ['Earned universal ally trust', 'Agile improvisation', 'Encouraging charisma'],
    limitationsOrContradictions: [
      'Absorbs immense leadership expectations cheerfully while neglecting quiet personal rest',
      'Chafes sharply whenever mentors fall back into secretive manipulation',
    ],
    matchingExplanation:
      'Matches outgoing, collaborative, adaptable, resilient profiles who combine sharp competence with warm optimistic teamwork.',
    interestingConnectionCue:
      'Forges his own daylight identity cleanly—keeping every investigative skill without inheriting the bleak isolation.',
    reflectionQuestion:
      'What demanding skill or lesson from a strict influence have you reshaped cleanly into your own healthier, warmer style?',
    dimensionProfile: {
      interpersonal_tendencies: {
        score: 92,
        weight: 0.95,
        rationale: 'Heart of the Titans & Justice League—wins deep cooperative loyalty everywhere.',
      },
      adaptability: {
        score: 92,
        weight: 0.9,
        rationale: 'Acrobatic improvisation and rapid fluid leadership style.',
      },
      social_orientation: {
        score: 92,
        weight: 0.9,
        rationale: 'Warm, witty conversationalist energizing partners on rooftops and offline.',
      },
      emotional_patterns: {
        score: 72,
        weight: 0.75,
        rationale: 'Bright emotional balance overriding childhood trauma cleanly.',
      },
      decision_making: {
        score: 68,
        weight: 0.7,
        rationale: 'Blends trained detective logic with quick dynamic field instincts.',
      },
      self_perception: {
        score: 84,
        weight: 0.8,
        rationale: 'Confident self-definition separate from Bruce Wayne’s shadow.',
      },
      motivation: {
        score: 86,
        weight: 0.75,
        rationale: 'Sustained everyday heroics across Bludhaven with cheerful grit.',
      },
      cognitive_style: {
        score: 54,
        weight: 0.65,
        rationale: 'Sharp practical detective awareness focused on people over cold riddles.',
      },
    },
    evidenceRules: [
      'High Collaborative Trust + Social Agility + Healthy Self-Definition',
    ],
    sourceNotes: 'Dick Grayson / Nightwing DC Comics characterization.',
  },
  {
    id: 'sup_green_lantern',
    name: 'Green Lantern (John Stewart)',
    category: 'superheroes',
    universe: 'DC Universe',
    subRegion: 'DC',
    ...createCharacterImageMeta(
      'sup_green_lantern',
      'Green Lantern (John Stewart)',
      'superheroes',
      'luminous emerald architectural ring blueprints against deep orbital midnight',
    ),
    shortIntro:
      'An architect-soldier whose constructs prioritize structural discipline, clear duty, and quiet poise.',
    personalityDescription:
      'Approaches power with architectural precision—building detailed functional constructs rather than flashy blasts—anchoring chaotic teams through crisp accountability, steady calm, and unpretentious integrity.',
    dominantDimensions: ['decision_making', 'emotional_patterns'],
    secondaryDimensions: ['self_perception', 'motivation'],
    behaviouralPatterns: [
      'Designs durable structural solutions with deliberate engineering patience',
      'Addresses emotional flashpoints calmly with factual directness rather than drama',
      'Bears heavy accountability silently when past errors teach painful caution',
    ],
    coreValues: ['Structural integrity', 'Accountable duty', 'Measured calm'],
    strengths: ['Unhurried tactical poise', 'Concrete reliability', 'Principled straightforwardness'],
    limitationsOrContradictions: [
      'Rigid duty focus makes playful improvisation feel frivolous early on',
      'Guards tender affection under formal composure until tested long-term',
    ],
    matchingExplanation:
      'Aligns closely with methodical, structured, calm, disciplined builders who express care through solid reliability.',
    interestingConnectionCue:
      'Builds every emerald construct internally down to structural nuts, bolts, and rivets—mirroring deep reverence for preparation.',
    reflectionQuestion:
      'When steady structure keeps pressure contained reliably, what small playful step keeps rigor feeling energizing rather than stiff?',
    dimensionProfile: {
      decision_making: {
        score: 94,
        weight: 0.95,
        rationale: 'Architect & Marine precision planning down to fine structural joints.',
      },
      emotional_patterns: {
        score: 84,
        weight: 0.85,
        rationale: 'Calm, poised willpower stabilizing tense interstellar crises.',
      },
      motivation: {
        score: 86,
        weight: 0.85,
        rationale: 'Maintains exacting vigilance cleanly without seeking personal spectacle.',
      },
      self_perception: {
        score: 66,
        weight: 0.8,
        rationale: 'Refuses masks ("nothing to hide") while carrying solemn guilt over past cosmic losses.',
      },
      adaptability: {
        score: 20,
        weight: 0.9,
        rationale: 'By-the-book Marine structural steadiness resisting loose improvisational shortcuts.',
      },
      cognitive_style: {
        score: 44,
        weight: 0.75,
        rationale: 'Concrete architectural engineering focus rather than detached flights of theory.',
      },
      social_orientation: {
        score: 34,
        weight: 0.75,
        rationale: 'Stoic, spare directness avoiding casual small talk.',
      },
      interpersonal_tendencies: {
        score: 48,
        weight: 0.75,
        rationale: 'Stern demanding reliability prioritizing mission order over flattering teammates.',
      },
    },
    evidenceRules: [
      'Structural Deliberation + High Poise + Low Impulsivity',
    ],
    sourceNotes: 'John Stewart / Green Lantern DC Comics & animated canon characterization.',
  },
  {
    id: 'sup_aquaman',
    name: 'Aquaman (Arthur Curry)',
    category: 'superheroes',
    universe: 'DC Universe',
    subRegion: 'DC',
    ...createCharacterImageMeta(
      'sup_aquaman',
      'Aquaman (Arthur Curry)',
      'superheroes',
      'bioluminescent abyssal teal currents framing a golden five-point trident crest',
    ),
    shortIntro:
      'A reluctant, blunt outsider caught between solitary freedom and heavy stewardship of two worlds.',
    personalityDescription:
      'Prefers ocean solitude and blunt honesty over court ceremonial politics—initially resisting leadership completely before embracing practical courage to protect both marine realms and surface neighbors.',
    dominantDimensions: ['cognitive_style', 'interpersonal_tendencies'],
    secondaryDimensions: ['decision_making', 'self_perception'],
    behaviouralPatterns: [
      'Speaks candidly with zero court diplomacy when encountering aristocratic vanity',
      'Prefers autonomous concrete action cleanly over prolonged palace intrigue',
      'Steps up reluctantly into sovereign responsibility whenever innocent habitats face ruin',
    ],
    coreValues: ['Independent authenticity', 'Earth/sea stewardship', 'Plainspoken courage'],
    strengths: ['Direct physical leadership', 'Refusal of political vanity', 'Adaptable grit'],
    limitationsOrContradictions: [
      'Blunt anti-authority pride resists careful alliance diplomacy until crises escalate',
      'Feels caught awkwardly as an outsider to both surface towns and Atlantis',
    ],
    matchingExplanation:
      'Resonates with practical, blunt, autonomous profiles who avoid ceremonial bureaucracy yet step forward fiercely when duty calls.',
    interestingConnectionCue:
      'Turns two-world outsider tension cleanly into the only bridge capable of making peace across divided peoples.',
    reflectionQuestion:
      'Where could honoring a touch more patient diplomacy amplify the plain honesty you bring to a divided group?',
    dimensionProfile: {
      cognitive_style: {
        score: 30,
        weight: 0.8,
        rationale: 'Direct, elemental realism impatient with abstract ceremonial politics.',
      },
      interpersonal_tendencies: {
        score: 44,
        weight: 0.8,
        rationale: 'Brusque anti-pretension edges warmed by rough loyalty toward allies.',
      },
      decision_making: {
        score: 28,
        weight: 0.85,
        rationale: 'Favors fast head-on engagement over courtly deliberation.',
      },
      social_orientation: {
        score: 68,
        weight: 0.75,
        rationale: 'Boisterous tavern camaraderie balanced against fiercely defended solitude on open water.',
      },
      emotional_patterns: {
        score: 34,
        weight: 0.8,
        rationale: 'Candid, quick volatile temper balanced by rough big-hearted camaraderie.',
      },
      adaptability: {
        score: 42,
        weight: 0.8,
        rationale: 'Stubbornly resistant to rigid Atlantean rituals and formal hierarchies.',
      },
      motivation: {
        score: 64,
        weight: 0.7,
        rationale: 'Initially reluctant drifter stepping up chiefly when urgent crises hit home.',
      },
      self_perception: {
        score: 52,
        weight: 0.75,
        rationale: 'Navigates half-breed identity alienation gradually into grounded self-acceptance.',
      },
    },
    evidenceRules: [
      'Concrete Action Bias + Autonomous Directness + Two-World Stewardship',
    ],
    sourceNotes: 'Arthur Curry / Aquaman DC Comics & screen characterization.',
  },
  {
    id: 'sup_martian_manhunter',
    name: "Martian Manhunter (J'onn J'onzz)",
    category: 'superheroes',
    universe: 'DC Universe',
    subRegion: 'DC',
    ...createCharacterImageMeta(
      'sup_martian_manhunter',
      "Martian Manhunter (J'onn J'onzz)",
      'superheroes',
      'deep cobalt starlight dome with crossed crimson-and-emerald stillness symmetry',
    ),
    shortIntro:
      'A quietly observant, gentle solitary figure mourning a lost world while anchoring teammates calmly.',
    personalityDescription:
      'Listens silently to countless anxious minds from the Watchtower with deep serenity, philosophical patience, and tender sadness—rarely claiming spotlight yet serving as teams’ quiet heart.',
    dominantDimensions: ['social_orientation', 'emotional_patterns'],
    secondaryDimensions: ['interpersonal_tendencies', 'cognitive_style'],
    behaviouralPatterns: [
      'Maintains quiet presence above hectic ground battles, coordinating minds peacefully',
      'Responds to intense team panic with unhurried philosophical stillness',
      'Treasures simple earthly warmth quietly despite profound alien isolation',
    ],
    coreValues: ['Compassionate listening', 'Serene dignity', 'Preserving connection'],
    strengths: ['Unhurried telepathic empathy', 'Deep emotional restraint', 'Steadfast Watchtower anchor'],
    limitationsOrContradictions: [
      'Profound lingering solitude makes joining casual everyday joy feel distant',
      'Hides private vulnerability inside solemn calm composure',
    ],
    matchingExplanation:
      'Connects deeply with quiet, empathetic, reflective, low-social profiles who notice unspoken subtext and steady chaotic rooms softly.',
    interestingConnectionCue:
      'Endures losing an entire civilization without bitterness—choosing instead to protect an adopted world gently.',
    reflectionQuestion:
      'When listening quietly to everyone else’s worries comes naturally, who creates quiet space for you to rest too?',
    dimensionProfile: {
      social_orientation: {
        score: 14,
        weight: 0.95,
        rationale: 'Lives quietly on orbital Watchtower observing humanity gently from afar.',
      },
      emotional_patterns: {
        score: 90,
        weight: 0.9,
        rationale: 'Serene, sorrow-matured poise stabilizing tense conflicts calmly.',
      },
      interpersonal_tendencies: {
        score: 92,
        weight: 0.9,
        rationale: 'Deep telepathic empathy understanding even troubled adversaries gently.',
      },
      cognitive_style: {
        score: 88,
        weight: 0.85,
        rationale: 'Philosophical, contemplative perspective spanning planetary time.',
      },
      decision_making: {
        score: 66,
        weight: 0.7,
        rationale: 'Patient reflective weighing balancing deep empathy over cold tactics.',
      },
      adaptability: {
        score: 88,
        weight: 0.85,
        rationale: 'Shapeshifts across appearances seamlessly to shelter lonely survivors.',
      },
      motivation: {
        score: 46,
        weight: 0.8,
        rationale: 'Melancholic solitary observer acting gently out of protection rather than driven conquest.',
      },
      self_perception: {
        score: 52,
        weight: 0.8,
        rationale: 'Haunted lifelong outsider mourning a lost homeland while blending among strangers.',
      },
    },
    evidenceRules: [
      'Low Social Need (Social <= 25) + High Empathy & Serene Poise',
    ],
    sourceNotes: "J'onn J'onzz / Martian Manhunter DC Comics characterization.",
  },
  {
    id: 'sup_oracle',
    name: 'Oracle (Barbara Gordon)',
    category: 'superheroes',
    universe: 'DC Universe',
    subRegion: 'DC',
    ...createCharacterImageMeta(
      'sup_oracle',
      'Oracle (Barbara Gordon)',
      'superheroes',
      'emerald digital clocktower network grid framing a golden owl-wing emblem',
    ),
    shortIntro:
      'A brilliant systems strategist turning life-altering trauma into calm collaborative intelligence.',
    personalityDescription:
      'Responds to catastrophic physical paralysis by reinventing herself completely as Gotham’s central information architect—combining Bruce’s analytical rigor with warm, accessible teamwork.',
    dominantDimensions: ['cognitive_style', 'adaptability'],
    secondaryDimensions: ['decision_making', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Maps wide multi-team intelligence networks cleanly under tight field deadlines',
      'Reframes devastating physical loss dynamically into unprecedented strategic capability',
      'Guides younger allies warmly without inheriting Batman’s secretive coldness',
    ],
    coreValues: ['Resilient reinvention', 'Clear shared intel', 'Empowered teamwork'],
    strengths: ['Rapid systems coordination', 'Graceful resilience past injury', 'Approachable clarity'],
    limitationsOrContradictions: [
      'Pushes relentlessly past exhaustion monitoring threats behind screens around the clock',
      'Occasionally over-protects field teams through constant oversight',
    ],
    matchingExplanation:
      'Resonates strongly with analytical, highly adaptable, methodical profiles who empower groups cleanly through foresight and calm.',
    interestingConnectionCue:
      'Makes the Clocktower feel like trusted shelter rather than cold surveillance.',
    reflectionQuestion:
      'What unexpected pivot forced by difficult change ended up unlocking a deeper strength you rarely used before?',
    dimensionProfile: {
      cognitive_style: {
        score: 96,
        weight: 1.0,
        rationale: 'Master cybersecurity, cryptography, and pattern intelligence coordinator.',
      },
      adaptability: {
        score: 92,
        weight: 0.95,
        rationale: 'Rebuilt identity and entire hero mission cleanly after profound injury.',
      },
      decision_making: {
        score: 92,
        weight: 0.9,
        rationale: 'Coordinates fast multi-branch tactical options with calm clarity.',
      },
      interpersonal_tendencies: {
        score: 82,
        weight: 0.85,
        rationale: 'Collaborative Birds of Prey mentor trusted warmly across teams.',
      },
      motivation: {
        score: 94,
        weight: 0.9,
        rationale: 'Unbroken round-the-clock vigilance turning setback into global scope.',
      },
      emotional_patterns: {
        score: 50,
        weight: 0.8,
        rationale: 'Restless hyper-vigilant edge and sleepless drive carrying crisis pressure.',
      },
      social_orientation: {
        score: 48,
        weight: 0.7,
        rationale: 'Approachable trusted team hub balancing busy comms links with quiet solo strategy.',
      },
      self_perception: {
        score: 82,
        weight: 0.8,
        rationale: 'Unwavering identity—never reduced to tragedy or physical limitation.',
      },
    },
    evidenceRules: [
      'Peak Cognitive & Adaptive Pivot + Methodical Collaborative Coordination',
    ],
    sourceNotes: 'Barbara Gordon / Oracle DC Comics characterization.',
  },
  {
    id: 'sup_invincible',
    name: 'Invincible (Mark Grayson)',
    category: 'superheroes',
    universe: 'Image Comics Universe',
    subRegion: 'Other Universes',
    ...createCharacterImageMeta(
      'sup_invincible',
      'Invincible (Mark Grayson)',
      'superheroes',
      'cobalt sky gradient divided by bold gold-yellow chevron emblem',
    ),
    shortIntro:
      'An earnest, stubbornly idealistic young hero battered repeatedly by brutal real-world trade-offs.',
    personalityDescription:
      'Starts eager for simple clear heroics before watching comforting certainties shatter cleanly—persisting out of raw stubborn conscience and heartfelt care even while bruised and conflicted.',
    dominantDimensions: ['motivation', 'emotional_patterns'],
    secondaryDimensions: ['self_perception', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Refuses tyrannical shortcuts outright even when bruised past physical breaking point',
      'Struggles candidly with agonizing moral gray zones ("being the good guy" costs dearly)',
      'Clings tightly to everyday human anchors (Mom, Eve, friends) amid cosmic disillusionment',
    ],
    coreValues: ['Refusal of tyranny', 'Human empathy', 'Earnest resilience'],
    strengths: ['Unbreakable stubborness against injustice', 'Sincere emotional honesty', 'Humble vulnerability'],
    limitationsOrContradictions: [
      'Idealistic rigidity reacts intensely when pragmatism bends familiar moral lines',
      'Rushes straight into devastating battles before counting collateral limits',
    ],
    matchingExplanation:
      'Fits earnest, resilient, emotionally responsive individuals testing sincere principles against messy real-world limits.',
    interestingConnectionCue:
      'Holds fast to human empathy even after discovering his entire origin story rested on ruthless empire propaganda.',
    reflectionQuestion:
      'When harsh realities challenge simple idealism, how do you hold core compassion without turning naive or bitter?',
    dimensionProfile: {
      motivation: {
        score: 88,
        weight: 0.9,
        rationale: 'Keeps rising through brutal defeats to defend ordinary life.',
      },
      emotional_patterns: {
        score: 36,
        weight: 0.9,
        rationale: 'Overwhelmed viscerally by shock, guilt, and righteous fury.',
      },
      self_perception: {
        score: 56,
        weight: 0.8,
        rationale: 'Re-examines identity intensely ("am I becoming him?") under grief.',
      },
      interpersonal_tendencies: {
        score: 76,
        weight: 0.75,
        rationale: 'Deep caring warmth for friends and civilians over alien empire.',
      },
      decision_making: {
        score: 38,
        weight: 0.75,
        rationale: 'Acts straight from immediate urgency before full strategic appraisal.',
      },
      adaptability: {
        score: 50,
        weight: 0.65,
        rationale: 'Forced slowly out of naive certainties into reluctant complexity.',
      },
      social_orientation: {
        score: 62,
        weight: 0.6,
        rationale: 'Values normal college relationships despite cosmic double life.',
      },
      cognitive_style: {
        score: 48,
        weight: 0.6,
        rationale: 'Moral practical instincts rather than abstract masterminding.',
      },
    },
    evidenceRules: [
      'Earnest Resilience + Emotional Vulnerability + Confronting Moral Grayness',
    ],
    sourceNotes: 'Robert Kirkman / Mark Grayson characterization (Invincible, Image Comics).',
  },
  {
    id: 'sup_hellboy',
    name: 'Hellboy (Anung Un Rama)',
    category: 'superheroes',
    universe: 'Dark Horse / B.P.R.D. Universe',
    subRegion: 'Other Universes',
    ...createCharacterImageMeta(
      'sup_hellboy',
      'Hellboy (Anung Un Rama)',
      'superheroes',
      'crimson stone silhouette, golden severed crown halo, and dry ironclad fist crest',
    ),
    shortIntro:
      'A dryly humorous, blue-collar pragmatist rejecting apocalyptic prophecy to choose everyday decency.',
    personalityDescription:
      'Treats ominous supernatural prophecies with an eye-roll, pancakes, and stubborn common sense—demonstrating serene self-determination against labels others project onto him.',
    dominantDimensions: ['self_perception', 'cognitive_style'],
    secondaryDimensions: ['social_orientation', 'decision_making'],
    behaviouralPatterns: [
      'Defuses grandiose doom prophecies casually with plain-spoken humor and grit',
      'Shaves away symbolic horns cleanly to reject imposed apocalyptic identity',
      'Shows gruff tender respect toward misunderstood outsiders and cats alike',
    ],
    coreValues: ['Self-chosen character', 'Concrete fairness', 'Dry humility'],
    strengths: ['Immunity to grandiose fear', 'Sturdy common sense', 'Loyalty to misfits'],
    limitationsOrContradictions: [
      'Impatient blunt cynicism pushes past subtle mystical warnings too fast',
      'Clings stubbornly to grumpy self-containment inside chaotic bureaucracy',
    ],
    matchingExplanation:
      'Parallels concrete, autonomous, calm-realist profiles who dismiss pompous labels and define integrity on plain terms.',
    interestingConnectionCue:
      'Refuses cosmic destiny completely cleanly simply by valuing small quiet moments over apocalyptic greatness.',
    reflectionQuestion:
      'What external expectation or dramatic label have you quietly outgrown simply by choosing plain everyday decency?',
    dimensionProfile: {
      self_perception: {
        score: 90,
        weight: 0.95,
        rationale: 'Files his own horns down cleanly—refusing imposed destiny outright.',
      },
      cognitive_style: {
        score: 26,
        weight: 0.9,
        rationale: 'Plain, anti-pretentious pragmatism mocking mystical jargon.',
      },
      social_orientation: {
        score: 36,
        weight: 0.75,
        rationale: 'Gruff loner content with cats, coffee, and few close BPRD friends.',
      },
      emotional_patterns: {
        score: 68,
        weight: 0.75,
        rationale: 'Dry steady humor mixed with protective frustration.',
      },
      decision_making: {
        score: 38,
        weight: 0.75,
        rationale: 'Tackles odd emergencies directly hands-on without over-analysis.',
      },
      interpersonal_tendencies: {
        score: 66,
        weight: 0.7,
        rationale: 'Gruff protective tenderness toward Abe, Liz, and harmless spirits.',
      },
      adaptability: {
        score: 54,
        weight: 0.6,
        rationale: 'Takes bizarre occult turns in calm stride while holding blunt habits.',
      },
      motivation: {
        score: 64,
        weight: 0.65,
        rationale: 'Reluctant worker clocking in reliably because somebody needs to.',
      },
    },
    evidenceRules: [
      'High Self-Autonomy + Concrete Humor + Refusal of Imposed Labels',
    ],
    sourceNotes: 'Mike Mignola comics characterization (Hellboy, Dark Horse Comics).',
  },
]
