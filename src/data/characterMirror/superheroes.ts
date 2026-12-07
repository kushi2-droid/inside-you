import { createCharacterImageMeta, type CharacterProfile } from './characterTypes.ts'
import { SUPERHERO_CHARACTERS_EXPANDED } from './superheroesExpanded.ts'

const BASE_SUPERHERO_CHARACTERS: CharacterProfile[] = [
  {
    id: 'sup_spiderman',
    name: 'Spider-Man (Peter Parker)',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_spiderman',
      'Spider-Man (Peter Parker)',
      'superheroes',
      'crimson and midnight geometric web symmetry with agile rooftop silhouette',
    ),
    shortIntro:
      'An agile, self-critical problem-solver balancing scientific curiosity with deep personal responsibility.',
    personalityDescription:
      'Uses quick wit and scientific improvisation in crisis while privately carrying heavy responsibility for people he fears letting down.',
    dominantDimensions: ['cognitive_style', 'interpersonal_tendencies'],
    secondaryDimensions: ['adaptability', 'emotional_patterns'],
    behaviouralPatterns: [
      'Invents mechanical solutions rapidly when overwhelmed by stronger adversaries',
      'Uses humor defensively to diffuse fear and keep civilians calm under pressure',
      'Over-shoulders blame whenever outcomes fall short despite intense personal effort',
    ],
    coreValues: ['Everyday responsibility', 'Protecting vulnerable people', 'Intellectual curiosity'],
    strengths: ['Resourceful quick thinking', 'Humble empathy', 'Perseverance past exhaustion'],
    limitationsOrContradictions: [
      'Chronic guilt pushes him to shoulder solo burdens unnecessarily',
      'Balances mature crisis bravery with reactive anxiety in personal commitments',
    ],
    matchingExplanation:
      'Connects with curious, adaptable, high-empathy profiles who mask intense self-pressure under quick agility.',
    interestingConnectionCue:
      'Chatterboxes outward during danger precisely to steady his own pulse and shield hostages from panic.',
    reflectionQuestion:
      'Which responsibility are you treating as solely yours when sharing the load would actually serve everyone better?',
    dimensionProfile: {
      cognitive_style: {
        score: 88,
        weight: 0.9,
        rationale: 'Approaches combat and daily problems through chemistry, physics, and inventive tinkering.',
      },
      interpersonal_tendencies: {
        score: 84,
        weight: 0.9,
        rationale: 'Cares deeply about everyday neighbors, mentors, and collateral harm.',
      },
      adaptability: {
        score: 82,
        weight: 0.85,
        rationale: 'Improvises constantly when gear breaks or plans fall apart mid-air.',
      },
      emotional_patterns: {
        score: 38,
        weight: 0.85,
        rationale: 'Struggles visibly with guilt, grief, and anxious self-blame after setbacks.',
      },
      motivation: {
        score: 88,
        weight: 0.85,
        rationale: 'Keeps returning despite financial strain and zero public gratitude.',
      },
      social_orientation: {
        score: 42,
        weight: 0.65,
        rationale: 'Talkative behind the mask yet socially awkward and solitary in private life.',
      },
      decision_making: {
        score: 54,
        weight: 0.5,
        rationale: 'Mixes methodical lab prep with urgent split-second improvisation.',
      },
      self_perception: {
        score: 52,
        weight: 0.65,
        rationale: 'Chronically second-guesses personal adequacy despite extraordinary courage.',
      },
    },
    evidenceRules: [
      'High Cognitive Curiosity + High Empathy/Responsibility paired with visceral guilt sensitivity',
    ],
    sourceNotes: 'Classic Spider-Man / Peter Parker comic and screen canon (Marvel Comics).',
  },
  {
    id: 'sup_ironman',
    name: 'Iron Man (Tony Stark)',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_ironman',
      'Iron Man (Tony Stark)',
      'superheroes',
      'ruby and metallic-gold armored visor lines with glowing cyan triangular core',
    ),
    shortIntro:
      'A visionary inventor who leaps ahead into bold prototypes before slowing down to check fallout.',
    personalityDescription:
      'Combines restless conceptual inventiveness and theatrical social presence with rapid impulsive leaps—often trying to fix tomorrow’s feared disaster through sheer speed of creation.',
    dominantDimensions: ['cognitive_style', 'adaptability'],
    secondaryDimensions: ['decision_making', 'social_orientation'],
    behaviouralPatterns: [
      'Iterates obsessively across dozens of suit prototypes whenever anxiety strikes',
      'Makes high-stakes unilateral pivots faster than teammates can debate',
      'Shields underlying vulnerability behind sharp sarcasm and public bravado',
    ],
    coreValues: ['Future readiness', 'Ingenuity', 'Protective urgency'],
    strengths: ['Rapid breakthrough invention', 'Crisp humor in tense rooms', 'Fast iteration'],
    limitationsOrContradictions: [
      'Rushes dangerous experiments without consulting affected partners',
      'Treats relentless work as emotional regulation for existential dread',
    ],
    matchingExplanation:
      'Matches visionary, fast-moving, expressive builders who iterate quickly and resist slow committee consensus.',
    interestingConnectionCue:
      'Projects extreme irreverence socially, yet secretly builds endlessly out of nagging fear of failing to protect allies.',
    reflectionQuestion:
      'When rapid invention replaces slow consultation, what downstream cost might others end up carrying?',
    dimensionProfile: {
      cognitive_style: {
        score: 95,
        weight: 1.0,
        rationale: 'Relentless systems and engineering ideation across physics and AI.',
      },
      adaptability: {
        score: 82,
        weight: 0.85,
        rationale: 'Refines gear dynamically in response to every defeat (icing, lightning, nanotech).',
      },
      decision_making: {
        score: 34,
        weight: 0.9,
        rationale: 'Commits impulsively on intuition and speed (often bypassing consensus checks).',
      },
      social_orientation: {
        score: 76,
        weight: 0.75,
        rationale: 'Naturally commands spotlight yet retreats privately into the lab.',
      },
      emotional_patterns: {
        score: 40,
        weight: 0.8,
        rationale: 'Restless panic episodes and lingering guilt masked by wisecracks.',
      },
      interpersonal_tendencies: {
        score: 42,
        weight: 0.7,
        rationale: 'Independent, prickly boundaries—deeply loyal once trust is proved, tough to collaborate with.',
      },
      motivation: {
        score: 84,
        weight: 0.75,
        rationale: 'Driven persistently past sleepless nights to master next threats.',
      },
      self_perception: {
        score: 46,
        weight: 0.65,
        rationale: 'Hides deep insecurity about living up to father and mantle behind theatrical wit.',
      },
    },
    evidenceRules: [
      'High Cognitive Ideation (>= 85) paired with Rapid Intuitive Leaps (Decision <= 42)',
    ],
    sourceNotes: 'Tony Stark / Iron Man Marvel Comics and Infinity Saga characterization.',
  },
  {
    id: 'sup_captain_america',
    name: 'Captain America (Steve Rogers)',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_captain_america',
      'Captain America (Steve Rogers)',
      'superheroes',
      'cobalt, ivory, and crimson concentric shield rings anchored by a crisp star crest',
    ),
    shortIntro:
      'A principled standard-bearer whose unwavering internal compass rallies shared courage under pressure.',
    personalityDescription:
      'Operates from explicit personal values calibrated long before power arrived—listening steadily to allies while refusing comfortable compromise when human dignity is threatened.',
    dominantDimensions: ['self_perception', 'motivation'],
    secondaryDimensions: ['interpersonal_tendencies', 'emotional_patterns'],
    behaviouralPatterns: [
      'Holds steady moral conviction regardless of shifting institutions or popular backlash',
      'Organizes diverse personalities calmly by assigning clear cooperative roles',
      'Prefers proven earnest principles over flashy irony or cynicism',
    ],
    coreValues: ['Moral integrity', 'Coordinated solidarity', 'Steadfast courage'],
    strengths: ['Calm crisis leadership', 'Zero hypocrisy between belief and action', 'Earnest trust'],
    limitationsOrContradictions: [
      'Low tactical compromise can fracture institutional alliances completely',
      'Struggles to settle into quiet ordinary peace away from duty',
    ],
    matchingExplanation:
      'Aligns with self-anchored, values-driven, conscientious profiles who earn trust by consistency rather than spectacle.',
    interestingConnectionCue:
      'Defined before any formula ever touched him—a quiet kid standing up purely because someone had to.',
    reflectionQuestion:
      'Which personal conviction stays unchanged for you even when popular consensus pulls opposite?',
    dimensionProfile: {
      self_perception: {
        score: 96,
        weight: 1.0,
        rationale: 'Intentions and actions remain remarkably unified from Brooklyn alleys onward.',
      },
      motivation: {
        score: 94,
        weight: 0.95,
        rationale: '"I can do this all day"—persistent resilience without craving praise.',
      },
      interpersonal_tendencies: {
        score: 76,
        weight: 0.8,
        rationale: 'Rallies allies collaboratively while confronting corruption cleanly.',
      },
      emotional_patterns: {
        score: 80,
        weight: 0.8,
        rationale: 'Steady poise and grounded tenderness beneath tough battles.',
      },
      decision_making: {
        score: 78,
        weight: 0.75,
        rationale: 'Tactically disciplined field planner anchored in clear principles.',
      },
      adaptability: {
        score: 36,
        weight: 0.75,
        rationale: 'Refuses moral or lifestyle shifts that dilute core convictions.',
      },
      cognitive_style: {
        score: 50,
        weight: 0.45,
        rationale: 'Clear, pragmatic moral thinking rather than abstract detachment.',
      },
      social_orientation: {
        score: 62,
        weight: 0.55,
        rationale: 'Commands field respect naturally while keeping modest off-duty solitude.',
      },
    },
    evidenceRules: [
      'Grounded Self-Clarity (Self-Perception >= 80) + Sustained Intrinsic Duty + Cooperative Trust',
    ],
    sourceNotes: 'Steve Rogers / Captain America characterization (Marvel Comics & MCU).',
  },
  {
    id: 'sup_batman',
    name: 'Batman (Bruce Wayne)',
    category: 'superheroes',
    universe: 'DC Universe',
    subRegion: 'DC',
    ...createCharacterImageMeta(
      'sup_batman',
      'Batman (Bruce Wayne)',
      'superheroes',
      'obsidian gothic skyline horizon, crescent moon halo, and sharp winged cowl outline',
    ),
    shortIntro:
      'A solitary contingency architect driven by methodical preparation, guarded vigilance, and enduring vow.',
    personalityDescription:
      'Turns personal trauma into hyper-systematic mastery—building layered backups for every foreseeable threat while keeping close emotional trust strictly rationed.',
    dominantDimensions: ['decision_making', 'motivation'],
    secondaryDimensions: ['social_orientation', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Prepares layered forensic and tactical contingencies for even unlikely risks',
      'Works most sharply through silent solo reconnaissance over open committee banter',
      'Maintains stark boundaries—even with close allies—out of protective caution',
    ],
    coreValues: ['Justice without compromise', 'Forethought mastery', 'Self-mastery'],
    strengths: ['Forensic planning depth', 'Iron persistence', 'Unshaken crisis focus'],
    limitationsOrContradictions: [
      'Secret contingency distrust can alienate the very partners who stand beside him',
      'Mistakes constant vigilance and emotional containment for genuine recovery',
    ],
    matchingExplanation:
      'Strongly parallels analytical, high-planning, solitary, guarded profiles who trust rigor and preparation.',
    interestingConnectionCue:
      'Projects ruthless coldness to intimidate threats, yet quietly refuses lethal shortcuts out of deep reverence for life.',
    reflectionQuestion:
      'Where does preparing for every worst-case contingency keep you safe—versus keeping trusted allies needlessly locked out?',
    dimensionProfile: {
      decision_making: {
        score: 96,
        weight: 1.0,
        rationale: 'Legendary contingency planner analyzing probabilities layers ahead.',
      },
      motivation: {
        score: 96,
        weight: 0.95,
        rationale: 'Relentless lifelong self-discipline driven by a private vow.',
      },
      social_orientation: {
        score: 14,
        weight: 0.95,
        rationale: 'Public persona is a deliberate mask; true clarity occurs alone in silence.',
      },
      interpersonal_tendencies: {
        score: 20,
        weight: 0.9,
        rationale: 'Withholds trust rigidly—even designing counter-protocols against allies.',
      },
      cognitive_style: {
        score: 78,
        weight: 0.8,
        rationale: 'Investigative forensics, applied deduction, and tactical preparation.',
      },
      emotional_patterns: {
        score: 60,
        weight: 0.65,
        rationale: 'Severe containment over persistent brooding grief.',
      },
      adaptability: {
        score: 40,
        weight: 0.7,
        rationale: 'Immovable nightly routine anchored around Gotham.',
      },
      self_perception: {
        score: 86,
        weight: 0.75,
        rationale: 'Iron clarity of mission regardless of public fear or misunderstanding.',
      },
    },
    evidenceRules: [
      'High Planning (Decision >= 80) + High Drive + Solitary & Guarded Boundaries',
    ],
    sourceNotes: 'Bruce Wayne / Batman canon across Detective Comics and screen adaptations (DC).',
  },
  {
    id: 'sup_superman',
    name: 'Superman (Clark Kent)',
    category: 'superheroes',
    universe: 'DC Universe',
    subRegion: 'DC',
    ...createCharacterImageMeta(
      'sup_superman',
      'Superman (Clark Kent)',
      'superheroes',
      'sunrise amber clouds behind azure sky and stylized geometric diamond emblem',
    ),
    shortIntro:
      'A deeply regulated, humble listener whose gentleness and steady optimism come from rural rootedness.',
    personalityDescription:
      'Matches extraordinary patience with everyday attentiveness—practicing constant gentle restraint so others feel heard, safe, and unbroken.',
    dominantDimensions: ['emotional_patterns', 'interpersonal_tendencies'],
    secondaryDimensions: ['self_perception', 'social_orientation'],
    behaviouralPatterns: [
      'De-escalates hostility patiently using calm presence before forceful resistance',
      'Checks directly on quiet bystanders and ordinary people overlooked in grand crises',
      'Maintains grounded, modest daily routines as Clark Kent to stay connected to humanity',
    ],
    coreValues: ['Gentle hope', 'Humility', 'Universal dignity'],
    strengths: ['Unrattled emotional poise', 'Generous empathy', 'Steady ethical restraint'],
    limitationsOrContradictions: [
      'Treats every setback as his personal moral failing to absorb silently',
      'Hesitates to act forcefully early when giving adversaries multiple chances',
    ],
    matchingExplanation:
      'Matches calm, empathetic, cooperative, grounded profiles who naturally de-escalate tension and protect morale.',
    interestingConnectionCue:
      'His true compass isn’t cosmic spectacle—it’s everyday patience learned listening at a farmhouse kitchen table.',
    reflectionQuestion:
      'How do you practice gentle restraint without letting quiet responsibility weigh down on you alone?',
    dimensionProfile: {
      emotional_patterns: {
        score: 94,
        weight: 0.95,
        rationale: 'Deep serenity and restraint under extreme provocation or hatred.',
      },
      interpersonal_tendencies: {
        score: 94,
        weight: 1.0,
        rationale: 'Instinctively extends trust, patience, and gentle compassion across divides.',
      },
      self_perception: {
        score: 84,
        weight: 0.85,
        rationale: 'Grounded identity rooted cleanly in Smallville values.',
      },
      social_orientation: {
        score: 56,
        weight: 0.65,
        rationale: 'Warmly approachable listener as Clark Kent while keeping modest Smallville reserve.',
      },
      motivation: {
        score: 74,
        weight: 0.7,
        rationale: 'Consistent daily stewardship without chasing personal applause.',
      },
      adaptability: {
        score: 62,
        weight: 0.55,
        rationale: 'Handles emergencies nimbly while keeping simple routines sacred.',
      },
      cognitive_style: {
        score: 52,
        weight: 0.45,
        rationale: 'Journalistic curiosity grounded in human stories over abstract coldness.',
      },
      decision_making: {
        score: 68,
        weight: 0.65,
        rationale: 'Measured restraint and thoughtful caution before applying force.',
      },
    },
    evidenceRules: [
      'High Emotional Regulation + High Cooperative Empathy + Grounded Self-Anchoring',
    ],
    sourceNotes: 'Clark Kent / Superman DC Comics characterization.',
  },
  {
    id: 'sup_doctor_strange',
    name: 'Doctor Strange (Stephen Strange)',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_doctor_strange',
      'Doctor Strange (Stephen Strange)',
      'superheroes',
      'mystic gold sacred geometry rings and high-collared crimson sanctum silhouette',
    ),
    shortIntro:
      'A brilliant, exacting scholar forced out of rigid control into cosmic conceptual mastery.',
    personalityDescription:
      'Starts fiercely analytical, individualistic, and impatient with anything unmeasured; gradually channels obsessive perfectionism into calm guardianship across complex unseen dimensions.',
    dominantDimensions: ['cognitive_style', 'decision_making'],
    secondaryDimensions: ['motivation', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Absorbs immense esoteric knowledge swiftly by spotting structural rules others miss',
      'Evaluates macro trade-offs coolly—scanning millions of possible branches before committing',
      'Prefers solitary responsibility over loose egalitarian brainstorming',
    ],
    coreValues: ['Precision mastery', 'Long-horizon guardianship', 'Intellectual clarity'],
    strengths: ['Macro scenario foresight', 'Fearless conceptual leap past dogma', 'Composure'],
    limitationsOrContradictions: [
      'Sharp intellectual arrogance clashes repeatedly with teammates seeking shared say',
      'Struggles to trust ordinary peers when stakes appear complex',
    ],
    matchingExplanation:
      'Resonates with conceptual, methodical, autonomous profiles who love complexity and deliberate long-range calculation.',
    interestingConnectionCue:
      'Defeated Dormammu not by overpowering magic, but through calm mathematical endurance inside infinite defeat.',
    reflectionQuestion:
      'When your analysis sees ten steps farther than others in the room, how do you earn partnership instead of simply overruling them?',
    dimensionProfile: {
      cognitive_style: {
        score: 96,
        weight: 1.0,
        rationale: 'Masters surgical nuance and vast multiverse frameworks alike.',
      },
      decision_making: {
        score: 82,
        weight: 0.9,
        rationale: 'Inspects vast causal probability trees calmly before sacrificing position.',
      },
      motivation: {
        score: 80,
        weight: 0.8,
        rationale: 'Rebuilt precision discipline even after devastating physical loss.',
      },
      interpersonal_tendencies: {
        score: 36,
        weight: 0.75,
        rationale: 'Abrasive, solitary autonomy softened gradually through reluctant trust.',
      },
      social_orientation: {
        score: 34,
        weight: 0.7,
        rationale: 'Prefers focused sanctum study and direct tactical work over small talk.',
      },
      adaptability: {
        score: 82,
        weight: 0.8,
        rationale: 'Pivoted completely from rigid materialism after crashing into Kamar-Taj.',
      },
      emotional_patterns: {
        score: 72,
        weight: 0.6,
        rationale: 'Clinical cool composure in crisis, guarded against deeper grief.',
      },
      self_perception: {
        score: 68,
        weight: 0.65,
        rationale: 'Prideful certainty fractured and rebuilt into selfless sanctuary guardianship.',
      },
    },
    evidenceRules: [
      'Peak Cognitive Depth + High Consequence Forecasting paired with guarded solo autonomy',
    ],
    sourceNotes: 'Stephen Strange / Doctor Strange Marvel Comics and MCU characterization.',
  },
  {
    id: 'sup_black_panther',
    name: "Black Panther (T'Challa)",
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_black_panther',
      "Black Panther (T'Challa)",
      'superheroes',
      'luminous violet kinetic circuitry over obsidian vibranium collar geometry',
    ),
    shortIntro:
      'A poised diplomat-strategist balancing ancient stewardship with calm, transparent modernization.',
    personalityDescription:
      'Listens patiently to elders and innovators alike, managing personal grief cleanly enough to reject blind vengeance and reshape entrenched tradition toward open responsibility.',
    dominantDimensions: ['emotional_patterns', 'decision_making'],
    secondaryDimensions: ['self_perception', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Pauses vengeance deliberately upon discovering the full human truth behind hostility',
      'Solicits contrasting counsel from Okoye, Shuri, and Nakia before finalizing state policy',
      'Leads with quiet, measured dignity rather than loud theatrical intimidation',
    ],
    coreValues: ['Wise stewardship', 'Restorative justice', 'Balanced heritage'],
    strengths: ['Regulated discernment under grief', 'Inclusive statecraft', 'Principled evolution'],
    limitationsOrContradictions: [
      'Carries ancestral expectation silently, sometimes masking private doubts behind royal poise',
      'Deliberation pace can frustrate fast revolutionaries demanding instant overhaul',
    ],
    matchingExplanation:
      'Fits balanced, emotionally composed, reflective strategists who respect heritage while staying open to principled reform.',
    interestingConnectionCue:
      'In his defining moment of grief, arrests the true instigator calmly ("Vengeance has consumed you; I am done letting it consume me").',
    reflectionQuestion:
      'Which inherited tradition deserves your respectful preservation—and which quietly asks to evolve?',
    dimensionProfile: {
      emotional_patterns: {
        score: 88,
        weight: 0.95,
        rationale: 'Rises past fury over his father’s death to spare Zemo and honor mercy.',
      },
      decision_making: {
        score: 88,
        weight: 0.9,
        rationale: 'Weighs national safety, ancestral law, and global consequence steadily.',
      },
      self_perception: {
        score: 86,
        weight: 0.85,
        rationale: 'Defines kingship on his own ethical conviction rather than past kings’ mistakes.',
      },
      interpersonal_tendencies: {
        score: 74,
        weight: 0.75,
        rationale: 'Respects strong disagreements among loyal counselors.',
      },
      adaptability: {
        score: 78,
        weight: 0.8,
        rationale: 'Courageously reverses centuries of secrecy once shown its moral cost.',
      },
      cognitive_style: {
        score: 80,
        weight: 0.75,
        rationale: 'Appreciates technical innovation alongside philosophical reflection.',
      },
      social_orientation: {
        score: 42,
        weight: 0.7,
        rationale: 'Dignified, selective sovereign reserve—speaks measured truth over loud spectacle.',
      },
      motivation: {
        score: 82,
        weight: 0.75,
        rationale: 'Dedicated calmly to Wakanda’s long-term stewardship.',
      },
    },
    evidenceRules: [
      'High Emotional Regulation + Deliberate Decision-Making + Reflective Self-Clarity',
    ],
    sourceNotes: "T'Challa / Black Panther Marvel Comics & film characterization.",
  },
  {
    id: 'sup_wonder_woman',
    name: 'Wonder Woman (Diana Prince)',
    category: 'superheroes',
    universe: 'DC Universe',
    subRegion: 'DC',
    ...createCharacterImageMeta(
      'sup_wonder_woman',
      'Wonder Woman (Diana Prince)',
      'superheroes',
      'golden tiara star crest, warm royal crimson, and classical winged brass emblem',
    ),
    shortIntro:
      'An earnest, courageous diplomat combining compassionate optimism with direct moral action.',
    personalityDescription:
      'Approaches unfamiliar worlds with frank curiosity and unwavering faith in human empathy, balancing fierce protective defense with sincere diplomatic warmth.',
    dominantDimensions: ['interpersonal_tendencies', 'self_perception'],
    secondaryDimensions: ['motivation', 'social_orientation'],
    behaviouralPatterns: [
      'Engages adversaries candidly to uncover root suffering rather than delighting in conflict',
      'Leads gently from the front line whenever caution stalls collective courage',
      'Preserves idealism deliberately across centuries despite repeated disappointment',
    ],
    coreValues: ['Compassionate truth', 'Moral courage', 'Fairness'],
    strengths: ['Sincere warmth under strife', 'Unapologetic integrity', 'Protective resolve'],
    limitationsOrContradictions: [
      'Candid earnestness can appear naive inside cynical political negotiations',
      'Grieves deeply when idealistic expectations collide with entrenched human cruelty',
    ],
    matchingExplanation:
      'Aligns with warm, candid, principled profiles who lead through compassion paired with clear courage.',
    interestingConnectionCue:
      'Fiercely skilled in combat yet defines her proudest victories by persuasion, mercy, and restoring peace.',
    reflectionQuestion:
      'Where can you protect sincere optimism against cynicism without becoming blind to real-world friction?',
    dimensionProfile: {
      interpersonal_tendencies: {
        score: 86,
        weight: 0.95,
        rationale: 'Values genuine truth-telling, cooperation, and compassionate dialogue.',
      },
      self_perception: {
        score: 88,
        weight: 0.9,
        rationale: 'Acts straight from heartfelt purpose without self-doubt or posturing.',
      },
      motivation: {
        score: 84,
        weight: 0.85,
        rationale: 'Sustains hopeful commitment to justice across decades.',
      },
      emotional_patterns: {
        score: 56,
        weight: 0.75,
        rationale: 'Carries open-hearted grief and fierce righteous warmth rather than detachment.',
      },
      social_orientation: {
        score: 74,
        weight: 0.75,
        rationale: 'Charismatic, approachable diplomacy across cities and diverse groups.',
      },
      adaptability: {
        score: 62,
        weight: 0.7,
        rationale: 'Adapts steadily across cultures and eras while holding ancient Warrior-Ambassador poise.',
      },
      cognitive_style: {
        score: 68,
        weight: 0.55,
        rationale: 'Philosophical curiosity anchored in empathy and myth.',
      },
      decision_making: {
        score: 54,
        weight: 0.65,
        rationale: 'Balances compassionate dialogue with firm immediate moral defense.',
      },
    },
    evidenceRules: [
      'Cooperative Truthfulness + Grounded Purpose + Compassionate Poise',
    ],
    sourceNotes: 'Diana Prince / Wonder Woman DC Comics & screen characterization.',
  },
  {
    id: 'sup_flash',
    name: 'The Flash (Barry Allen)',
    category: 'superheroes',
    universe: 'DC Universe',
    subRegion: 'DC',
    ...createCharacterImageMeta(
      'sup_flash',
      'The Flash (Barry Allen)',
      'superheroes',
      'scarlet motion trails framing a crisp amber lightning-bolt crest',
    ),
    shortIntro:
      'An enthusiastic, quick-moving optimist who leaps into chaos with warmth, humor, and genuine wonder.',
    personalityDescription:
      'Lives mentally and physically in motion—combining forensic curiosity and warm encouragement for teammates with an impulsive bias toward fast action over long hesitation.',
    dominantDimensions: ['adaptability', 'social_orientation'],
    secondaryDimensions: ['decision_making', 'cognitive_style'],
    behaviouralPatterns: [
      'Energizes heavy tactical rooms immediately with humor and earnest solidarity',
      'Jumps rapidly into unpredictable rescues—figuring tactics out mid-sprint',
      'Occasionally outruns second-order consequences when trying impulsively to fix past mistakes',
    ],
    coreValues: ['Hopefulness', 'Loyal camaraderie', 'Truth & restoration'],
    strengths: ['Fast morale boost', 'Agile in-motion improvisation', 'Scientific wit'],
    limitationsOrContradictions: [
      'Impulsive emotional fixes (such as timeline leaps) create unintended ripple fallout',
      'Rushes straight ahead before reading the whole strategic picture',
    ],
    matchingExplanation:
      'Matches outgoing, fast-acting, adaptable, imaginative profiles who prefer energetic movement over stiff pacing.',
    interestingConnectionCue:
      'Works as a methodical crime-scene chemist by day yet trusts spontaneous momentum completely when crises strike.',
    reflectionQuestion:
      'Before moving at top speed on an urgent fix, what 30-second pause would save days of cleanup later?',
    dimensionProfile: {
      adaptability: {
        score: 92,
        weight: 0.95,
        rationale: 'Thrives on dynamic pivots and spontaneous improvisational rescues.',
      },
      social_orientation: {
        score: 88,
        weight: 0.9,
        rationale: 'Warm, talkative connector who builds fast friendships across teams.',
      },
      decision_making: {
        score: 26,
        weight: 0.9,
        rationale: 'Acts swiftly on urgent instinct—sometimes risking unintended side effects.',
      },
      cognitive_style: {
        score: 74,
        weight: 0.7,
        rationale: 'Curious scientific thinker with playful conceptual questions.',
      },
      interpersonal_tendencies: {
        score: 86,
        weight: 0.75,
        rationale: 'De-escalates troubled foes (even rogues in bars) through genuine empathy.',
      },
      emotional_patterns: {
        score: 62,
        weight: 0.65,
        rationale: 'Bright infectious optimism coexisting with urgency over past family loss.',
      },
      motivation: {
        score: 72,
        weight: 0.65,
        rationale: 'Fueled by curiosity and joyful help rather than grim obsession.',
      },
      self_perception: {
        score: 76,
        weight: 0.65,
        rationale: 'Grounded everyday modesty despite speedster responsibilities.',
      },
    },
    evidenceRules: [
      'High Adaptability + High Social Energy + Intuitive Quick Action (Decision <= 40)',
    ],
    sourceNotes: 'Barry Allen / The Flash DC Comics characterization.',
  },
  {
    id: 'sup_daredevil',
    name: 'Daredevil (Matt Murdock)',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_daredevil',
      'Daredevil (Matt Murdock)',
      'superheroes',
      'sonar acoustic ripple rings against deep oxblood crimson and rain-slick rooftops',
    ),
    shortIntro:
      'A fiercely principled lawyer-vigilante torn between procedural trust and visceral inner intensity.',
    personalityDescription:
      'Defends ordinary clients inside the courtroom by day while battling visceral anger and sharp moral urgency alone at night—revealing vivid tension between calm intellect and raw feeling.',
    dominantDimensions: ['motivation', 'emotional_patterns'],
    secondaryDimensions: ['decision_making', 'self_perception'],
    behaviouralPatterns: [
      'Refuses defeat past severe physical exhaustion out of stubborn neighborhood devotion',
      'Debates ethics earnestly yet reacts fiercely when corrupt power mocks justice',
      'Struggles persistently to reconcile double life with close friends Foggy and Karen',
    ],
    coreValues: ['Neighborhood justice', 'Conscience', 'Endurance'],
    strengths: ['Relentless grit', 'Sharp courtroom persuasion', 'Fierce advocacy'],
    limitationsOrContradictions: [
      'Sharp gap between public legal composure and restless nighttime rage',
      'Secretive isolation strains the very loyal friendships he cherishes',
    ],
    matchingExplanation:
      'Matches intensely driven, conscientious profiles who wrestle internally with strong emotions and high moral expectations.',
    interestingConnectionCue:
      'Commits daily to meticulous legal rules by morning precisely because he fears what unchecked rage could unleash.',
    reflectionQuestion:
      'When two conflicting sides of how you handle pressure pull opposite ways, what honest middle conversation brings relief?',
    dimensionProfile: {
      motivation: {
        score: 88,
        weight: 0.95,
        rationale: 'Gets back up repeatedly through impossible odds in Hell’s Kitchen.',
      },
      emotional_patterns: {
        score: 32,
        weight: 0.9,
        rationale: 'Experiences sharp, lingering anger, guilt, and Catholic moral struggle.',
      },
      decision_making: {
        score: 68,
        weight: 0.65,
        rationale: 'Combines methodical legal preparation with risk-taking nighttime choices.',
      },
      interpersonal_tendencies: {
        score: 52,
        weight: 0.6,
        rationale: 'Deeply protective advocate yet secretly guarded around partners.',
      },
      cognitive_style: {
        score: 72,
        weight: 0.6,
        rationale: 'Tactile sensory precision paired with legal philosophical questioning.',
      },
      self_perception: {
        score: 54,
        weight: 0.65,
        rationale: 'Torn knowingly between lawful restraint and visceral avenger instincts.',
      },
      social_orientation: {
        score: 40,
        weight: 0.6,
        rationale: 'Warm inside close storefront partnerships while shielding dark nights alone.',
      },
      adaptability: {
        score: 56,
        weight: 0.55,
        rationale: 'Reacts nimbly inside close combat while bound tightly to personal conscience.',
      },
    },
    evidenceRules: [
      'High Persistent Drive paired with Visceral Emotional Intensity (Emotional <= 40)',
    ],
    sourceNotes: 'Matt Murdock / Daredevil Marvel Comics and series characterization.',
  },
  {
    id: 'sup_black_widow',
    name: 'Black Widow (Natasha Romanoff)',
    category: 'superheroes',
    universe: 'Marvel Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_black_widow',
      'Black Widow (Natasha Romanoff)',
      'superheroes',
      'sleek charcoal espionage framing and razor-sharp scarlet hourglass emblem',
    ),
    shortIntro:
      'A poised, razor-adaptable realist who reads human motive swiftly and adapts cleanly in chaos.',
    personalityDescription:
      'Stays coolly perceptive inside deceptive environments, using calm situational fluency and selective quiet loyalty to keep unstable teams functioning.',
    dominantDimensions: ['adaptability', 'emotional_patterns'],
    secondaryDimensions: ['decision_making', 'interpersonal_tendencies'],
    behaviouralPatterns: [
      'Reads micro-expressions and unspoken room incentives before adversaries show cards',
      'Adapts seamlessly when plans collapse without sentimental panic',
      'Extends fierce quiet loyalty to the few people who earn her trust',
    ],
    coreValues: ['Chosen family', 'Operational realism', 'Redemption through deeds'],
    strengths: ['Calm composure in deception', 'Swift tactical flexibility', 'Pragmatic poise'],
    limitationsOrContradictions: [
      'Selective emotional guarding makes genuine vulnerability rare',
      'Judges risks through hard-won skepticism toward idealistic promises',
    ],
    matchingExplanation:
      'Resonates with adaptable, balanced, emotionally composed realists who observe carefully and pivot effortlessly.',
    interestingConnectionCue:
      'Trained to manipulate rooms cleanly, yet becomes the Avengers’ quiet emotional glue behind the scenes.',
    reflectionQuestion:
      'Where does staying self-contained protect clarity—and with whom is it finally safe to lower your guard?',
    dimensionProfile: {
      adaptability: {
        score: 90,
        weight: 0.95,
        rationale: 'Pivots roles, alliances, and tactics smoothly under surprise danger.',
      },
      emotional_patterns: {
        score: 78,
        weight: 0.85,
        rationale: 'Cool, steady nerve even while bluffing hostile interrogators.',
      },
      cognitive_style: {
        score: 52,
        weight: 0.55,
        rationale: 'Grounded psychological realism over utopian theorizing.',
      },
      interpersonal_tendencies: {
        score: 48,
        weight: 0.7,
        rationale: 'Guarded broadly, yet fiercely loyal once inner circle trust forms.',
      },
      decision_making: {
        score: 64,
        weight: 0.7,
        rationale: 'Quick tactical calculation calibrated to live facts.',
      },
      social_orientation: {
        score: 48,
        weight: 0.5,
        rationale: 'Can work crowds strategically while remaining deeply private.',
      },
      motivation: {
        score: 70,
        weight: 0.6,
        rationale: 'Pragmatic task execution focused on repairing ethical debt.',
      },
      self_perception: {
        score: 64,
        weight: 0.65,
        rationale: 'Clear-eyed unsentimental realism about past mistakes and present choices.',
      },
    },
    evidenceRules: [
      'High Adaptability + Calm Realism + Balanced/Selective Interpersonal Boundaries',
    ],
    sourceNotes: 'Natasha Romanoff / Black Widow MCU & Marvel Comics characterization.',
  },
  {
    id: 'sup_wolverine',
    name: 'Wolverine (Logan)',
    category: 'superheroes',
    universe: 'Marvel / X-Men Universe',
    subRegion: 'Marvel',
    ...createCharacterImageMeta(
      'sup_wolverine',
      'Wolverine (Logan)',
      'superheroes',
      'amber-and-slate timberland horizon sliced cleanly by three metallic silver arcs',
    ),
    shortIntro:
      'A fiercely autonomous realist who favors concrete grit and solitary boundaries over polished theory.',
    personalityDescription:
      'Distrusts slick speeches and distant promises—moving steadily on blunt honesty, raw survivor instinct, and stubborn, unspoken protection for misfits he adopts.',
    dominantDimensions: ['social_orientation', 'cognitive_style'],
    secondaryDimensions: ['interpersonal_tendencies', 'decision_making'],
    behaviouralPatterns: [
      'Works quietly alone away from crowds and institutional hierarchy',
      'Responds bluntly in plain concrete language with zero diplomatic polish',
      'Shows care through direct protective action long after declaring he walks alone',
    ],
    coreValues: ['Autonomous dignity', 'Plain honesty', 'Fierce protection of underdogs'],
    strengths: ['Unhurried self-sufficiency', 'Refusal of fake consensus', 'Protective loyalty'],
    limitationsOrContradictions: [
      'Dismisses useful strategic collaboration until pushed to the brink',
      'Brusque exterior drives away people who misread distance for indifference',
    ],
    matchingExplanation:
      'Connects well with lower-pole, autonomous, concrete, solitary profiles who value self-reliance over crowd consensus.',
    interestingConnectionCue:
      'Growls constantly against mentoring anyone—then consistently puts himself between danger and every lost kid he meets.',
    reflectionQuestion:
      'When self-reliance keeps you fiercely independent, who have you quietly decided is worth letting through the gate?',
    dimensionProfile: {
      social_orientation: {
        score: 14,
        weight: 1.0,
        rationale: 'Actively avoids crowds and recharges in cabin or wilderness solitude.',
      },
      cognitive_style: {
        score: 26,
        weight: 0.85,
        rationale: 'Concrete, anti-abstract instincts anchored in physical reality.',
      },
      interpersonal_tendencies: {
        score: 28,
        weight: 0.85,
        rationale: 'Deep skepticism of authorities; firm personal walls until deeply earned.',
      },
      decision_making: {
        score: 30,
        weight: 0.8,
        rationale: 'Moves directly on gut instinct rather than committee blueprints.',
      },
      emotional_patterns: {
        score: 36,
        weight: 0.7,
        rationale: 'Blunt, visceral reactions softened around vulnerable dependents.',
      },
      motivation: {
        score: 48,
        weight: 0.55,
        rationale: 'Prefers present solitary pacing unless stirred to protect someone.',
      },
      adaptability: {
        score: 40,
        weight: 0.5,
        rationale: 'Creature of gruff habits who adjusts primarily through grit.',
      },
      self_perception: {
        score: 66,
        weight: 0.65,
        rationale: 'Rejects illusion or vanity; knows bluntly what he is and is not.',
      },
    },
    evidenceRules: [
      'Lower-Pole Autonomy across Social, Cognitive, Interpersonal & Decision scales',
    ],
    sourceNotes: 'Logan / Wolverine X-Men comics and Logan (2017) characterization.',
  },
]

export const SUPERHERO_CHARACTERS: CharacterProfile[] = [
  ...BASE_SUPERHERO_CHARACTERS,
  ...SUPERHERO_CHARACTERS_EXPANDED,
]
