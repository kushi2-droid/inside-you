import { createCharacterImageMeta, type CharacterProfile } from './characterTypes.ts'
import { HINDU_MYTHOLOGY_EXPANDED } from './hinduMythologyExpanded.ts'

const BASE_HINDU_MYTHOLOGY_CHARACTERS: CharacterProfile[] = [
  {
    id: 'myt_krishna',
    name: 'Sri Krishna (Epic Counsel Tradition)',
    category: 'mythology',
    universe: 'Mahabharata & Bhagavad Gita Tradition',
    subRegion: 'Itihasa & Philosophical Tradition',
    ...createCharacterImageMeta(
      'myt_krishna',
      'Sri Krishna (Epic Counsel Tradition)',
      'mythology',
      'sapphire-blue twilight arch, serene peacock-feather crest, and traditional flute motif',
    ),
    shortIntro:
      'As portrayed in epic narrative and philosophical counsel: serene discernment paired with joyful adaptability.',
    personalityDescription:
      'Across Mahabharata diplomacy and the Bhagavad Gita dialogue, this literary-philosophical portrait reflects lucid multi-perspectival insight (`samatva` — steadiness amid crisis), agile timing between peace-making and decisive strategy, and detached clarity free from rigid dogma.',
    dominantDimensions: ['emotional_patterns', 'cognitive_style'],
    secondaryDimensions: ['adaptability', 'decision_making'],
    behaviouralPatterns: [
      'Remains calm, playful, and clear-eyed even inside catastrophic battlefield grief',
      'Explores multiple philosophical angles calmly before guiding bewildered allies toward clarity',
      'Pursues diplomacy exhaustively first, yet adapts swiftly when peaceful avenues collapse',
    ],
    coreValues: ['Equanimity (samatva)', 'Contextual dharma', 'Selfless action without attachment'],
    strengths: ['Steadiness amid chaos', 'Deep philosophical clarity', 'Flexible strategic timing'],
    limitationsOrContradictions: [
      'Contextual pragmatism looks paradoxical or unsettling to followers attached to rigid convention',
      'Accepts hard tragic costs calmly without clinging to comforting illusions',
    ],
    matchingExplanation:
      'Offered strictly as a philosophical–narrative parallel for profiles showing high emotional steadiness, wide conceptual clarity, and calm adaptability.',
    interestingConnectionCue:
      'Holds deep reverence for principled duty (`dharma`), yet consistently challenges rigid formal rules whenever compassion and larger clarity demand flexibility.',
    reflectionQuestion:
      'When familiar rules collide with an unforeseen dilemma, how do you distinguish wise adaptation from convenient rationalization?',
    dimensionProfile: {
      emotional_patterns: {
        score: 94,
        weight: 1.0,
        rationale: 'Epic emblem of unshaken equanimity (`sthitaprajna`) amidst conflict and joy alike.',
      },
      cognitive_style: {
        score: 92,
        weight: 0.95,
        rationale: 'Synthesizes karma, jnana, and practical statecraft seamlessly in counsel.',
      },
      adaptability: {
        score: 94,
        weight: 0.95,
        rationale: 'Shifts effortlessly between humble peace envoy, charioteer, and strategic advisor.',
      },
      decision_making: {
        score: 84,
        weight: 0.8,
        rationale: 'Maps long-horizon social and ethical consequences calmly before acting.',
      },
      self_perception: {
        score: 92,
        weight: 0.85,
        rationale: 'Complete alignment of word, stillness, and unattached intention.',
      },
      interpersonal_tendencies: {
        score: 82,
        weight: 0.75,
        rationale: 'Listens patiently to Arjuna’s breakdown before reframing gently.',
      },
      social_orientation: {
        score: 86,
        weight: 0.85,
        rationale: 'Engages effortlessly across friendship circles, diplomatic halls, and public assemblies.',
      },
      motivation: {
        score: 68,
        weight: 0.7,
        rationale: 'Acts purposefully without frantic personal ambition (`nishkama` equanimity).',
      },
    },
    evidenceRules: [
      'High Emotional Poise + Wide Conceptual Synthesis + Calm Tactical Flexibility',
    ],
    sourceNotes:
      'Literary & philosophical parallel drawn from the Mahabharata and Bhagavad Gita commentarial traditions (not equating any user with divinity).',
  },
  {
    id: 'myt_arjuna',
    name: 'Arjuna',
    category: 'mythology',
    universe: 'Mahabharata',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_arjuna',
      'Arjuna',
      'mythology',
      'golden-ochre dawn temple arch, Gandiva longbow curve, and radiant focus halo',
    ),
    shortIntro:
      'A deeply conscientious, mastery-focused archer whose rigorous skill coexists with acute moral introspection.',
    personalityDescription:
      'Represents total single-pointed concentration (`ekagrata` — seeing only the bird’s eye) paired with genuine ethical sensitivity when duty forces him to confront cherished elders on the opposite side.',
    dominantDimensions: ['motivation', 'cognitive_style'],
    secondaryDimensions: ['decision_making', 'emotional_patterns'],
    behaviouralPatterns: [
      'Trains through relentless nocturnal discipline to master difficult skills without shortcuts',
      'Asks penetrating ethical "why" questions even at the threshold of decisive action',
      'Absorbs rigorous feedback earnestly from teachers and trusted counsel',
    ],
    coreValues: ['Craft mastery', 'Conscientious inquiry', 'Loyal fellowship'],
    strengths: ['Deep unbroken focus', 'Sincere self-questioning', 'Disciplined execution'],
    limitationsOrContradictions: [
      'Ethical overwhelm at Kurukshetra temporarily freezes high-stakes decisiveness',
      'Oscillates between confident prowess and heavy introspective hesitation',
    ],
    matchingExplanation:
      'Mirrors mastery-oriented, curious, conscientious individuals who pursue excellence intensely yet still pause for deep ethical reflection.',
    interestingConnectionCue:
      'Often remembered as the matchless warrior, yet his most enduring epic scene is openly setting down his bow to confess moral doubt.',
    reflectionQuestion:
      'When deep conscientiousness raises hard doubts before a crucial step, what helps you move from paralysis into grounded responsibility?',
    dimensionProfile: {
      motivation: {
        score: 94,
        weight: 1.0,
        rationale: 'Iconic embodiment of sustained mastery practice (`sadhana` and concentration).',
      },
      cognitive_style: {
        score: 82,
        weight: 0.85,
        rationale: 'Seeks deep clarity on causes, ethics, and duty before resolving crisis.',
      },
      decision_making: {
        score: 62,
        weight: 0.7,
        rationale: 'Disciplined executor once resolved, yet pauses deeply when values clash.',
      },
      emotional_patterns: {
        score: 44,
        weight: 0.85,
        rationale: 'Deep compassion and grief shake his composure visibly prior to dialogue.',
      },
      interpersonal_tendencies: {
        score: 76,
        weight: 0.7,
        rationale: 'Respectful student, loyal brother, and open listener to honest counsel.',
      },
      self_perception: {
        score: 58,
        weight: 0.7,
        rationale: 'Genuinely self-aware enough to acknowledge confusion rather than fake bravado.',
      },
      social_orientation: {
        score: 58,
        weight: 0.55,
        rationale: 'Warmly respected companion across courts while deeply introspective before battle.',
      },
      adaptability: {
        score: 64,
        weight: 0.6,
        rationale: 'Learns through varied exile hardships from ascetic penance to disguised court roles.',
      },
    },
    evidenceRules: [
      'High Craft Mastery (Motivation >= 80) + Philosophical Inquiry alongside nuanced moral pause',
    ],
    sourceNotes:
      'Narrative portrait based on Vyasa’s Mahabharata (Adi, Vana, and Bhishma Parvas).',
  },
  {
    id: 'myt_karna',
    name: 'Karna',
    category: 'mythology',
    universe: 'Mahabharata',
    subRegion: 'Itihasa & Regional Epic Literature',
    ...createCharacterImageMeta(
      'myt_karna',
      'Karna',
      'mythology',
      'crimson solar-chariot wheel radiance, golden armor outline, and dusk horizon',
    ),
    shortIntro:
      'A fiercely generous, proud warrior whose tragedy unfolds between personal honor and wounded belonging.',
    personalityDescription:
      'Known across classical and regional tellings for boundless generosity (`dana` — giving even his protective armor away) and unshakeable loyalty to his one loyal ally, paired with deep reactivity around status, identity, and recognition.',
    dominantDimensions: ['motivation', 'emotional_patterns'],
    secondaryDimensions: ['self_perception', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Honors extreme personal generosity regardless of personal cost or tactical risk',
      'Clings fiercely to loyalty commitments even when sensing an unjust course',
      'Reacts sharply whenever competence is dismissed or social origins are mocked',
    ],
    coreValues: ['Boundless generosity (dana)', 'Fierce friendship loyalty', 'Personal honor'],
    strengths: ['Unstinting courage', 'Magnanimous giving', 'Endurance of hardship'],
    limitationsOrContradictions: [
      'Wounded desire for validation entangles loyalty with destructive rivalry',
      'Emotional pride sometimes overrides quiet ethical reflection',
    ],
    matchingExplanation:
      'Speaks to driven, fiercely loyal, deeply sensitive profiles balancing autonomous pride with longing for fair recognition.',
    interestingConnectionCue:
      'Shows effortless tenderness giving freely to petitioners without counting cost, yet remains painfully guarded around rivals.',
    reflectionQuestion:
      'When past slights or loyalty to allies pull against your quieter conscience, which voice deserves greater honesty?',
    dimensionProfile: {
      motivation: {
        score: 86,
        weight: 0.9,
        rationale: 'Rebuilt mastery tirelessly despite repeated social exclusion.',
      },
      emotional_patterns: {
        score: 28,
        weight: 0.95,
        rationale: 'Visceral vulnerability around dignity, rejection, and fierce personal pride.',
      },
      self_perception: {
        score: 32,
        weight: 0.9,
        rationale: 'Deeply divided identity seeking rightful acknowledgment across painful secrets.',
      },
      interpersonal_tendencies: {
        score: 52,
        weight: 0.75,
        rationale: 'Boundless generosity to petitioners paired with bitter rivalry toward Pandavas.',
      },
      decision_making: {
        score: 42,
        weight: 0.7,
        rationale: 'Moves on vow, emotion, and pride even when foreseeing tragic fallout.',
      },
      adaptability: {
        score: 36,
        weight: 0.65,
        rationale: 'Locks permanently into fixed oath-bound sides regardless of turning tides.',
      },
      cognitive_style: {
        score: 64,
        weight: 0.65,
        rationale: 'Reflective, poignant fatalism when contemplating destiny with Krishna.',
      },
      social_orientation: {
        score: 64,
        weight: 0.6,
        rationale: 'Holds visible kingly status in public court while feeling inwardly orphaned.',
      },
    },
    evidenceRules: [
      'High Driven Honor alongside Visceral Emotional Intensity & Sensitivity to Belonging',
    ],
    sourceNotes:
      'Literary character study across Vyasa Mahabharata and diverse classical Indian retellings (e.g., Bhasa’s Karnabharam, regional poetic traditions).',
  },
  {
    id: 'myt_rama',
    name: 'Sri Rama (Literary Dharma Tradition)',
    category: 'mythology',
    universe: 'Valmiki Ramayana & Classical Literature',
    subRegion: 'Ramayana Literary Tradition',
    ...createCharacterImageMeta(
      'myt_rama',
      'Sri Rama (Literary Dharma Tradition)',
      'mythology',
      'serene emerald forest canopy, sacred arch symmetry, and calm bow-and-lotus crest',
    ),
    shortIntro:
      'Emblematic in epic literature of steadfast word-keeping (`satya`), calm duty, and composed restraint.',
    personalityDescription:
      'Portrayed across Valmiki’s Ayodhya and Aranya Kandas as accepting crown or fourteen-year forest exile with identical calm facial poise—anchoring relationships, governance, and hardship in deliberate integrity.',
    dominantDimensions: ['self_perception', 'emotional_patterns'],
    secondaryDimensions: ['decision_making', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Honors spoken promises silently even when reversing expectations costs high personal comfort',
      'Treats allies across varied social backgrounds (Guha, Sugriva, Vibhishana) with equal courtesy',
      'Maintains calm deliberate composure—neither jubilant at coronation nor bitter at banishment',
    ],
    coreValues: ['Truth to one’s word', 'Equal courtesy (`samadrishti`)', 'Ethical duty'],
    strengths: ['Unhurried inner composure', 'Principled accountability', 'Graceful hospitality'],
    limitationsOrContradictions: [
      'Strict prioritization of public duty over private tenderness creates painful tensions noted critically by later poets and regional commentators',
    ],
    matchingExplanation:
      'Resonates as a literary parallel for highly disciplined, emotionally composed, value-anchored profiles who value word-keeping and deliberation.',
    interestingConnectionCue:
      'Welcomes allies across every boundary (`Vibhishana sharanagati`) purely by intent rather than past allegiance.',
    reflectionQuestion:
      'Where does honoring public obligations cleanly protect trust—and where might close loved ones need tenderness beyond strict duty?',
    dimensionProfile: {
      self_perception: {
        score: 96,
        weight: 1.0,
        rationale: 'Classic narrative ideal of unity between inner principle and outward vow.',
      },
      emotional_patterns: {
        score: 88,
        weight: 0.9,
        rationale: 'Meets sudden banishment with serene composure while still grieving deeply in solitude.',
      },
      decision_making: {
        score: 90,
        weight: 0.9,
        rationale: 'Consults councils systematically and weighs ethical precedent thoughtfully.',
      },
      interpersonal_tendencies: {
        score: 84,
        weight: 0.85,
        rationale: 'Builds trusting alliances across forest communities cleanly.',
      },
      motivation: {
        score: 86,
        weight: 0.8,
        rationale: 'Endures fourteen arduous years steadily without complaint.',
      },
      adaptability: {
        score: 46,
        weight: 0.6,
        rationale: 'Adapts gracefully to forest hardship while unbending on spoken dharma.',
      },
      cognitive_style: {
        score: 56,
        weight: 0.6,
        rationale: 'Practical ethical clarity grounded in ancestral precedent and dharma.',
      },
      social_orientation: {
        score: 68,
        weight: 0.65,
        rationale: 'Practiced public graciousness (`samadrishti`) balanced by calm restraint.',
      },
    },
    evidenceRules: [
      'High Self-Alignment + Emotional Regulation + Deliberate Duty',
    ],
    sourceNotes:
      'Literary portrait grounded primarily in Valmiki Ramayana and varied Indian ethical commentary (noting classical debates around later Ayodhya chapters; non-devotional comparative framing).',
  },
  {
    id: 'myt_hanuman',
    name: 'Hanuman',
    category: 'mythology',
    universe: 'Valmiki Ramayana (Sundara Kanda Tradition)',
    subRegion: 'Ramayana & Bhakti Traditions',
    ...createCharacterImageMeta(
      'myt_hanuman',
      'Hanuman',
      'mythology',
      'saffron-vermilion sunrise peak, stylized mace crest, and boundless mountain horizon',
    ),
    shortIntro:
      'Fearless resourcefulness, calm adaptive intelligence, and humble service free of ego display.',
    personalityDescription:
      'Celebrated in Sundara Kanda for calmly pausing to reassess when blocked by impossible obstacles across the ocean—pairing creative versatility and scholarly tact with joyful humility.',
    dominantDimensions: ['adaptability', 'motivation'],
    secondaryDimensions: ['interpersonal_tendencies', 'emotional_patterns'],
    behaviouralPatterns: [
      'Pauses thoughtfully when discouraged in Lanka, then systematically tries new vantage points until succeeding',
      'Adapts scale and tone effortlessly—shrinking to observe quietly or speaking diplomatically in court',
      'Remains humble, grounded, and cheerful despite unmatched achievements',
    ],
    coreValues: ['Humble devotion to mission', 'Calm resourcefulness', 'Steady courage'],
    strengths: ['Adaptability past setbacks', 'Zero-ego execution', 'Articulate diplomacy'],
    limitationsOrContradictions: [
      'Briefly doubts his own latent capacity until wise allies remind him (`Kishkindha`)',
      'Acts boldly with fiery intensity when protective limits are crossed',
    ],
    matchingExplanation:
      'Connects powerfully with resilient, adaptable, collaborative achievers who accomplish demanding goals without seeking personal spotlight.',
    interestingConnectionCue:
      'Known equally as mighty warrior and subtle grammarian (`navavyakarana-pandita`), using measured persuasion first whenever possible.',
    reflectionQuestion:
      'What hidden resourcefulness inside you awakens once you shift attention away from self-doubt toward helping someone else?',
    dimensionProfile: {
      adaptability: {
        score: 94,
        weight: 1.0,
        rationale: 'Overcomes Mainaka, Surasa, Simhika, and Lankan labyrinths through agile wit.',
      },
      motivation: {
        score: 96,
        weight: 1.0,
        rationale: 'Refuses despair after fruitless searches in Lanka ("despair ruins effort") and resumes calmly.',
      },
      interpersonal_tendencies: {
        score: 88,
        weight: 0.85,
        rationale: 'Loyal friend to Sugriva, gentle messenger to Sita, calm diplomat.',
      },
      emotional_patterns: {
        score: 80,
        weight: 0.85,
        rationale: 'Checks rising frustration consciously after failing early searches, pivoting back into steadiness.',
      },
      cognitive_style: {
        score: 62,
        weight: 0.65,
        rationale: 'Eloquent grammar scholar grounded swiftly in realistic action.',
      },
      self_perception: {
        score: 82,
        weight: 0.7,
        rationale: 'Ego-free humility—zero vanity even amid triumph.',
      },
      social_orientation: {
        score: 64,
        weight: 0.65,
        rationale: 'Cheerful bridge-builder across vanara cohorts alongside quiet devotion.',
      },
      decision_making: {
        score: 52,
        weight: 0.7,
        rationale: 'Balances careful reconnaissance with bold fearless leaps on mission.',
      },
    },
    evidenceRules: [
      'Peak Adaptability + Sustained Perseverance + Cooperative Humility',
    ],
    sourceNotes:
      'Valmiki Ramayana (Kishkindha & Sundara Kandas) and Indian literary traditions.',
  },
  {
    id: 'myt_bhishma',
    name: 'Bhishma',
    category: 'mythology',
    universe: 'Mahabharata',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_bhishma',
      'Bhishma',
      'mythology',
      'austere silver-ivory stone pillars and sacred river waves echoing unbroken vow',
    ),
    shortIntro:
      'Towering disciplined continuity bound silently by lifelong oath—even when institutional duties grow agonizing.',
    personalityDescription:
      'Demonstrates extraordinary deliberate planning, wisdom, and self-restraint across generations, yet remains rigidly anchored to his ancestral vow long after changing circumstances cry out for flexibility.',
    dominantDimensions: ['motivation', 'decision_making'],
    secondaryDimensions: ['adaptability', 'self_perception'],
    behaviouralPatterns: [
      'Honors severe personal vows unflinchingly across multiple generations of royal turmoil',
      'Counsels kings candidly with vast institutional memory (`Shanti Parva` wisdom)',
      'Refuses to break institutional duty even when agonized by flawed rulers',
    ],
    coreValues: ['Unbroken vow (`pratijna`)', 'Institutional stability', 'Enduring self-discipline'],
    strengths: ['Monumental reliability', 'Deep statecraft counsel', 'Stoic self-control'],
    limitationsOrContradictions: [
      'Near-total unwillingness to pivot away from an outdated pledge enables quiet injustice at court',
      'Separates outward loyalty to the throne from inner moral grief',
    ],
    matchingExplanation:
      'Parallels highly disciplined, high-planning, lower-adaptability profiles who honor commitments reliably yet risk getting boxed in by rigid rules.',
    interestingConnectionCue:
      'Imparts India’s grandest discourse on ethics (`Shanti Parva`) precisely while acknowledging the personal cost of over-rigid duty.',
    reflectionQuestion:
      'Which long-standing rule or commitment in your life still serves truth today—and which now requires courageous updating?',
    dimensionProfile: {
      motivation: {
        score: 92,
        weight: 0.95,
        rationale: 'Sustains solitary ascetic discipline across an entire lifetime.',
      },
      decision_making: {
        score: 90,
        weight: 0.9,
        rationale: 'Deliberative statesman weighing precedent, protocol, and systemic impact.',
      },
      adaptability: {
        score: 14,
        weight: 1.0,
        rationale: 'Extreme rigidity toward altering vows even when unforeseen harm emerges.',
      },
      self_perception: {
        score: 88,
        weight: 0.85,
        rationale: 'Iron adherence to personal promise regardless of shifting politics.',
      },
      emotional_patterns: {
        score: 76,
        weight: 0.7,
        rationale: 'Carries immense sorrow with austere outward steadiness.',
      },
      cognitive_style: {
        score: 72,
        weight: 0.7,
        rationale: 'Deep institutional grasp of polity and duty (`Shanti Parva`).',
      },
      interpersonal_tendencies: {
        score: 54,
        weight: 0.7,
        rationale: 'Austere guardian standing bound to formal protocol above intimate warmth.',
      },
      social_orientation: {
        score: 34,
        weight: 0.65,
        rationale: 'Respected elder standing structurally apart from relaxed camaraderie.',
      },
    },
    evidenceRules: [
      'High Planning & Duty combined with Strong Continuity / Low Adaptability (Adaptability <= 32)',
    ],
    sourceNotes: 'Vyasa Mahabharata (Adi, Udyoga, Bhishma, and Shanti Parvas).',
  },
  {
    id: 'myt_yudhishthira',
    name: 'Yudhishthira',
    category: 'mythology',
    universe: 'Mahabharata',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_yudhishthira',
      'Yudhishthira',
      'mythology',
      'quiet parchment-gold equilibrium scales within a contemplative courtyard arch',
    ),
    shortIntro:
      'A conscientious, ethical deliberator who searches tirelessly for non-violent fairness despite painful trade-offs.',
    personalityDescription:
      'Consistently weighs moral nuance, avoids rash escalation, and shines brightest in calm ethical dialogue (`Yaksha Prashna`), yet struggles deeply whenever deceptive conflict demands rapid amoral realism.',
    dominantDimensions: ['interpersonal_tendencies', 'decision_making'],
    secondaryDimensions: ['emotional_patterns', 'adaptability'],
    behaviouralPatterns: [
      'Pauses before conflict to verify ethical grounds and seek peaceful reconciliation',
      'Responds thoughtfully to philosophical riddles with balanced compassion (`Yaksha Prashna`)',
      'Feels heavy prolonged remorse even after legitimate victory',
    ],
    coreValues: ['Non-cruelty (`anrishamsya`)', 'Fairness', 'Ethical accountability'],
    strengths: ['Thoughtful moral restraint', 'Articulate ethical wisdom', 'Merciful governance'],
    limitationsOrContradictions: [
      'One reckless flaw (`dyuta` dice attachment) collides shockingly with habitual prudence',
      'Slow consensus-seeking and self-reproach create strain during urgent warfare',
    ],
    matchingExplanation:
      'Connects closely with cautious, cooperative, ethically sensitive thinkers who weigh fairness carefully even under tension.',
    interestingConnectionCue:
      'When asked what the highest dharma is in `Yaksha Prashna`, emphasizes compassion and non-cruelty over mere ritual precision.',
    reflectionQuestion:
      'When endless reflection on fairness leaves a hard problem unresolved, what honest threshold tells you it is time to decide?',
    dimensionProfile: {
      decision_making: {
        score: 78,
        weight: 0.85,
        rationale: 'Deliberates consequences exhaustively in peace talks and administration.',
      },
      interpersonal_tendencies: {
        score: 90,
        weight: 0.9,
        rationale: 'Prioritizes harmony, mercy, and honoring shared family bonds.',
      },
      emotional_patterns: {
        score: 62,
        weight: 0.8,
        rationale: 'Deep conscience and prolonged remorse weighing every tragic outcome.',
      },
      cognitive_style: {
        score: 76,
        weight: 0.75,
        rationale: 'Reflective philosophical insight (`Yaksha Prashna` dialogue).',
      },
      adaptability: {
        score: 42,
        weight: 0.7,
        rationale: 'Reluctant to bend familiar ethical protocols in gray emergencies.',
      },
      self_perception: {
        score: 70,
        weight: 0.65,
        rationale: 'Honest self-scrutiny without hiding regrets behind victory.',
      },
      motivation: {
        score: 54,
        weight: 0.75,
        rationale: 'Prefers peaceful sufficiency to aggressive conquest or glory.',
      },
      social_orientation: {
        score: 46,
        weight: 0.6,
        rationale: 'Fair conciliator in assemblies yet drawn toward quiet forest reflection.',
      },
    },
    evidenceRules: [
      'Cooperative Fairness + Reflective Deliberation + Gentle Emotional Restraint',
    ],
    sourceNotes: 'Mahabharata literary tradition (Sabha, Vana, Udyoga, and Shanti Parvas).',
  },
  {
    id: 'myt_draupadi',
    name: 'Draupadi',
    category: 'mythology',
    universe: 'Mahabharata',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_draupadi',
      'Draupadi',
      'mythology',
      'sacred ember-flame lotus crest rising boldly inside classical assembly pillars',
    ),
    shortIntro:
      'An incisive, fiercely candid voice who refuses quiet compromise when dignity and fairness are violated.',
    personalityDescription:
      'Speaks direct unsettling questions in the royal assembly (`Sabha Parva`), refusing silent submissiveness—pairing sharp intellectual questioning with intense, enduring emotional resolve.',
    dominantDimensions: ['self_perception', 'motivation'],
    secondaryDimensions: ['cognitive_style', 'emotional_patterns'],
    behaviouralPatterns: [
      'Challenges flawed legal excuses incisively before powerful silent elders',
      'Maintains visible indignation over years of exile rather than pretending false peace',
      'Manages practical household and alliance affairs efficiently behind the scenes',
    ],
    coreValues: ['Uncompromised dignity', 'Moral candor', 'Sharp justice'],
    strengths: ['Fearless truth-speaking', 'Piercing questioning', 'High organizational competence'],
    limitationsOrContradictions: [
      'Direct blunt intensity leaves little room for diplomatic patience with hesitant allies',
      'Carries betrayal keenly rather than letting grievances fade gently',
    ],
    matchingExplanation:
      'Parallels candid, intense, fiercely self-respecting profiles who question authority directly and feel injustice deeply.',
    interestingConnectionCue:
      'Rather than pleading emotionally in the dice hall, frames a devastating philosophical-legal paradox that silences the court.',
    reflectionQuestion:
      'When speaking plain truth disrupts fragile room harmony, how do you honor courage while staying constructive?',
    dimensionProfile: {
      self_perception: {
        score: 86,
        weight: 0.9,
        rationale: 'Fierce unshakeable sense of self-worth against systemic humiliation.',
      },
      motivation: {
        score: 90,
        weight: 0.9,
        rationale: 'Keeps long-term resolve fiercely alive across thirteen years of exile.',
      },
      cognitive_style: {
        score: 80,
        weight: 0.85,
        rationale: 'Sharp argumentative precision exposing hypocrisy in court.',
      },
      emotional_patterns: {
        score: 30,
        weight: 0.9,
        rationale: 'Visceral, unforgettable fire against betrayal without polite muting.',
      },
      interpersonal_tendencies: {
        score: 46,
        weight: 0.7,
        rationale: 'Generous hostess and fierce partner, yet unforgiving when moral trust breaks.',
      },
      decision_making: {
        score: 70,
        weight: 0.65,
        rationale: 'Pragmatic household stewardship paired with urgent calls for justice.',
      },
      social_orientation: {
        score: 72,
        weight: 0.7,
        rationale: 'Commands public debate articulately inside large assemblies.',
      },
      adaptability: {
        score: 58,
        weight: 0.6,
        rationale: 'Navigates royal courts, forest exile, and palace disguise resourcefully.',
      },
    },
    evidenceRules: [
      'High Self-Conviction + Drive paired with Direct/Visceral Emotional Intensity',
    ],
    sourceNotes: 'Mahabharata literary portrayals (Sabha Parva, Vana Parva, and regional poetic traditions).',
  },
  {
    id: 'myt_vidura',
    name: 'Vidura',
    category: 'mythology',
    universe: 'Mahabharata (Vidura Niti Tradition)',
    subRegion: 'Itihasa & Wisdom Literature',
    ...createCharacterImageMeta(
      'myt_vidura',
      'Vidura',
      'mythology',
      'calm deep-teal oil lamp illumination over palm-leaf wisdom scrolls',
    ),
    shortIntro:
      'A quietly lucid counselor whose calm realism and uncorrupted discernment outlast turbulent courts.',
    personalityDescription:
      'Observes power dynamics soberly from an unpretentious vantage point—offering clear, practical ethical foresight (`Vidura Niti`) even when stubborn rulers repeatedly ignore wise warnings.',
    dominantDimensions: ['cognitive_style', 'emotional_patterns'],
    secondaryDimensions: ['decision_making', 'social_orientation'],
    behaviouralPatterns: [
      'Sees long-range systemic ruin clearly before seductive short-term wins fool the court',
      'Delivers candid counsel respectfully without craving applause or royal favor',
      'Walks away peacefully into calm solitude once conscience can no longer stay complicit',
    ],
    coreValues: ['Clear-eyed wisdom (`prajna`)', 'Humble integrity', 'Detached realism'],
    strengths: ['Unhurried prophetic clarity', 'Emotional detachment from flattery', 'Quiet integrity'],
    limitationsOrContradictions: [
      'Wise counsel often goes unheard in loud partisan rooms',
      'Steps gracefully aside rather than seizing forceful disruptive power',
    ],
    matchingExplanation:
      'Resonates strongly with thoughtful, quiet, analytically observant profiles who see patterns cleanly from the margins.',
    interestingConnectionCue:
      'Commands deep respect not by wealth or sword, but by quiet psychological insight and unbribed clarity.',
    reflectionQuestion:
      'When your quieter insight spots trouble ahead in a noisy group, what gives you confidence to voice it clearly once?',
    dimensionProfile: {
      cognitive_style: {
        score: 88,
        weight: 0.95,
        rationale: 'Author of `Vidura Niti`—lucid, timeless psychological and ethical observation.',
      },
      emotional_patterns: {
        score: 90,
        weight: 0.95,
        rationale: 'Serene equanimity completely unswayed by court status or insults.',
      },
      decision_making: {
        score: 88,
        weight: 0.9,
        rationale: 'Foresees downstream catastrophe logically across political temptations.',
      },
      social_orientation: {
        score: 22,
        weight: 0.9,
        rationale: 'Prefers modest simple living over grand palace spectacle.',
      },
      interpersonal_tendencies: {
        score: 70,
        weight: 0.7,
        rationale: 'Fair, protective counsel toward both Pandavas and blind Dhritarashtra.',
      },
      self_perception: {
        score: 86,
        weight: 0.8,
        rationale: 'Unhumbled by exclusion; grounded firmly in inner character.',
      },
      adaptability: {
        score: 48,
        weight: 0.65,
        rationale: 'Measures changing court intrigues clearly while anchored in timeless counsel.',
      },
      motivation: {
        score: 62,
        weight: 0.7,
        rationale: 'Content in modest truth—zero craving for rank, wealth, or personal glory.',
      },
    },
    evidenceRules: [
      'Analytical Synthesis + Calm Emotional Detachment + Selective Solitary Reserve',
    ],
    sourceNotes: 'Mahabharata Udyoga Parva (Vidura Niti) literary and philosophical tradition.',
  },
  {
    id: 'myt_kunti',
    name: 'Kunti',
    category: 'mythology',
    universe: 'Mahabharata',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_kunti',
      'Kunti',
      'mythology',
      'soft dusk indigo forest archway, steady earthen diya flame, and dignified shawl silhouette',
    ),
    shortIntro:
      'An enduring, silently strategic matriarch who absorbs hardship steadily to hold a fractured family together.',
    personalityDescription:
      'Balances quiet diplomatic foresight, sustained resilience through forest survival, and protective restraint—choosing hard privacy when survival demands keeping vulnerable secrets hidden.',
    dominantDimensions: ['emotional_patterns', 'adaptability'],
    secondaryDimensions: ['decision_making', 'self_perception'],
    behaviouralPatterns: [
      'Steers vulnerable sons steadily through sudden political traps (`Varanavata` escape)',
      'Endures poverty and exile quietly alongside her children while holding morale firm',
      'Keeps agonizing personal history hidden out of pragmatic protective caution',
    ],
    coreValues: ['Protective endurance', 'Quiet fortitude', 'Family continuity'],
    strengths: ['Graceful adaptability under adversity', 'Steady strategic counsel', 'Deep endurance'],
    limitationsOrContradictions: [
      'Long-held silence around painful early choices creates tragic distance with Karna until too late',
    ],
    matchingExplanation:
      'Matches steady, adaptable, quietly resilient profiles who hold things together unobtrusively when circumstances fray.',
    interestingConnectionCue:
      'Chooses to stay alongside her family in perilous exile rather than accepting comfortable safety away from them.',
    reflectionQuestion:
      'Where does quiet endurance serve the people you love—and where might sharing an unspoken truth bring healing sooner?',
    dimensionProfile: {
      emotional_patterns: {
        score: 78,
        weight: 0.85,
        rationale: 'Bears lifelong vulnerability and bereavement with rare dignity.',
      },
      adaptability: {
        score: 76,
        weight: 0.85,
        rationale: 'Adjusts swiftly from royal chambers to disguised forest survival.',
      },
      decision_making: {
        score: 74,
        weight: 0.75,
        rationale: 'Reads subtle danger signs early and rallies cautious vigilance.',
      },
      motivation: {
        score: 80,
        weight: 0.8,
        rationale: 'Steadfast maternal resilience across decades of uncertainty.',
      },
      social_orientation: {
        score: 32,
        weight: 0.7,
        rationale: 'Operates quietly behind visible court clamor.',
      },
      self_perception: {
        score: 68,
        weight: 0.65,
        rationale: 'Clear quiet agency even inside constraining patriarchal structures.',
      },
      cognitive_style: {
        score: 52,
        weight: 0.6,
        rationale: 'Grounded real-world foresight over theoretical abstraction.',
      },
      interpersonal_tendencies: {
        score: 64,
        weight: 0.65,
        rationale: 'Fierce family solidarity balanced by selective strategic secrecy.',
      },
    },
    evidenceRules: [
      'Balanced Resilience + Pragmatic Vigilance + Quiet Protective Care',
    ],
    sourceNotes: 'Vyasa Mahabharata (Adi, Vana, Udyoga, and Ashramavasika Parvas).',
  },
  {
    id: 'myt_lakshmana',
    name: 'Lakshmana',
    category: 'mythology',
    universe: 'Valmiki Ramayana',
    subRegion: 'Ramayana Literary Tradition',
    ...createCharacterImageMeta(
      'myt_lakshmana',
      'Lakshmana',
      'mythology',
      'starlit forest perimeter watchtower, twin protective arrows, and firm sentinel silhouette',
    ),
    shortIntro:
      'Immediate practical loyalty, fierce protective alertness, and unfiltered directness over cautious delay.',
    personalityDescription:
      'Chooses tangible day-to-day vigil and immediate action over prolonged deliberation—speaking bluntly when he senses unfairness and guarding loved ones tirelessly across sleepless nights.',
    dominantDimensions: ['motivation', 'cognitive_style'],
    secondaryDimensions: ['decision_making', 'emotional_patterns'],
    behaviouralPatterns: [
      'Acts cleanly on concrete practical needs (building shelters, keeping tireless night watch)',
      'Voices immediate indignation plainly without sugarcoating diplomacy',
      'Relies on loyal partnership with an older compass when personal patience flares hot',
    ],
    coreValues: ['Devoted brotherhood', 'Concrete vigil', 'Unflinching defense'],
    strengths: ['Practical tireless care', 'Direct unmistakable candor', 'Instant defensive action'],
    limitationsOrContradictions: [
      'Hot immediate temper leaps fast whenever elders suffer insult',
      'Needs Rama’s calming deliberate balance to avoid impulsive escalation',
    ],
    matchingExplanation:
      'Aligns well with concrete, direct, action-oriented, deeply loyal profiles who show love by tangible protection rather than abstract words.',
    interestingConnectionCue:
      'Leaves royal comfort instantly in silence, turning devotion into fourteen years of practical shelter-building and night watch.',
    reflectionQuestion:
      'When protective urgency makes your reaction sharp, what helps you pause long enough to check whether firmness needs softness?',
    dimensionProfile: {
      motivation: {
        score: 90,
        weight: 0.9,
        rationale: 'Keeps untiring fourteen-year vigil and service without seeking credit.',
      },
      cognitive_style: {
        score: 26,
        weight: 0.9,
        rationale: 'Concrete, action-first focus on tangible protection rather than abstract debate.',
      },
      decision_making: {
        score: 36,
        weight: 0.8,
        rationale: 'Favors rapid protective execution over slow courtly hesitation.',
      },
      emotional_patterns: {
        score: 38,
        weight: 0.85,
        rationale: 'Experiences quick, authentic indignation at betrayal or injustice.',
      },
      interpersonal_tendencies: {
        score: 74,
        weight: 0.7,
        rationale: 'Fiercely faithful companion and defender, though brisk with strangers.',
      },
      adaptability: {
        score: 52,
        weight: 0.55,
        rationale: 'Adapts swiftly to wilderness toil while staying doggedly single-minded.',
      },
      social_orientation: {
        score: 30,
        weight: 0.75,
        rationale: 'Prefers quiet vigil beside trusted kin over royal court crowds.',
      },
      self_perception: {
        score: 84,
        weight: 0.75,
        rationale: 'Complete clarity on loyalty and identity without internal torment.',
      },
    },
    evidenceRules: [
      'High Practical Devotion + Concrete Directness + Fast Emotional/Action Tempo',
    ],
    sourceNotes: 'Valmiki Ramayana literary characterization (Ayodhya to Yuddha Kandas).',
  },
  {
    id: 'myt_ravana',
    name: 'Ravana (Epic Scholar-King Archetype)',
    category: 'mythology',
    universe: 'Valmiki & Classical Ramayana Literature',
    subRegion: 'Ramayana Literary Tradition',
    ...createCharacterImageMeta(
      'myt_ravana',
      'Ravana (Epic Scholar-King Archetype)',
      'mythology',
      'gilded citadel silhouette, classical rudra-veena strings, and tenfold symmetry geometry',
    ),
    shortIntro:
      'In epic literature, towering intellectual ambition and artistic mastery shadowed by rigid unchecked pride.',
    personalityDescription:
      'Represented across Indian literature as an accomplished scholar, musician, and builder whose vast intellect and relentless ambition unravel precisely through solitary arrogance (`ahamkara`) and refusal of dissenting wise counsel.',
    dominantDimensions: ['cognitive_style', 'motivation'],
    secondaryDimensions: ['interpersonal_tendencies', 'adaptability'],
    behaviouralPatterns: [
      'Achieves towering mastery across arts, statecraft, and austere discipline',
      'Dismisses honest warnings from allies (`Vibhishana`, `Kumbhakarna`, `Mandodari`) when ego feels challenged',
      'Doubles down aggressively even as repeated signs reveal mounting ruin',
    ],
    coreValues: ['Unrivaled brilliance', 'Sovereign pride', 'Grand achievement'],
    strengths: ['Immense scholarship & mastery', 'Bold architectural vision', 'Unrelenting will'],
    limitationsOrContradictions: [
      'Brilliance untempered by humility or empathy turns stubbornly self-destructive',
      'Rejects sound course-correction purely to avoid admitting error',
    ],
    matchingExplanation:
      'Used strictly as a classical literary mirror highlighting what happens when high drive and intellect pair with extreme autonomy and low flexibility.',
    interestingConnectionCue:
      'Classical poets repeatedly pause in awe of Lanka’s splendor and his scholarship—making his tragic refusal to listen all the sharper.',
    reflectionQuestion:
      'Where could inviting one candid dissenting voice before locking a bold plan protect brilliance from blind pride?',
    dimensionProfile: {
      cognitive_style: {
        score: 88,
        weight: 0.9,
        rationale: 'Encyclopedic erudition across arts, scriptures, and governance in epic lore.',
      },
      motivation: {
        score: 94,
        weight: 0.9,
        rationale: 'Unmatched willpower and grand creative ambition.',
      },
      interpersonal_tendencies: {
        score: 14,
        weight: 1.0,
        rationale: 'Silences dissenting counsel (`Vibhishana`) and violates others’ autonomy willfully.',
      },
      adaptability: {
        score: 18,
        weight: 0.95,
        rationale: 'Refuses compromise or course-reversal even amid unmistakable defeat.',
      },
      emotional_patterns: {
        score: 28,
        weight: 0.85,
        rationale: 'Volatile ego-pride overriding sober composure when challenged.',
      },
      social_orientation: {
        score: 66,
        weight: 0.55,
        rationale: 'Commands grand public court spectacle while standing solitary in hubris.',
      },
      decision_making: {
        score: 52,
        weight: 0.6,
        rationale: 'Calculated statecraft overpowered repeatedly by obsessive pride.',
      },
      self_perception: {
        score: 38,
        weight: 0.75,
        rationale: 'Brittle grandiosity unable to separate personal worth from conquest.',
      },
    },
    evidenceRules: [
      'Literary contrast profile: Peak Intellectual Ambition + Extremely Low Consensus & Flexibility',
    ],
    sourceNotes:
      'Classical literary study from Valmiki Ramayana and Indian dramatic traditions (tragic hubris study, never demeaning regional cultural readings).',
  },
]

export const HINDU_MYTHOLOGY_CHARACTERS: CharacterProfile[] = [
  ...BASE_HINDU_MYTHOLOGY_CHARACTERS,
  ...HINDU_MYTHOLOGY_EXPANDED,
]
