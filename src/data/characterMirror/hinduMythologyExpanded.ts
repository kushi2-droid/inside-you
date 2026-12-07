import { createCharacterImageMeta, type CharacterProfile } from './characterTypes.ts'

export const HINDU_MYTHOLOGY_EXPANDED: CharacterProfile[] = [
  {
    id: 'myt_abhimanyu',
    name: 'Abhimanyu',
    category: 'mythology',
    universe: 'Mahabharata (Drona Parva)',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_abhimanyu',
      'Abhimanyu',
      'mythology',
      'concentrated spiral labyrinth rings pierced cleanly by a blazing golden arrow',
    ),
    shortIntro:
      'Fearless youthful daring stepping boldly into complex danger with incomplete answers yet unwavering nerve.',
    personalityDescription:
      'Known in epic tradition for rushing cheerfully into the intricate seven-ring Chakravyuha knowing only entry without escape—pairing immense spirited courage and rapid reflexes with youthful over-boldness.',
    dominantDimensions: ['adaptability', 'decision_making'],
    secondaryDimensions: ['motivation', 'emotional_patterns'],
    behaviouralPatterns: [
      'Commits decisively to daunting breakthroughs even when exit routes remain unmapped',
      'Improvises relentlessly surrounded by veteran adversaries without yielding ground',
      'Carries buoyant competitive pride mixed with genuine eagerness to earn honor',
    ],
    coreValues: ['Fearless initiative', 'Stepping forward when elders stall', 'Spirited courage'],
    strengths: ['Instant courage past intimidation', 'High-velocity improvisation', 'Undimmed nerve'],
    limitationsOrContradictions: [
      'Enters complex traps before securing full exit foresight or backup alliance',
      'Youthful pride rushes solo ahead of coordination',
    ],
    matchingExplanation:
      'Resonates as a literary parallel for fast, brave, high-drive, spontaneous profiles who leap boldly where cautious planners freeze.',
    interestingConnectionCue:
      'Turns partial preparation into unforgettable heroic breakthroughs purely through refused hesitation.',
    reflectionQuestion:
      'When courageous speed breaks a deadlock cleanly, what single exit-check ensures brave action doesn’t leave you stranded inside?',
    dimensionProfile: {
      decision_making: {
        score: 20,
        weight: 0.95,
        rationale: 'Enters the Chakravyuha cleanly without knowing the return path.',
      },
      motivation: {
        score: 90,
        weight: 0.9,
        rationale: 'Fights past sheer exhaustion surrounded by senior warriors.',
      },
      adaptability: {
        score: 80,
        weight: 0.85,
        rationale: 'Turns even shattered chariot wheels into improvised shields calmly.',
      },
      social_orientation: {
        score: 74,
        weight: 0.75,
        rationale: 'Spirited lively presence rallying reluctant comrades forward.',
      },
      emotional_patterns: {
        score: 48,
        weight: 0.75,
        rationale: 'Fierce eager excitement and righteous defiance in thick chaos.',
      },
      cognitive_style: {
        score: 54,
        weight: 0.65,
        rationale: 'Nimble combat intuition over exhaustive analytical verification.',
      },
      interpersonal_tendencies: {
        score: 64,
        weight: 0.65,
        rationale: 'Deep devotion to family honor mixed with fiery competitive rivalry.',
      },
      self_perception: {
        score: 76,
        weight: 0.7,
        rationale: 'Clear spirited conviction of youthful duty.',
      },
    },
    evidenceRules: [
      'Bold Rapid Initiative (Decision <= 30) + High Courageous Drive + Kinetic Agility',
    ],
    sourceNotes: 'Vyasa Mahabharata (Drona Parva) literary tradition.',
  },
  {
    id: 'myt_ghatotkacha',
    name: 'Ghatotkacha',
    category: 'mythology',
    universe: 'Mahabharata',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_ghatotkacha',
      'Ghatotkacha',
      'mythology',
      'moonlit midnight forest peaks framed by joyful soaring cloud arcs',
    ),
    shortIntro:
      'Exuberant outsider generosity offering fearless loyalty cleanly at the decisive midnight hour.',
    personalityDescription:
      'Celebrated in Mahabharata narrative for arriving joyfully the instant allies call (`Smarana-matra`), sacrificing comfort and even survival cleanly to shield others without demanding royal rank or grudges.',
    dominantDimensions: ['interpersonal_tendencies', 'social_orientation'],
    secondaryDimensions: ['adaptability', 'emotional_patterns'],
    behaviouralPatterns: [
      'Answers distress calls immediately with joyful readiness and zero bureaucratic conditions',
      'Carries unconventional strength lightly through humor and unpretentious presence',
      'Absorbs lethal decisive risk calmly so vulnerable comrades live onward',
    ],
    coreValues: ['Joyful service', 'Unconditional loyalty', 'Generosity without resentment'],
    strengths: ['Zero-hesitation support', 'Exuberant fearless morale', 'Freedom from courtly ego'],
    limitationsOrContradictions: [
      'Unconventional forceful methods startle polished royal etiquette',
      'Commits everything generously into decisive crises before pausing for self-preservation',
    ],
    matchingExplanation:
      'Mirrors lively, warmhearted, adaptive profiles who show up cheerfully for friends at crucial moments without status pretension.',
    interestingConnectionCue:
      'Lives happily away from palace politics, yet sacrifices everything cleanly in one night to protect relatives who overlooked him.',
    reflectionQuestion:
      'When stepping in generously comes naturally, how do you honor your own joy and steadiness long-term too?',
    dimensionProfile: {
      interpersonal_tendencies: {
        score: 88,
        weight: 0.9,
        rationale: 'Arrives joyfully on bare thought ("call me anytime") with unstinting generosity.',
      },
      social_orientation: {
        score: 82,
        weight: 0.85,
        rationale: 'Lively booming presence uniting forest tribes and Pandava camps cheerfully.',
      },
      adaptability: {
        score: 86,
        weight: 0.85,
        rationale: 'Dynamic shapeshifting adaptability suited to chaotic night battles.',
      },
      emotional_patterns: {
        score: 64,
        weight: 0.7,
        rationale: 'Fearless cheerful humor turning fierce solely against enemy cruelty.',
      },
      decision_making: {
        score: 36,
        weight: 0.7,
        rationale: 'Rushes immediately upon loyalty without cautious hesitation.',
      },
      cognitive_style: {
        score: 40,
        weight: 0.65,
        rationale: 'Concrete energetic force and natural forest wit over dry polity.',
      },
      motivation: {
        score: 76,
        weight: 0.7,
        rationale: 'Spirited devotion in decisive crises rather than palace ambition.',
      },
      self_perception: {
        score: 80,
        weight: 0.75,
        rationale: 'Unbothered by outsider origin—secure completely in joy and service.',
      },
    },
    evidenceRules: [
      'Unconditional Friendship Warmth + Exuberant Agility + Zero Status Ego',
    ],
    sourceNotes: 'Vyasa Mahabharata (Adi, Vana, and Drona Parvas) literary tradition.',
  },
  {
    id: 'myt_nakula',
    name: 'Nakula',
    category: 'mythology',
    universe: 'Mahabharata',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_nakula',
      'Nakula',
      'mythology',
      'poised sunlit courtyard columns, graceful steed silhouette, and balanced medallion',
    ),
    shortIntro:
      'Graceful outward composure blending attentive practical craft, gentle diplomacy, and steady balance.',
    personalityDescription:
      'Portrayed across Vana and Virata Parvas as harmonizing refined courtesy and skilled everyday stewardship (caring cleanly for royal stables under disguise) while quietly valuing shared family steadiness.',
    dominantDimensions: ['adaptability', 'emotional_patterns'],
    secondaryDimensions: ['interpersonal_tendencies', 'social_orientation'],
    behaviouralPatterns: [
      'Maintains calm courtesy and dignified grooming even inside harsh disguised exile',
      'Notices concrete physical vitality and small practical details others rush past',
      'Prioritizes sibling harmony and gracious balance over aggressive domination',
    ],
    coreValues: ['Graceful stewardship', 'Balanced harmony', 'Diligent care'],
    strengths: ['Adaptable composure', 'Gracious diplomacy', 'Consistent practical attentiveness'],
    limitationsOrContradictions: [
      'Graceful outward polish occasionally masks lingering restlessness around rank comparisons',
      'Prefers harmony and concrete craft over initiating sharp political confrontations',
    ],
    matchingExplanation:
      'Fits balanced, courteous, adaptable, steady realists who bring grace, attentiveness, and understated reliability across changing roles.',
    interestingConnectionCue:
      'Accepts humble stable-tending in Virata gracefully without complaint—preserving royal poise strictly inside quiet daily craft.',
    reflectionQuestion:
      'What quiet everyday skill allows you to stay balanced and self-respecting even inside awkward temporary roles?',
    dimensionProfile: {
      emotional_patterns: {
        score: 72,
        weight: 0.8,
        rationale: 'Gracious even-keel poise carrying acute youthful sensitivity over lost honor.',
      },
      adaptability: {
        score: 68,
        weight: 0.75,
        rationale: 'Shifts dutifully from court roles into patient horse-keeping service.',
      },
      interpersonal_tendencies: {
        score: 60,
        weight: 0.75,
        rationale: 'Courteous cooperative mediator yet guardedly proud over noble bearing.',
      },
      social_orientation: {
        score: 86,
        weight: 0.9,
        rationale: 'Socially charming, fluent diplomat at ease winning courtroom rapport.',
      },
      cognitive_style: {
        score: 38,
        weight: 0.8,
        rationale: 'Hands-on mastery of horses, blade-craft, healing remedies, and orderly aesthetics.',
      },
      decision_making: {
        score: 64,
        weight: 0.75,
        rationale: 'Measured composed protocol over impulsive reckless leaps.',
      },
      motivation: {
        score: 62,
        weight: 0.7,
        rationale: 'Consistent dutiful diligence without restless conquest zeal.',
      },
      self_perception: {
        score: 58,
        weight: 0.75,
        rationale: 'Conscious of appearance and royal prestige before humility deepens through exile.',
      },
    },
    evidenceRules: [
      'Graceful Adaptability + Balanced Courteous Temperament + Practical Stewardship',
    ],
    sourceNotes: 'Vyasa Mahabharata (Vana and Virata Parvas) literary tradition.',
  },
  {
    id: 'myt_sahadeva',
    name: 'Sahadeva',
    category: 'mythology',
    universe: 'Mahabharata',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_sahadeva',
      'Sahadeva',
      'mythology',
      'deep starlit constellation dial, quiet observatory arch, and thoughtful shadow',
    ),
    shortIntro:
      'A deeply reserved, incisive thinker carrying quiet foresight silently until directly asked.',
    personalityDescription:
      'Remembered across epic lore as possessing piercing astronomical and causal insight yet speaking very rarely—navigating the quiet tension between seeing outcomes clearly and honoring restraint until counsel is sought.',
    dominantDimensions: ['cognitive_style', 'social_orientation'],
    secondaryDimensions: ['decision_making', 'emotional_patterns'],
    behaviouralPatterns: [
      'Observes room trajectories silently while loud voices argue surface politics',
      'Answers thoughtfully only when consulted earnestly, holding vast foresight quietly',
      'Bears tragic premonitions with patient stillness and humble everyday service',
    ],
    coreValues: ['Discerning silence', 'Truthful foresight', 'Humble precision'],
    strengths: ['Deep pattern foresight', 'Ego-free quiet counsel', 'Mental steadiness'],
    limitationsOrContradictions: [
      'Extreme reticence allows avoidable crises to unfold when unasked truth stays locked inside',
      'Quiet fatalism tests urgency during messy negotiations',
    ],
    matchingExplanation:
      'Matches quiet, introverted, deeply analytical profiles who perceive patterns early silently and wait calmly before speaking.',
    interestingConnectionCue:
      'Accepts caring quietly for cattle in Virata without needing anyone around him to recognize deep philosophical breadth.',
    reflectionQuestion:
      'When careful quietness feels safest, how do you decide which rare insight genuinely deserves speaking aloud early?',
    dimensionProfile: {
      cognitive_style: {
        score: 94,
        weight: 1.0,
        rationale: 'Incisive astronomy, causal forecasting, and silent pattern discernment.',
      },
      social_orientation: {
        score: 14,
        weight: 0.95,
        rationale: 'Archetype of quiet reserve—keeps profound insight silent unless asked.',
      },
      emotional_patterns: {
        score: 58,
        weight: 0.8,
        rationale: 'Carries heavy foreknowledge of impending fraternal war quietly beneath gentle service.',
      },
      decision_making: {
        score: 64,
        weight: 0.75,
        rationale: 'Deliberate forethought tempered by silent reluctance to force outcomes.',
      },
      interpersonal_tendencies: {
        score: 50,
        weight: 0.75,
        rationale: 'Tender quiet devotion held behind philosophical reserve even toward close kin.',
      },
      self_perception: {
        score: 72,
        weight: 0.75,
        rationale: 'Zero vanity about rare intellect—humble acceptance of hidden limits.',
      },
      motivation: {
        score: 34,
        weight: 0.85,
        rationale: 'Serves peacefully without any political ambition or appetite for status.',
      },
      adaptability: {
        score: 82,
        weight: 0.85,
        rationale: 'Adapts seamlessly from royal seer into contented anonymous Virata cowherd.',
      },
    },
    evidenceRules: [
      'Peak Analytical Insight (Cognitive >= 85) + Deep Reticence (Social <= 25) + Calm Stillness',
    ],
    sourceNotes: 'Vyasa Mahabharata (Sabha, Vana, and Virata Parvas) literary tradition.',
  },
  {
    id: 'myt_sita',
    name: 'Sita (Classical Literary Tradition)',
    category: 'mythology',
    universe: 'Valmiki & Regional Ramayana Traditions',
    subRegion: 'Ramayana Literary Tradition',
    ...createCharacterImageMeta(
      'myt_sita',
      'Sita (Classical Literary Tradition)',
      'mythology',
      'serene silver-gold ashoka grove leaves over a quiet radiant lotus-earth crest',
    ),
    shortIntro:
      'Luminous moral sovereignty combining compassionate empathy with unshakeable quiet dignity.',
    personalityDescription:
      'Portrayed across Valmiki and diverse Indian poetic tellings as fiercely grounded in self-respect and empathy—persuading Rama forthrightly in Ayodhya, speaking clear fearless truth under captivity in Ashoka Vatika, and asserting quiet autonomy in her final stance.',
    dominantDimensions: ['self_perception', 'interpersonal_tendencies'],
    secondaryDimensions: ['emotional_patterns', 'decision_making'],
    behaviouralPatterns: [
      'Speaks clear ethical objections honestly when loyalty, compassion, or dignity are questioned',
      'Extends surprising compassion toward flawed attendants in Lanka (even hostile guards after victory)',
      'Refuses hollow validation cleanly when inner truth speaks for itself',
    ],
    coreValues: ['Inner sovereignty', 'Compassionate grace', 'Dignified truth'],
    strengths: ['Fearless clarity under pressure', 'Merciful empathy', 'Unhaken inner anchor'],
    limitationsOrContradictions: [
      'Earnest compassionate impulse (as around the golden deer) briefly overrides skeptical caution',
      'Accepts painful silence over years rather than compromising serene self-worth',
    ],
    matchingExplanation:
      'Offered as a respectful literary parallel for deeply principled, self-respecting, compassionate profiles anchored in quiet moral clarity.',
    interestingConnectionCue:
      'Stops Hanuman cleanly from punishing former Ashoka Vatika guards ("who has never made an error?"), revealing immense quiet mercy.',
    reflectionQuestion:
      'What quiet personal boundary ensures gentleness toward others never demands surrendering dignity toward yourself?',
    dimensionProfile: {
      self_perception: {
        score: 96,
        weight: 1.0,
        rationale: 'Emblem of luminous inner sovereignty untouched by royal luxury or unfair trials.',
      },
      interpersonal_tendencies: {
        score: 84,
        weight: 0.85,
        rationale: 'Protects even former guards from retaliation once victory turns.',
      },
      emotional_patterns: {
        score: 54,
        weight: 0.85,
        rationale: 'Expresses intense sorrow, fearless fiery rebuke, and passionate love with complete candor.',
      },
      cognitive_style: {
        score: 82,
        weight: 0.85,
        rationale: 'Clear philosophical debate skill questioning even Rama’s forest vows cleanly.',
      },
      decision_making: {
        score: 56,
        weight: 0.8,
        rationale: 'Principled moral firmness balanced by trusting charitable impulse.',
      },
      adaptability: {
        score: 76,
        weight: 0.75,
        rationale: 'Steps cheerfully from Mithila scholar-palace into forest wilderness without complaint.',
      },
      social_orientation: {
        score: 42,
        weight: 0.7,
        rationale: 'Warmly gracious with hermitage guests yet fiercely self-contained under coercion.',
      },
      motivation: {
        score: 76,
        weight: 0.7,
        rationale: 'Endures prolonged trials strictly through steady moral resolve.',
      },
    },
    evidenceRules: [
      'Inner Moral Sovereignty + Compassionate Mercy + Fearless Candid Poise',
    ],
    sourceNotes:
      'Literary portrait across Valmiki Ramayana (Sundara & Yuddha Kandas) and Indian regional tellings (comparative literary view).',
  },
  {
    id: 'myt_bharata',
    name: 'Bharata',
    category: 'mythology',
    universe: 'Valmiki Ramayana (Ayodhya Kanda)',
    subRegion: 'Ramayana Literary Tradition',
    ...createCharacterImageMeta(
      'myt_bharata',
      'Bharata',
      'mythology',
      'empty golden throne courtyard anchored by sacred wooden padukas and forest twilight',
    ),
    shortIntro:
      'Conscientious stewardship refusing unearned privilege to uphold fairness and shared accountability.',
    personalityDescription:
      'Returns to discover a throne secured unfairly on his behalf and reacts immediately by rejecting it outright—grieving deeply over broken fairness and governing austerely purely as a humble trustee.',
    dominantDimensions: ['self_perception', 'interpersonal_tendencies'],
    secondaryDimensions: ['emotional_patterns', 'decision_making'],
    behaviouralPatterns: [
      'Walks away cleanly from tempting status when obtained through unfair harm to others',
      'Confronts close family bluntly over unjust manipulation despite genuine love',
      'Administers public duty tirelessly while living simply outside royal luxury (`Nandigrama`)',
    ],
    coreValues: ['Trusteeship over power', 'Conscientious fairness', 'Humility'],
    strengths: ['Immunity to tempting privilege', 'Accountable stewardship', 'Earnest loyalty'],
    limitationsOrContradictions: [
      'Acute moral indignation erupts harshly against Kaikeyi before gradual grace matures',
      'Carries unnecessary guilt silently over outcomes engineered completely without his consent',
    ],
    matchingExplanation:
      'Parallels conscientious, humble, fiercely fair profiles who reject unfair advantages even when nobody else would criticize them.',
    interestingConnectionCue:
      'Treats highest royal authority strictly as temporary trusteeship held only for someone wronged—down to wearing ascetic bark in solidarity.',
    reflectionQuestion:
      'Where in everyday life does quiet integrity ask you to decline comfortable credit that wasn’t fairly earned?',
    dimensionProfile: {
      self_perception: {
        score: 76,
        weight: 0.85,
        rationale: 'Rejects unearned crown cleanly while wrestling painfully with unwanted guilt over family intrigue.',
      },
      interpersonal_tendencies: {
        score: 84,
        weight: 0.9,
        rationale: 'Devoted care for brothers and citizens above personal inheritance.',
      },
      decision_making: {
        score: 84,
        weight: 0.85,
        rationale: 'Governs entire kingdom meticulously for fourteen years in disciplined trust.',
      },
      emotional_patterns: {
        score: 34,
        weight: 0.85,
        rationale: 'Acute anguished tears and fierce righteous shock over unearned exile injustice.',
      },
      motivation: {
        score: 90,
        weight: 0.85,
        rationale: 'Sustains austere conscientious duty for fourteen unbroken years.',
      },
      adaptability: {
        score: 24,
        weight: 0.85,
        rationale: 'Unbending austere fidelity living outside luxury in strict solidarity.',
      },
      social_orientation: {
        score: 24,
        weight: 0.8,
        rationale: 'Retreats away from glittering court festivity into ascetic Nandigrama duty.',
      },
      cognitive_style: {
        score: 46,
        weight: 0.7,
        rationale: 'Direct ethical stewardship rather than abstract sophistry.',
      },
    },
    evidenceRules: [
      'Principled Refusal of Unfair Privilege + Conscientious Stewardship',
    ],
    sourceNotes: 'Valmiki Ramayana (Ayodhya Kanda) literary characterization.',
  },
  {
    id: 'myt_vibhishana',
    name: 'Vibhishana',
    category: 'mythology',
    universe: 'Valmiki Ramayana',
    subRegion: 'Ramayana Literary Tradition',
    ...createCharacterImageMeta(
      'myt_vibhishana',
      'Vibhishana',
      'mythology',
      'ocean shoreline breaking between golden citadel silhouettes and calm guiding starlight',
    ),
    shortIntro:
      'A principled dissenter choosing uncomfortable ethical clarity over blind family solidarity.',
    personalityDescription:
      'Repeatedly pleads inside Lanka’s council for restitution and peace while elders dismiss him—ultimately making the agonizing decision to leave his homeland and join the opposing camp out of conscience, a choice debated vividly across Indian traditions.',
    dominantDimensions: ['decision_making', 'cognitive_style'],
    secondaryDimensions: ['self_perception', 'emotional_patterns'],
    behaviouralPatterns: [
      'Speaks sober unpopular warnings inside hostile family councils repeatedly first',
      'Weighs painful conflict systematically between personal conscience and inherited loyalty',
      'Accepts lasting stigma cleanly from critics rather than remaining complicit in harm',
    ],
    coreValues: ['Ethical conscience over kinship bias', 'Diplomatic truth-telling', 'Principled courage'],
    strengths: ['Clarity past groupthink', 'Steady reasoned counsel', 'Courageous boundary'],
    limitationsOrContradictions: [
      'Crossing sides leaves lingering grief and fierce debate across cultural interpretations',
      'Methodical ethical clarity isolates him emotionally from lifelong family bonds',
    ],
    matchingExplanation:
      'Resonates thoughtfully as a literary study for analytical, principled profiles facing real tension between group loyalty and personal ethics.',
    interestingConnectionCue:
      'Illustrates timeless ethical debate in classical literature: when loyalty turns complicit, does dissent mean betrayal or conscience?',
    reflectionQuestion:
      'When your close circle backs a course you know is unjust, how far do you challenge gently inside before stepping away cleanly?',
    dimensionProfile: {
      decision_making: {
        score: 88,
        weight: 0.9,
        rationale: 'Assesses ethical and strategic ruin realistically before crossing the sea.',
      },
      cognitive_style: {
        score: 74,
        weight: 0.8,
        rationale: 'Separates lawful truth cleanly from seductive family rationalization.',
      },
      self_perception: {
        score: 80,
        weight: 0.85,
        rationale: 'Prioritizes inner conscience even while branded traitor by peers.',
      },
      emotional_patterns: {
        score: 60,
        weight: 0.8,
        rationale: 'Endures urgent dread over Lanka’s ruin and painful conflict between blood and duty.',
      },
      interpersonal_tendencies: {
        score: 38,
        weight: 0.85,
        rationale: 'Breaks unsentimentally with family consensus—sharing critical tactical weaknesses to halt ruin.',
      },
      adaptability: {
        score: 84,
        weight: 0.85,
        rationale: 'Crosses open lines swiftly and adapts cleanly inside an unfamiliar wartime coalition.',
      },
      social_orientation: {
        score: 46,
        weight: 0.7,
        rationale: 'Conscientious diplomatic negotiator standing deliberately apart from court revelry.',
      },
      motivation: {
        score: 86,
        weight: 0.8,
        rationale: 'Sustains bold high-risk moral intervention until post-war civic order stabilizes.',
      },
    },
    evidenceRules: [
      'Ethical Independence Against Groupthink + Analytical Courage',
    ],
    sourceNotes:
      'Valmiki Ramayana (Sundara & Yuddha Kandas) noting classical literary debates around loyalty vs dharma.',
  },
  {
    id: 'myt_shakuni',
    name: 'Shakuni',
    category: 'mythology',
    universe: 'Mahabharata',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_shakuni',
      'Shakuni',
      'mythology',
      'carved ivory dice shadows cast across dark palace marble geometry',
    ),
    shortIntro:
      'A coldly patient long-horizon strategist using psychological reading and bitter memory cleanly from the sidelines.',
    personalityDescription:
      'Framed in Mahabharata literature as an extreme study in patient grievance-driven calculation—exploiting rivals’ blind spots through indirect manipulation rather than open battle, offering a stark literary mirror on how unchecked resentment narrows brilliance into ruin.',
    dominantDimensions: ['decision_making', 'cognitive_style'],
    secondaryDimensions: ['interpersonal_tendencies', 'emotional_patterns'],
    behaviouralPatterns: [
      'Studies hidden psychological weaknesses calmly to tilt contests before open clash begins',
      'Maintains masked cordiality cleanly across decades while engineering long-term upheaval',
      'Avoids direct open risk when indirect leverage proves subtler',
    ],
    coreValues: ['Patient tactical leverage', 'Concealed intent', 'Strategic memory'],
    strengths: ['Long-horizon causal tracking', 'Psychological acuity', 'Patience'],
    limitationsOrContradictions: [
      'Unresolved bitterness consumes constructive empathy completely into mutual destruction',
      'Mistakes clever psychological traps for genuine victory or peace',
    ],
    matchingExplanation:
      'Included strictly as a classical literary mirror highlighting extreme strategic calculation and low interpersonal trust (most frequently surfacing as a Contrasting foil).',
    interestingConnectionCue:
      'Regional folklore traces his ruthless obsession back to profound trauma in Gandhara—showing tragedy behind calculated bitterness.',
    reflectionQuestion:
      'Where could holding onto silent score-keeping trap sharp strategic insight inside unproductive resentment?',
    dimensionProfile: {
      decision_making: {
        score: 94,
        weight: 0.95,
        rationale: 'Multi-decade indirect plotting anticipating royal weaknesses.',
      },
      cognitive_style: {
        score: 86,
        weight: 0.9,
        rationale: 'Sharp behavioral reading and hidden pattern leverage.',
      },
      interpersonal_tendencies: {
        score: 12,
        weight: 1.0,
        rationale: 'Exploitative distrust treating trust strictly as leverage.',
      },
      emotional_patterns: {
        score: 48,
        weight: 0.75,
        rationale: 'Masks cold prolonged grievance under smooth outward poise.',
      },
      social_orientation: {
        score: 36,
        weight: 0.75,
        rationale: 'Whispers selectively inside quiet chambers rather than open solidarity.',
      },
      adaptability: {
        score: 56,
        weight: 0.7,
        rationale: 'Tactically agile in shifting games, yet rigidly locked in vengeance.',
      },
      motivation: {
        score: 86,
        weight: 0.8,
        rationale: 'Relentless lifelong single-mindedness toward dismantling rivals.',
      },
      self_perception: {
        score: 44,
        weight: 0.7,
        rationale: 'Consumed completely by historical grievance over authentic peace.',
      },
    },
    evidenceRules: [
      'Literary foil profile: Peak Strategic Calculation + Minimum Trust (Interpersonal <= 20)',
    ],
    sourceNotes: 'Vyasa Mahabharata & regional literary retellings (complex literary study in resentment).',
  },
  {
    id: 'myt_ekalavya',
    name: 'Ekalavya',
    category: 'mythology',
    universe: 'Mahabharata (Adi Parva)',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_ekalavya',
      'Ekalavya',
      'mythology',
      'earthen forest shrine silhouette framed by pure solitary archery concentration rings',
    ),
    shortIntro:
      'Boundless self-taught mastery built quietly in forest solitude—tested harshly by institutional exclusion.',
    personalityDescription:
      'When rejected by elite court academies, retreats peacefully to woods and achieves peerless mastery independently—pairing fierce reverence with astonishing, poignant self-command when asked an unbearable price.',
    dominantDimensions: ['motivation', 'social_orientation'],
    secondaryDimensions: ['self_perception', 'emotional_patterns'],
    behaviouralPatterns: [
      'Turns exclusionary rejection silently into deeper solitary disciplined practice',
      'Learns intensely without external teachers, prizes, or royal encouragement',
      'Honors fierce personal reverence calmly even under devastating sacrifice',
    ],
    coreValues: ['Autonomous self-mastery', 'Solitary devotion (`shraddha`)', 'Stoic dignity'],
    strengths: ['Self-taught persistence', 'Freedom from envy', 'Calm dignity under loss'],
    limitationsOrContradictions: [
      'Reverence toward a distant ideal keeps him complying gently even with unfair gatekeeping',
      'Quietly bears unjust institutional harm without protesting loudly',
    ],
    matchingExplanation:
      'Connects powerfully with intrinsically driven, independent, low-social learners who master demanding skills silently outside formal gatekeepers.',
    interestingConnectionCue:
      'Turns an earthen statue of his mentor into pure inner focus—proving mastery originates internally, not in privileged classrooms.',
    reflectionQuestion:
      'Where do you underestimate your own self-taught clarity simply because formal institutions failed to validate it early?',
    dimensionProfile: {
      motivation: {
        score: 96,
        weight: 1.0,
        rationale: 'Achieves rival-surpassing mastery completely alone without instruction.',
      },
      social_orientation: {
        score: 14,
        weight: 0.95,
        rationale: 'Thrives peacefully in silent forest practice far from court arenas.',
      },
      emotional_patterns: {
        score: 78,
        weight: 0.8,
        rationale: 'Meets devastating loss without spite or bitter outburst.',
      },
      self_perception: {
        score: 86,
        weight: 0.8,
        rationale: 'Unshaken dignity untouched by social exclusion.',
      },
      cognitive_style: {
        score: 32,
        weight: 0.85,
        rationale: 'Pure visceral forest craft, earthen clay modeling, and physical repetition over bookish doctrine.',
      },
      decision_making: {
        score: 42,
        weight: 0.8,
        rationale: 'Acts from immediate wholehearted reverence without hesitating to bargain.',
      },
      interpersonal_tendencies: {
        score: 60,
        weight: 0.75,
        rationale: 'Reverent yet quietly autonomous forest dweller untouched by court cliques.',
      },
      adaptability: {
        score: 74,
        weight: 0.75,
        rationale: 'Pivots seamlessly to left-handed archery skill after losing his right thumb.',
      },
    },
    evidenceRules: [
      'Intrinsic Solitary Mastery (Motivation >= 85 + Social <= 25) + Stoic Dignity',
    ],
    sourceNotes: 'Vyasa Mahabharata (Adi Parva) literary tradition.',
  },
  {
    id: 'myt_parashurama',
    name: 'Parashurama',
    category: 'mythology',
    universe: 'Mahabharata, Ramayana & Puranic Traditions',
    subRegion: 'Puranic & Epic Traditions',
    ...createCharacterImageMeta(
      'myt_parashurama',
      'Parashurama',
      'mythology',
      'ancient saffron mist mountain silhouette anchored by sacred parashu axe geometry',
    ),
    shortIntro:
      'Volcanic ascetic urgency transforming fierce indignation over tyranny into long quiet penance.',
    personalityDescription:
      'Synthesizes severe scholarly-ascetic discipline (`Mahendragiri` austerity) with explosive, uncompromising indignation against corrupt power—evolving cleanly across epics into an exacting teacher stepping calmly away once his hour passes.',
    dominantDimensions: ['motivation', 'emotional_patterns'],
    secondaryDimensions: ['decision_making', 'adaptability'],
    behaviouralPatterns: [
      'Combines quiet meditative scholarship abruptly with fierce unforgiving action against abuse',
      'Holds students (`Bhishma`, `Drona`, `Karna`) to ruthless clarity without favoritism',
      'Withdraws calmly into tranquil mountain solitude cleanly once Sri Rama’s era dawns',
    ],
    coreValues: ['Uncompromising justice', 'Severe austerity', 'Reverence for discipline'],
    strengths: ['Fierce moral intolerance for tyranny', 'Mastery across meditation and battle', 'Knowing when to retire'],
    limitationsOrContradictions: [
      'Blazing sudden wrath curses disciples unfairly whenever feeling deceived (`Karna`)',
      'Extreme intensity rarely pauses for nuanced diplomatic mediation',
    ],
    matchingExplanation:
      'Parallels fiercely driven, high-principle, emotionally intense profiles who combine sharp austere focus with sudden righteous indignation.',
    interestingConnectionCue:
      'Appears across both Ramayana and Mahabharata—illustrating how blazing fury mellows gradually into stern mountain mentor poise.',
    reflectionQuestion:
      'When swift intensity helps confront glaring injustice cleanly, how do you guard fairness before quick judgment seals permanently?',
    dimensionProfile: {
      motivation: {
        score: 94,
        weight: 0.95,
        rationale: 'Immense lifelong austerity alongside unyielding zeal against corruption.',
      },
      emotional_patterns: {
        score: 24,
        weight: 0.95,
        rationale: 'Famous volatile fire erupting swiftly at perceived deceit or arrogance.',
      },
      decision_making: {
        score: 40,
        weight: 0.8,
        rationale: 'Moves on fierce intuitive conviction and immediate moral verdicts.',
      },
      adaptability: {
        score: 26,
        weight: 0.85,
        rationale: 'Severe inflexible vows paired with late gracious step-back in Ramayana.',
      },
      social_orientation: {
        score: 28,
        weight: 0.8,
        rationale: 'Prefers remote hermitage penance on Mahendragiri over royal courts.',
      },
      cognitive_style: {
        score: 68,
        weight: 0.7,
        rationale: 'Deep scriptural-martial rigor demanding pure precision.',
      },
      interpersonal_tendencies: {
        score: 30,
        weight: 0.75,
        rationale: 'Stern solitary judge quick to confront or banish deceit sharply.',
      },
      self_perception: {
        score: 82,
        weight: 0.75,
        rationale: 'Steadfast awareness of cosmic role across shifting eras.',
      },
    },
    evidenceRules: [
      'Ascetic Drive + Fierce Emotional Intensity + Inflexible Direct Vows',
    ],
    sourceNotes: 'Valmiki Ramayana (Bala Kanda), Mahabharata & Puranic literary traditions.',
  },
  {
    id: 'myt_urmila',
    name: 'Urmila',
    category: 'mythology',
    universe: 'Valmiki & Regional Ramayana Traditions',
    subRegion: 'Ramayana Literary Tradition',
    ...createCharacterImageMeta(
      'myt_urmila',
      'Urmila',
      'mythology',
      'serene midnight palace window, lone warm earthen lamp, and quiet crescent stillness',
    ),
    shortIntro:
      'Quietly steadfast devotion bearing fourteen hidden years of sacrifice cleanly behind the scenes.',
    personalityDescription:
      'Celebrated richly in Indian poetic and regional Ramayana traditions (*Urmila Nidra*) for choosing invisible patience silently so Lakshmana could keep sleepless forest vigil—anchoring household calm completely without applause.',
    dominantDimensions: ['emotional_patterns', 'interpersonal_tendencies'],
    secondaryDimensions: ['social_orientation', 'self_perception'],
    behaviouralPatterns: [
      'Voluntarily supports loved ones’ distant duties silently by shoulder-anchoring home stillness',
      'Maintains serene inner patience cleanly across prolonged absence without public martyrdom',
      'Finds strength in quiet loyalty rather than seeking heroic recognition',
    ],
    coreValues: ['Invisible fidelity', 'Graceful patience', 'Quiet steadiness'],
    strengths: ['Unhurried emotional endurance', 'Ego-free loyalty', 'Tranquil inner depth'],
    limitationsOrContradictions: [
      'Sacrifices vocal personal expression so quietly others overlook her immense toll',
      'Prioritizes others’ missions almost entirely over her own public voice',
    ],
    matchingExplanation:
      'Mirrors calm, quiet, steady, deeply loyal profiles whose quiet reliability sustains others unobtrusively.',
    interestingConnectionCue:
      'Honored deeply by poets precisely because invisible steadfastness costs just as much courage as visible battlefield deeds.',
    reflectionQuestion:
      'Where does quiet steadfast loyalty serve people cleanly—while remembering your own quiet needs still deserve honest voice?',
    dimensionProfile: {
      emotional_patterns: {
        score: 92,
        weight: 0.95,
        rationale: 'Unshakeable quiet stillness across fourteen solitary years.',
      },
      interpersonal_tendencies: {
        score: 92,
        weight: 0.95,
        rationale: 'Loyal partnership enabling Lakshmana’s vow completely unselfishly.',
      },
      social_orientation: {
        score: 22,
        weight: 0.9,
        rationale: 'Deeply content in quiet private stillness away from public praise.',
      },
      self_perception: {
        score: 88,
        weight: 0.85,
        rationale: 'Complete clarity on her quiet role without resentment or vanity.',
      },
      motivation: {
        score: 42,
        weight: 0.85,
        rationale: 'Pure selfless surrender to silent steadiness—completely unconcerned with visible trophies.',
      },
      decision_making: {
        score: 52,
        weight: 0.75,
        rationale: 'Calm unhurried spiritual consent.',
      },
      adaptability: {
        score: 34,
        weight: 0.75,
        rationale: 'Anchors an unchanging meditative vow steadily across endless palace winters.',
      },
      cognitive_style: {
        score: 74,
        weight: 0.8,
        rationale: 'Rich interior poetic reflection and philosophical stillness.',
      },
    },
    evidenceRules: [
      'Quiet Steady Devotion + Serene Emotional Poise + Solitary Integrity',
    ],
    sourceNotes:
      'Classical & regional Ramayana poetic traditions (including Maithilisharan Gupt / regional folklore traditions on Urmila).',
  },
  {
    id: 'myt_shabari',
    name: 'Shabari',
    category: 'mythology',
    universe: 'Valmiki Ramayana (Aranya Kanda)',
    subRegion: 'Ramayana Literary Tradition',
    ...createCharacterImageMeta(
      'myt_shabari',
      'Shabari',
      'mythology',
      'soft moss forest clearing, woven fruit basket silhouette, and tranquil golden dawn rays',
    ),
    shortIntro:
      'Unhurried simple devotion and humble patience free of hierarchy, comparison, or impatience.',
    personalityDescription:
      'Portrayed across Valmiki Aranya Kanda as tending tranquil hermitage grounds cleanly day after day across aging years with sincere hospitality—seeing beauty strictly in simple care rather than status.',
    dominantDimensions: ['cognitive_style', 'emotional_patterns'],
    secondaryDimensions: ['interpersonal_tendencies', 'self_perception'],
    behaviouralPatterns: [
      'Prepares tiny simple gifts thoughtfully every day regardless of how long waits unfold',
      'Maintains serene joyful hospitality free of status anxiety toward noble visitors',
      'Guides travelers calmly forward toward helpful allies cleanly (`Sugriva` trail)',
    ],
    coreValues: ['Humble simplicity', 'Patient hospitality', 'Zero hierarchy'],
    strengths: ['Unhurried serene patience', 'Genuine warmth without status envy', 'Concrete mindful care'],
    limitationsOrContradictions: [
      'Detached simplicity keeps her withdrawn quietly from wide civic storms',
      'Slow gentle pacing prefers peaceful contemplation cleanly over urgent hustle',
    ],
    matchingExplanation:
      'Matches calm, concrete, gentle, balanced profiles who appreciate simple unpretentious presence over restless social striving.',
    interestingConnectionCue:
      'Honored identically alongside grand sages solely for attentive unpretentious love and quiet perseverance.',
    reflectionQuestion:
      'What quiet everyday act of care brings you peaceful meaning regardless of who notices?',
    dimensionProfile: {
      cognitive_style: {
        score: 20,
        weight: 0.95,
        rationale: 'Grounded purely in tangible mindful daily deeds (tending trails, berries, warmth).',
      },
      emotional_patterns: {
        score: 94,
        weight: 0.95,
        rationale: 'Profound serene joy free from envy, bitterness, or anxious hurry.',
      },
      interpersonal_tendencies: {
        score: 94,
        weight: 0.95,
        rationale: 'Warm, unassuming hospitality completely indifferent to rank.',
      },
      motivation: {
        score: 56,
        weight: 0.75,
        rationale: 'Patient joyful consistency completely detached from competition.',
      },
      social_orientation: {
        score: 58,
        weight: 0.75,
        rationale: 'Warmly welcoming hermitage host gently connecting wanderers to allies.',
      },
      decision_making: {
        score: 48,
        weight: 0.7,
        rationale: 'Trusting openhearted discernment free of calculating tension.',
      },
      adaptability: {
        score: 58,
        weight: 0.65,
        rationale: 'Moves gracefully alongside nature’s seasons while remaining centered.',
      },
      self_perception: {
        score: 88,
        weight: 0.8,
        rationale: 'Ego-free comfort in humble truth without self-consciousness.',
      },
    },
    evidenceRules: [
      'Concrete Mindful Calm + High Warmth + Unhurried Humble Self-Acceptance',
    ],
    sourceNotes: 'Valmiki Ramayana (Aranya Kanda) & diverse Indian bhakti literary traditions.',
  },
  {
    id: 'myt_kumbhakarna',
    name: 'Kumbhakarna',
    category: 'mythology',
    universe: 'Valmiki Ramayana (Yuddha Kanda)',
    subRegion: 'Ramayana Literary Tradition',
    ...createCharacterImageMeta(
      'myt_kumbhakarna',
      'Kumbhakarna',
      'mythology',
      'colossal basalt arch framing candid open council pillars and solemn brotherly shadow',
    ),
    shortIntro:
      'Blunt ethical honesty inside flawed councils paired tragically with unshakeable fraternal solidarity.',
    personalityDescription:
      'Stands out across Valmiki’s Yuddha Kanda for telling Ravana bluntly right to his face that his course is unjust and unwise—yet marching cleanly beside his brother anyway when crisis hits, offering a poignant literary tension between clear conscience and personal loyalty.',
    dominantDimensions: ['interpersonal_tendencies', 'cognitive_style'],
    secondaryDimensions: ['decision_making', 'emotional_patterns'],
    behaviouralPatterns: [
      'Speaks unvarnished honest critique directly to powerful rulers without flattery',
      'Lives peacefully in heavy rest away from restless ambition until called into crisis',
      'Refuses abandoning flawed family mid-storm even after proving them clearly wrong',
    ],
    coreValues: ['Candid straight talk', 'Steadfast loyalty under peril', 'Lack of political malice'],
    strengths: ['Honest non-sycophantic dissent', 'Calm acceptance of hard duty', 'Practical directness'],
    limitationsOrContradictions: [
      'Fatalistic loyalty overrides clean ethical course-correction even when he sees disaster clearly',
      'Heavy inertia keeps him unengaged during early corruption until war erupts',
    ],
    matchingExplanation:
      'Resonates as a literary reflection for plainspoken, loyal, concrete profiles wrestling with loyalty to people whose choices they honestly disagree with.',
    interestingConnectionCue:
      'Critiques Ravana even more bluntly than Vibhishana did—yet earns quiet tragic awe from readers by honoring love even into defeat.',
    reflectionQuestion:
      'When plain honesty spots trouble inside a close bond, how do you pair loyal support with firm boundaries before things go too far?',
    dimensionProfile: {
      cognitive_style: {
        score: 40,
        weight: 0.85,
        rationale: 'Blunt practical common-sense clarity cutting past sophistry.',
      },
      interpersonal_tendencies: {
        score: 72,
        weight: 0.85,
        rationale: 'Fiercely faithful brother who refuses desertion alongside candid truth.',
      },
      decision_making: {
        score: 52,
        weight: 0.75,
        rationale: 'Understands consequences realistically yet chooses tragic loyalty anyway.',
      },
      emotional_patterns: {
        score: 64,
        weight: 0.75,
        rationale: 'Calmly accepts hard fate without cowardly panic or petty hatred.',
      },
      motivation: {
        score: 44,
        weight: 0.8,
        rationale: 'Zero personal craving for conquest or crown—prefers serene long slumber.',
      },
      social_orientation: {
        score: 36,
        weight: 0.7,
        rationale: 'Blunt outsider to flattering court banquets.',
      },
      adaptability: {
        score: 36,
        weight: 0.75,
        rationale: 'Fixed stoic allegiance once brotherly duty begins.',
      },
      self_perception: {
        score: 76,
        weight: 0.75,
        rationale: 'Completely candid about both his flaws and Ravana’s folly.',
      },
    },
    evidenceRules: [
      'Plainspoken Candor + Low Conquest Ambition + Tragic Loyalty Tension',
    ],
    sourceNotes: 'Valmiki Ramayana (Yuddha Kanda) literary characterization.',
  },
  {
    id: 'myt_gandhari',
    name: 'Gandhari',
    category: 'mythology',
    universe: 'Mahabharata',
    subRegion: 'Itihasa Tradition',
    ...createCharacterImageMeta(
      'myt_gandhari',
      'Gandhari',
      'mythology',
      'austere blindfold linen drapery across solemn sandstone steps and mourning lotus dusk',
    ),
    shortIntro:
      'Austere moral candor speaking unsparing truth through intense personal grief and ascetic solidarity.',
    personalityDescription:
      'Known across Mahabharata narrative for voluntarily binding her own eyes in stern empathy upon marriage—repeatedly warning her sons bluntly (`dharma follows victory`) without sycophantic bias, and articulating devastating anti-war lamentations in Stri Parva.',
    dominantDimensions: ['self_perception', 'emotional_patterns'],
    secondaryDimensions: ['decision_making', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Holds severe voluntary vows calmly as lifelong existential solidarity',
      'Tells her own sons plainly "where there is dharma, there is victory" rather than giving blind blessing',
      'Voices stark unvarnished ethical grief directly to the highest victors without fear',
    ],
    coreValues: ['Ascetic empathy', 'Refusal of biased flattery', 'Unsparing moral truth'],
    strengths: ['Severe inner fortitude', 'Honest candor toward loved ones', 'Fierce dignity'],
    limitationsOrContradictions: [
      'Severe self-imposed isolation limits seeing court manipulation closely before ruin strikes',
      'Intense grieving wrath erupts sharply at war’s tragic aftermath',
    ],
    matchingExplanation:
      'Parallels fiercely principled, restrained, intensely feeling profiles who value hard truth even against their own closest circle.',
    interestingConnectionCue:
      'Even across bitter personal heartbreak, refuses ever to wish unfair victory purely out of maternal bias.',
    reflectionQuestion:
      'When fierce empathy pulls you toward heavy personal sacrifice, what grounded perspective keeps truth visible early on?',
    dimensionProfile: {
      self_perception: {
        score: 82,
        weight: 0.9,
        rationale: 'Austere consistency upholding personal vow and candid ethics alike.',
      },
      emotional_patterns: {
        score: 26,
        weight: 0.9,
        rationale: 'Contains devastating grief austerely until overwhelming Stri Parva lamentation breaks forth.',
      },
      adaptability: {
        score: 18,
        weight: 0.9,
        rationale: 'Unbending lifetime ascetic blindfold vow without once loosening it.',
      },
      decision_making: {
        score: 54,
        weight: 0.8,
        rationale: 'Offers sober repeated peace counsel despite tragic personal helplessness in court.',
      },
      social_orientation: {
        score: 20,
        weight: 0.85,
        rationale: 'Withdrawn austere chamber life distinct from court banquets.',
      },
      interpersonal_tendencies: {
        score: 82,
        weight: 0.85,
        rationale: 'Deeply empathetic sorrow even for foes’ mothers alongside unvarnished candor.',
      },
      cognitive_style: {
        score: 58,
        weight: 0.7,
        rationale: 'Reflective moral clarity piercing self-serving flatteries cleanly.',
      },
      motivation: {
        score: 56,
        weight: 0.75,
        rationale: 'Quiet renunciatory endurance completely uninterested in worldly competition.',
      },
    },
    evidenceRules: [
      'Ascetic Resolve + Unbending Vow Continuity + Honest Unsparing Candor',
    ],
    sourceNotes: 'Vyasa Mahabharata (Adi, Udyoga, and Stri Parvas) literary characterization.',
  },
]
