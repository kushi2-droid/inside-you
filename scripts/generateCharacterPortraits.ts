import fs from 'node:fs'
import path from 'node:path'
import { ALL_CHARACTERS } from '../src/data/characterMirror/index.ts'
import type { CharacterCategory, CharacterProfile } from '../src/data/characterMirror/characterTypes.ts'

type BackdropStyle =
  | 'rays'
  | 'rings'
  | 'mandala'
  | 'grid'
  | 'hills'
  | 'hex'
  | 'aurora'
  | 'arch'
  | 'waves'

interface PortraitTheme {
  bgTop: string
  bgMid: string
  bgBot: string
  accent: string
  accentSoft: string
  skinTone: string
  garbPrimary: string
  garbSecondary: string
  backdrop: BackdropStyle
  silhouette: 'heroic' | 'royal' | 'hooded' | 'scholar' | 'classic' | 'warrior' | 'agile' | 'sage'
  emblem: (accent: string, soft: string, primary: string) => string
  headgear?: (accent: string, primary: string, hair: string) => string
}

const DEFAULT_HAIR = '#1b1d26'

const EMP = {
  chalkboardOrbit: (a: string, s: string) => `
    <circle cx="222" cy="86" r="24" fill="none" stroke="${a}" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"/>
    <ellipse cx="222" cy="86" rx="34" ry="12" transform="rotate(-24 222 86)" fill="none" stroke="${s}" stroke-width="1.3" opacity="0.65"/>
    <circle cx="222" cy="86" r="4" fill="${a}"/>
    <path d="M52 292 L82 292 M67 277 L67 307" stroke="${a}" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>`,
  crownConch: (a: string, s: string) => `
    <path d="M204 72 L216 96 L228 66 L240 96 L252 72 L248 106 L208 106 Z" fill="${a}" opacity="0.88"/>
    <circle cx="72" cy="86" r="18" fill="none" stroke="${s}" stroke-width="1.8" opacity="0.55"/>
    <path d="M72 72 L72 100 M58 86 L86 86" stroke="${a}" stroke-width="1.5" opacity="0.6"/>`,
  waterfallSpear: (a: string, s: string) => `
    <path d="M44 250 Q78 215 112 246 T180 242 T262 252" fill="none" stroke="${s}" stroke-width="2" opacity="0.5"/>
    <path d="M236 62 L236 220" stroke="${a}" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>
    <path d="M236 46 L228 68 L236 62 L244 68 Z" fill="${a}"/>`,
  risingFlame: (a: string, s: string) => `
    <path d="M234 52 C248 74 254 96 240 112 C230 124 216 112 222 92 C214 106 206 94 214 78 C222 64 234 52 234 52Z" fill="${a}" opacity="0.9"/>
    <circle cx="231" cy="94" r="24" fill="none" stroke="${s}" stroke-width="1.2" opacity="0.5"/>`,
  flightCompass: (a: string, s: string) => `
    <circle cx="232" cy="82" r="22" fill="none" stroke="${a}" stroke-width="1.6" opacity="0.8"/>
    <path d="M232 54 L232 110 M204 82 L260 82" stroke="${s}" stroke-width="1.1" opacity="0.5"/>
    <polygon points="232,64 237,82 232,96 227,82" fill="${a}" opacity="0.85"/>`,
  heartPulse: (a: string, s: string) => `
    <path d="M214 82 C214 70 229 66 234 78 C239 66 254 70 254 82 C254 96 234 110 234 110 C234 110 214 96 214 82Z" fill="${a}" opacity="0.85"/>
    <path d="M40 94 L66 94 L74 78 L84 108 L92 94 L118 94" fill="none" stroke="${s}" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>`,
  magnifierLens: (a: string, s: string) => `
    <circle cx="222" cy="84" r="22" fill="${s}" fill-opacity="0.12" stroke="${a}" stroke-width="2.6"/>
    <line x1="238" y1="100" x2="256" y2="118" stroke="${a}" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 76 Q80 70 98 84 Q78 90 56 76Z" fill="${a}" opacity="0.45"/>`,
  openBookQuill: (a: string, s: string) => `
    <path d="M198 78 Q218 70 232 82 Q246 70 266 78 L266 108 Q246 100 232 112 Q218 100 198 108 Z" fill="none" stroke="${a}" stroke-width="2"/>
    <path d="M232 82 L232 112" stroke="${s}" stroke-width="1.6"/>
    <path d="M56 108 L76 62 Q86 68 78 90 Z" fill="${a}" opacity="0.7"/>`,
  featherBench: (a: string, s: string) => `
    <path d="M216 108 C218 76 238 56 254 54 C248 78 232 98 216 108 Z" fill="${s}" opacity="0.9"/>
    <path d="M214 112 L252 56" stroke="${a}" stroke-width="1.6"/>
    <path d="M52 104 L96 104 M60 94 L88 94" stroke="${a}" stroke-width="2" opacity="0.45"/>`,
  boxingSteps: (a: string, s: string) => `
    <circle cx="232" cy="82" r="22" fill="none" stroke="${a}" stroke-width="2.4" opacity="0.85"/>
    <path d="M220 82 L244 82 M226 72 L238 72 M226 92 L238 92" stroke="${s}" stroke-width="2" stroke-linecap="round"/>
    <path d="M44 112 L62 112 L62 100 L80 100 L80 88 L98 88" fill="none" stroke="${a}" stroke-width="2.2" opacity="0.6"/>`,
  journalCamera: (a: string, s: string) => `
    <rect x="206" y="72" width="48" height="34" rx="6" fill="none" stroke="${a}" stroke-width="2"/>
    <circle cx="230" cy="89" r="9" fill="none" stroke="${s}" stroke-width="2"/>
    <circle cx="245" cy="79" r="2.2" fill="${a}"/>`,
  stageMask: (a: string, s: string) => `
    <path d="M206 72 Q226 64 246 72 Q248 98 226 108 Q204 98 206 72 Z" fill="none" stroke="${a}" stroke-width="2"/>
    <path d="M214 84 Q220 80 224 84 M230 84 Q236 80 240 84" stroke="${s}" stroke-width="1.8" fill="none"/>
    <path d="M218 96 Q226 102 234 96" stroke="${a}" stroke-width="1.8" fill="none"/>`,
  axeWolf: (a: string, s: string) => `
    <path d="M214 58 L246 116" stroke="${s}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M212 64 C228 58 240 66 238 80 L216 74 Z" fill="${a}" opacity="0.9"/>
    <circle cx="72" cy="84" r="18" fill="none" stroke="${s}" stroke-width="1.5" opacity="0.5"/>`,
  sealedLetter: (a: string, s: string) => `
    <rect x="204" y="70" width="52" height="36" rx="4" fill="none" stroke="${a}" stroke-width="2"/>
    <path d="M204 72 L230 92 L256 72" fill="none" stroke="${s}" stroke-width="1.8"/>
    <circle cx="230" cy="92" r="5" fill="${a}"/>`,
  whistleTurf: (a: string, s: string) => `
    <rect x="204" y="68" width="52" height="38" rx="4" fill="none" stroke="${a}" stroke-width="1.6" opacity="0.8"/>
    <line x1="230" y1="68" x2="230" y2="106" stroke="${s}" stroke-width="1.4" stroke-dasharray="3 2"/>
    <circle cx="230" cy="87" r="7" fill="none" stroke="${a}" stroke-width="1.5"/>`,
  trainWindow: (a: string, s: string) => `
    <path d="M46 90 Q150 55 256 88" fill="none" stroke="${s}" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.55"/>
    <circle cx="232" cy="82" r="18" fill="none" stroke="${a}" stroke-width="2"/>
    <circle cx="232" cy="82" r="6" fill="${a}" opacity="0.85"/>`,
  compassClock: (a: string, s: string) => `
    <circle cx="230" cy="84" r="22" fill="none" stroke="${a}" stroke-width="2"/>
    <path d="M230 70 L230 84 L240 90" stroke="${s}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <line x1="210" y1="64" x2="250" y2="64" stroke="${a}" stroke-width="1.2" opacity="0.6"/>`,
  jetPropeller: (a: string, s: string) => `
    <path d="M204 88 L234 78 L258 64 L242 86 L252 104 L230 90 Z" fill="${a}" opacity="0.88"/>
    <path d="M50 102 Q90 88 128 96" fill="none" stroke="${s}" stroke-width="1.8" opacity="0.6"/>`,
  rainFilm: (a: string, s: string) => `
    <rect x="208" y="66" width="44" height="44" rx="5" fill="none" stroke="${a}" stroke-width="1.8"/>
    <line x1="220" y1="66" x2="220" y2="110" stroke="${s}" stroke-width="1.2" opacity="0.6"/>
    <line x1="240" y1="66" x2="240" y2="110" stroke="${s}" stroke-width="1.2" opacity="0.6"/>
    <circle cx="72" cy="82" r="3" fill="${a}"/><circle cx="88" cy="96" r="2.2" fill="${s}"/>`,
  paperLantern: (a: string, s: string) => `
    <ellipse cx="232" cy="84" rx="18" ry="24" fill="${a}" fill-opacity="0.22" stroke="${a}" stroke-width="2"/>
    <line x1="216" y1="74" x2="248" y2="74" stroke="${s}" stroke-width="1.2"/>
    <line x1="216" y1="94" x2="248" y2="94" stroke="${s}" stroke-width="1.2"/>
    <line x1="232" y1="54" x2="232" y2="60" stroke="${a}" stroke-width="2"/>`,
  yinYangStaff: (a: string, s: string) => `
    <circle cx="230" cy="84" r="21" fill="none" stroke="${a}" stroke-width="2.2"/>
    <path d="M230 63 A10.5 10.5 0 0 1 230 84 A10.5 10.5 0 0 0 230 105 A21 21 0 0 1 230 63 Z" fill="${a}" opacity="0.82"/>
    <circle cx="230" cy="73.5" r="3.2" fill="${s}"/>
    <circle cx="230" cy="94.5" r="3.2" fill="${a}"/>`,
  balloonHouse: (a: string, s: string) => `
    <circle cx="222" cy="70" r="10" fill="${a}" opacity="0.88"/>
    <circle cx="238" cy="66" r="11" fill="${s}" opacity="0.85"/>
    <circle cx="231" cy="80" r="9" fill="#fbbf24" opacity="0.88"/>
    <path d="M222 80 L230 108 M238 77 L230 108" stroke="${s}" stroke-width="1.3"/>
    <polygon points="222,108 238,108 238,120 222,120" fill="${a}" opacity="0.7"/>`,
  scalesJustice: (a: string, s: string) => `
    <line x1="230" y1="58" x2="230" y2="108" stroke="${a}" stroke-width="2.2"/>
    <line x1="204" y1="68" x2="256" y2="68" stroke="${s}" stroke-width="2"/>
    <path d="M204 68 L196 88 L212 88 Z M256 68 L248 88 L264 88 Z" fill="none" stroke="${a}" stroke-width="1.5"/>`,
  ribbonTea: (a: string, s: string) => `
    <path d="M206 94 C216 74 244 74 254 94" fill="none" stroke="${a}" stroke-width="2"/>
    <circle cx="230" cy="72" r="12" fill="none" stroke="${s}" stroke-width="1.5" stroke-dasharray="3 2"/>
    <path d="M214 102 Q230 112 246 102" fill="none" stroke="${a}" stroke-width="1.8"/>`,
  bowMockingjay: (a: string, s: string) => `
    <path d="M216 56 C246 70 246 98 216 112" fill="none" stroke="${a}" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="216" y1="56" x2="216" y2="112" stroke="${s}" stroke-width="1.2"/>
    <line x1="202" y1="84" x2="252" y2="84" stroke="${s}" stroke-width="2"/>
    <polygon points="252,84 244,80 246,84 244,88" fill="${a}"/>`,
  riverPumpWave: (a: string, s: string) => `
    <circle cx="230" cy="82" r="20" fill="none" stroke="${a}" stroke-width="2"/>
    <path d="M216 82 L244 82 M230 68 L230 96 M220 72 L240 92" stroke="${s}" stroke-width="1.5"/>
    <path d="M44 104 Q72 94 100 104" fill="none" stroke="${a}" stroke-width="2" opacity="0.6"/>`,
  webCrest: (a: string, s: string) => `
    <polygon points="230,60 250,74 244,104 216,104 210,74" fill="none" stroke="${a}" stroke-width="1.8"/>
    <path d="M230 60 L230 104 M210 74 L244 104 M250 74 L216 104" stroke="${s}" stroke-width="1.1" opacity="0.65"/>`,
  arcCore: (a: string, s: string) => `
    <circle cx="230" cy="84" r="22" fill="none" stroke="${a}" stroke-width="2.4"/>
    <polygon points="230,72 241,94 219,94" fill="none" stroke="${s}" stroke-width="2.2"/>
    <circle cx="230" cy="85" r="5" fill="${s}"/>`,
  starShield: (a: string, s: string) => `
    <circle cx="230" cy="84" r="23" fill="none" stroke="${a}" stroke-width="2.5"/>
    <circle cx="230" cy="84" r="15" fill="none" stroke="${s}" stroke-width="2"/>
    <polygon points="230,73 233,81 241,81 235,86 237,94 230,89 223,94 225,86 219,81 227,81" fill="${s}"/>`,
  batEmblem: (a: string, s: string) => `
    <path d="M198 82 Q212 66 224 78 L230 64 L236 78 Q248 66 262 82 Q246 92 230 102 Q214 92 198 82 Z" fill="${a}" opacity="0.9"/>
    <circle cx="230" cy="84" r="28" fill="none" stroke="${s}" stroke-width="1.2" opacity="0.45"/>`,
  solarCrest: (a: string, s: string) => `
    <polygon points="212,68 248,68 256,82 230,108 204,82" fill="none" stroke="${a}" stroke-width="2.4"/>
    <path d="M214 82 C226 74 238 92 246 80" fill="none" stroke="${s}" stroke-width="2.6" stroke-linecap="round"/>`,
  mysticEye: (a: string, s: string) => `
    <circle cx="230" cy="84" r="24" fill="none" stroke="${a}" stroke-width="1.6" stroke-dasharray="4 3"/>
    <rect x="213" y="67" width="34" height="34" transform="rotate(45 230 84)" fill="none" stroke="${s}" stroke-width="1.4"/>
    <path d="M214 84 Q230 72 246 84 Q230 96 214 84 Z" fill="none" stroke="${a}" stroke-width="2"/>`,
  pantherClaw: (a: string, s: string) => `
    <path d="M216 64 L222 104 M230 60 L234 108 M244 64 L246 104" stroke="${s}" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="212,110 230,118 248,110" fill="none" stroke="${a}" stroke-width="1.8"/>`,
  amazonStar: (a: string, s: string) => `
    <path d="M204 72 L222 72 L230 96 L238 72 L256 72 L238 106 L222 106 Z" fill="none" stroke="${a}" stroke-width="2.2"/>
    <circle cx="230" cy="64" r="5" fill="${s}"/>`,
  lightningBolt: (a: string, s: string) => `
    <circle cx="230" cy="84" r="22" fill="none" stroke="${a}" stroke-width="2"/>
    <polygon points="234,62 218,86 229,86 224,108 243,82 232,82" fill="${s}"/>`,
  sonicRadar: (a: string, s: string) => `
    <circle cx="230" cy="84" r="8" fill="${a}" opacity="0.9"/>
    <circle cx="230" cy="84" r="16" fill="none" stroke="${s}" stroke-width="1.5" stroke-dasharray="3 2"/>
    <circle cx="230" cy="84" r="25" fill="none" stroke="${a}" stroke-width="1.2" opacity="0.65"/>`,
  hourglassMark: (a: string, s: string) => `
    <polygon points="212,62 248,62 230,84" fill="${a}" opacity="0.88"/>
    <polygon points="212,106 248,106 230,84" fill="${s}" opacity="0.85"/>`,
  clawsThree: (a: string, s: string) => `
    <path d="M212 62 C222 80 222 96 218 112 M228 58 C236 78 236 96 232 114 M244 62 C250 80 250 96 246 112" fill="none" stroke="${s}" stroke-width="2.8" stroke-linecap="round"/>
    <circle cx="230" cy="86" r="24" fill="none" stroke="${a}" stroke-width="1" opacity="0.5"/>`,
  chaosHex: (a: string, s: string) => `
    <path d="M208 66 L216 96 L224 72 L230 90 L236 72 L244 96 L252 66" fill="none" stroke="${a}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="230" cy="84" r="26" fill="none" stroke="${s}" stroke-width="1.2" opacity="0.5"/>`,
  atomGamma: (a: string, s: string) => `
    <ellipse cx="230" cy="84" rx="26" ry="10" transform="rotate(30 230 84)" fill="none" stroke="${a}" stroke-width="1.6"/>
    <ellipse cx="230" cy="84" rx="26" ry="10" transform="rotate(-30 230 84)" fill="none" stroke="${s}" stroke-width="1.6"/>
    <circle cx="230" cy="84" r="5" fill="${a}"/>`,
  mjolnirHammer: (a: string, s: string) => `
    <rect x="210" y="64" width="40" height="22" rx="4" fill="none" stroke="${a}" stroke-width="2.4"/>
    <line x1="230" y1="86" x2="230" y2="112" stroke="${s}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M214 54 L224 62 M246 54 L236 62" stroke="${s}" stroke-width="1.5"/>`,
  scepterHorns: (a: string, s: string) => `
    <path d="M214 60 Q208 82 230 92 Q252 82 246 60" fill="none" stroke="${a}" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="230,72 236,84 230,96 224,84" fill="${s}"/>`,
  bullsEyeBow: (a: string, s: string) => `
    <circle cx="230" cy="84" r="22" fill="none" stroke="${a}" stroke-width="2"/>
    <circle cx="230" cy="84" r="12" fill="none" stroke="${s}" stroke-width="1.8"/>
    <circle cx="230" cy="84" r="4" fill="${a}"/>`,
  starLightning: (a: string, s: string) => `
    <polygon points="210,70 250,70 238,108 220,108" fill="none" stroke="${a}" stroke-width="2"/>
    <polygon points="234,64 222,86 232,86 228,104 242,82 233,82" fill="${s}"/>`,
  cloudVortex: (a: string, s: string) => `
    <path d="M206 88 Q216 68 232 76 Q248 68 256 88 Z" fill="none" stroke="${s}" stroke-width="2"/>
    <path d="M212 98 Q230 108 248 96 M218 106 Q230 112 242 106" fill="none" stroke="${a}" stroke-width="1.8"/>`,
  wingChevron: (a: string, s: string) => `
    <path d="M198 72 L230 96 L262 72 L248 92 L230 108 L212 92 Z" fill="${a}" opacity="0.9"/>
    <path d="M210 64 L230 82 L250 64" fill="none" stroke="${s}" stroke-width="1.6"/>`,
  powerRing: (a: string, s: string) => `
    <rect x="212" y="66" width="36" height="6" rx="2" fill="${a}"/>
    <rect x="212" y="96" width="36" height="6" rx="2" fill="${a}"/>
    <circle cx="230" cy="84" r="11" fill="none" stroke="${s}" stroke-width="2.6"/>`,
  tridentMark: (a: string, s: string) => `
    <line x1="230" y1="54" x2="230" y2="112" stroke="${a}" stroke-width="2.4"/>
    <path d="M214 66 L214 82 Q230 92 246 82 L246 66" fill="none" stroke="${s}" stroke-width="2.4" stroke-linecap="round"/>`,
  martianCross: (a: string, s: string) => `
    <circle cx="230" cy="84" r="21" fill="none" stroke="${a}" stroke-width="2"/>
    <path d="M210 74 L250 94 M250 74 L210 94" stroke="${s}" stroke-width="2.2" stroke-linecap="round"/>`,
  networkOwl: (a: string, s: string) => `
    <rect x="206" y="66" width="48" height="36" rx="6" fill="none" stroke="${a}" stroke-width="1.8"/>
    <circle cx="220" cy="84" r="6" fill="none" stroke="${s}" stroke-width="2"/>
    <circle cx="240" cy="84" r="6" fill="none" stroke="${s}" stroke-width="2"/>
    <line x1="226" y1="84" x2="234" y2="84" stroke="${a}" stroke-width="1.8"/>`,
  invincibleMark: (a: string, s: string) => `
    <circle cx="230" cy="84" r="22" fill="${a}" fill-opacity="0.18" stroke="${a}" stroke-width="2.4"/>
    <path d="M218 74 L230 96 L242 74" fill="none" stroke="${s}" stroke-width="2.8" stroke-linecap="round"/>`,
  stoneHandCrescent: (a: string, s: string) => `
    <circle cx="230" cy="84" r="21" fill="none" stroke="${a}" stroke-width="2.2"/>
    <path d="M220 70 C216 90 226 102 242 98 C230 94 226 84 230 70 Z" fill="${s}"/>`,
  flutePeacock: (a: string, s: string) => `
    <line x1="200" y1="98" x2="258" y2="72" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="234" cy="64" rx="10" ry="14" fill="none" stroke="${s}" stroke-width="1.8"/>
    <circle cx="234" cy="64" r="4" fill="${a}"/>`,
  gandivaBow: (a: string, s: string) => `
    <path d="M214 54 C248 68 248 100 214 114" fill="none" stroke="${a}" stroke-width="2.6"/>
    <line x1="214" y1="54" x2="214" y2="114" stroke="${s}" stroke-width="1.2"/>
    <line x1="202" y1="84" x2="254" y2="84" stroke="${a}" stroke-width="2"/>`,
  radiantSolarKavach: (a: string, s: string) => `
    <circle cx="230" cy="84" r="14" fill="${a}" opacity="0.88"/>
    <circle cx="230" cy="84" r="24" fill="none" stroke="${s}" stroke-width="1.6" stroke-dasharray="3 4"/>`,
  ramaKodanda: (a: string, s: string) => `
    <path d="M222 52 C250 68 250 100 222 116" fill="none" stroke="${a}" stroke-width="2.8"/>
    <path d="M204 70 Q230 60 256 70" fill="none" stroke="${s}" stroke-width="1.4" opacity="0.7"/>`,
  sunriseGada: (a: string, s: string) => `
    <circle cx="230" cy="70" r="12" fill="none" stroke="${a}" stroke-width="2.4"/>
    <line x1="230" y1="82" x2="230" y2="114" stroke="${s}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M204 68 Q230 48 256 68" fill="none" stroke="${s}" stroke-width="1.5" opacity="0.6"/>`,
  oceanVow: (a: string, s: string) => `
    <circle cx="230" cy="84" r="22" fill="none" stroke="${a}" stroke-width="1.8"/>
    <path d="M208 92 Q220 82 232 92 T256 92" fill="none" stroke="${s}" stroke-width="2"/>
    <line x1="230" y1="58" x2="230" y2="110" stroke="${a}" stroke-width="1.4" opacity="0.5"/>`,
  dharmaWheel: (a: string, s: string) => `
    <circle cx="230" cy="84" r="21" fill="none" stroke="${a}" stroke-width="2.2"/>
    <path d="M230 63 L230 105 M209 84 L251 84 M215 69 L245 99 M245 69 L215 99" stroke="${s}" stroke-width="1.4"/>`,
  sacredFlameLotus: (a: string, s: string) => `
    <path d="M230 56 C244 74 246 92 230 104 C214 92 216 74 230 56 Z" fill="${a}" opacity="0.88"/>
    <path d="M210 100 Q230 112 250 100" fill="none" stroke="${s}" stroke-width="2"/>`,
  manuscriptLamp: (a: string, s: string) => `
    <path d="M212 96 L248 96 L242 108 L218 108 Z" fill="none" stroke="${a}" stroke-width="2"/>
    <path d="M230 68 C236 78 236 88 230 94 C224 88 224 78 230 68 Z" fill="${s}"/>`,
  braidedCord: (a: string, s: string) => `
    <path d="M212 66 Q230 82 248 66 M212 82 Q230 98 248 82 M212 98 Q230 114 248 98" fill="none" stroke="${a}" stroke-width="2"/>
    <circle cx="230" cy="84" r="24" fill="none" stroke="${s}" stroke-width="1.2" opacity="0.45"/>`,
  shadowShieldBow: (a: string, s: string) => `
    <circle cx="230" cy="84" r="20" fill="none" stroke="${a}" stroke-width="2.2"/>
    <path d="M214 68 L246 100 M216 102 L248 66" stroke="${s}" stroke-width="2.2" stroke-linecap="round"/>`,
  veenaCrown: (a: string, s: string) => `
    <path d="M210 72 L220 98 L230 66 L240 98 L250 72" fill="none" stroke="${a}" stroke-width="2.2"/>
    <circle cx="230" cy="108" r="7" fill="none" stroke="${s}" stroke-width="1.8"/>`,
  chakraDisc: (a: string, s: string) => `
    <circle cx="230" cy="84" r="21" fill="none" stroke="${a}" stroke-width="2.2" stroke-dasharray="6 3"/>
    <circle cx="230" cy="84" r="9" fill="none" stroke="${s}" stroke-width="2"/>
    <circle cx="230" cy="84" r="3" fill="${a}"/>`,
  crescentMoonMace: (a: string, s: string) => `
    <path d="M222 64 C210 76 212 98 230 106 C220 96 220 76 228 66 Z" fill="${s}"/>
    <circle cx="242" cy="84" r="10" fill="none" stroke="${a}" stroke-width="2"/>`,
  twinBladeSun: (a: string, s: string) => `
    <path d="M214 106 L246 62 M246 106 L214 62" stroke="${a}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="230" cy="84" r="8" fill="${s}" opacity="0.85"/>`,
  starAstrolabe: (a: string, s: string) => `
    <circle cx="230" cy="84" r="22" fill="none" stroke="${a}" stroke-width="1.6"/>
    <ellipse cx="230" cy="84" rx="22" ry="9" fill="none" stroke="${s}" stroke-width="1.4"/>
    <circle cx="230" cy="84" r="3.5" fill="${a}"/>`,
  lotusGrain: (a: string, s: string) => `
    <path d="M230 60 C240 76 240 96 230 106 C220 96 220 76 230 60 Z" fill="none" stroke="${a}" stroke-width="2"/>
    <path d="M214 78 C222 84 226 98 230 106 C214 98 208 86 214 78 Z M246 78 C238 84 234 98 230 106 C246 98 252 86 246 78 Z" fill="none" stroke="${s}" stroke-width="1.8"/>`,
  padukaThrone: (a: string, s: string) => `
    <path d="M210 72 L250 72 L244 104 L216 104 Z" fill="none" stroke="${a}" stroke-width="2"/>
    <ellipse cx="224" cy="90" rx="5" ry="9" fill="${s}" opacity="0.8"/>
    <ellipse cx="236" cy="90" rx="5" ry="9" fill="${s}" opacity="0.8"/>`,
  dividingSeaLamp: (a: string, s: string) => `
    <path d="M204 96 Q230 76 256 96" fill="none" stroke="${s}" stroke-width="2"/>
    <circle cx="230" cy="70" r="8" fill="${a}" opacity="0.85"/>`,
  ivoryDice: (a: string, s: string) => `
    <rect x="212" y="68" width="36" height="32" rx="5" fill="none" stroke="${a}" stroke-width="2.2"/>
    <circle cx="222" cy="78" r="2.6" fill="${s}"/>
    <circle cx="230" cy="84" r="2.6" fill="${s}"/>
    <circle cx="238" cy="90" r="2.6" fill="${s}"/>`,
  clayTargetBow: (a: string, s: string) => `
    <circle cx="230" cy="84" r="20" fill="none" stroke="${a}" stroke-width="1.8" stroke-dasharray="4 2"/>
    <line x1="208" y1="84" x2="252" y2="84" stroke="${s}" stroke-width="2"/>
    <polygon points="252,84 244,80 246,84 244,88" fill="${a}"/>`,
  mountainAxe: (a: string, s: string) => `
    <line x1="214" y1="112" x2="246" y2="58" stroke="${s}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M228 66 C244 60 254 70 250 86 L232 80 Z" fill="${a}" opacity="0.9"/>`,
  stillWindowMoon: (a: string, s: string) => `
    <path d="M214 106 L214 78 A16 16 0 0 1 246 78 L246 106 Z" fill="none" stroke="${a}" stroke-width="2"/>
    <circle cx="230" cy="78" r="6" fill="${s}" opacity="0.8"/>`,
  forestBasket: (a: string, s: string) => `
    <path d="M210 86 L250 86 L242 106 L218 106 Z" fill="none" stroke="${a}" stroke-width="2"/>
    <circle cx="224" cy="78" r="5" fill="${s}"/>
    <circle cx="236" cy="78" r="5" fill="${a}"/>`,
  mountainSleep: (a: string, s: string) => `
    <polygon points="204,106 230,64 256,106" fill="none" stroke="${a}" stroke-width="2.2"/>
    <line x1="204" y1="96" x2="256" y2="96" stroke="${s}" stroke-width="1.5"/>`,
  linenBlindfoldBand: (a: string, s: string) => `
    <path d="M204 78 Q230 70 256 78 L254 90 Q230 82 206 90 Z" fill="${s}" opacity="0.88"/>
    <circle cx="230" cy="84" r="24" fill="none" stroke="${a}" stroke-width="1.3" opacity="0.5"/>`,
}

const HEAD = {
  glasses: (a: string) => `
    <circle cx="136" cy="184" r="10" fill="none" stroke="${a}" stroke-width="2.2"/>
    <circle cx="164" cy="184" r="10" fill="none" stroke="${a}" stroke-width="2.2"/>
    <line x1="146" y1="184" x2="154" y2="184" stroke="${a}" stroke-width="2"/>`,
  cowlMask: (a: string, p: string) => `
    <path d="M122 178 Q122 146 150 144 Q178 146 178 178 L178 206 Q150 198 122 206 Z" fill="${p}" opacity="0.96"/>
    <path d="M123 156 L120 128 L134 148 M177 156 L180 128 L166 148" fill="${p}"/>
    <path d="M133 182 L145 185 M167 182 L155 185" stroke="${a}" stroke-width="2.6" stroke-linecap="round"/>`,
  ironHelmet: (a: string, p: string) => `
    <path d="M124 180 Q124 144 150 142 Q176 144 176 180 L170 208 Q150 216 130 208 Z" fill="${p}"/>
    <path d="M132 162 L168 162 L164 196 L150 204 L136 196 Z" fill="${a}" opacity="0.88"/>
    <line x1="134" y1="180" x2="145" y2="182" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="166" y1="180" x2="155" y2="182" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>`,
  deerstalker: (a: string, p: string) => `
    <path d="M114 166 Q150 140 186 166 Q168 158 150 158 Q132 158 114 166 Z" fill="${p}"/>
    <path d="M124 158 Q150 132 176 158 Z" fill="${a}" opacity="0.85"/>`,
  crown: (a: string, s: string) => `
    <path d="M122 154 L130 134 L142 150 L150 128 L158 150 L170 134 L178 154 Z" fill="${a}"/>
    <circle cx="150" cy="144" r="3" fill="${s}"/>`,
  mukutPeacock: (a: string, s: string) => `
    <path d="M126 156 L136 136 L150 124 L164 136 L174 156 Z" fill="${a}"/>
    <ellipse cx="164" cy="118" rx="9" ry="13" transform="rotate(18 164 118)" fill="#0ea5e9" stroke="${s}" stroke-width="1.5"/>
    <circle cx="164" cy="118" r="3.5" fill="#1e1b4b"/>`,
  blindfold: (_a: string, s: string) => `
    <rect x="122" y="176" width="56" height="14" rx="4" fill="${s}" opacity="0.95"/>`,
  hood: (_a: string, p: string) => `
    <path d="M110 218 Q112 142 150 138 Q188 142 190 218 Z" fill="${p}" opacity="0.5"/>`,
  headbandTiara: (a: string, s: string) => `
    <path d="M124 162 L150 150 L176 162 L176 170 L150 160 L124 170 Z" fill="${a}"/>
    <polygon points="150,152 154,159 150,165 146,159" fill="${s}"/>`,
  crimsonMask: (a: string, p: string) => `
    <path d="M123 176 Q123 144 150 144 Q177 144 177 176 L174 196 Q150 190 126 196 Z" fill="${p}"/>
    <path d="M128 152 L126 138 M172 152 L174 138" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
    <path d="M133 180 L144 182 M167 180 L156 182" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`,
  spiderMask: (a: string, p: string) => `
    <path d="M123 180 Q123 144 150 144 Q177 144 177 180 Q177 212 150 218 Q123 212 123 180 Z" fill="${p}"/>
    <path d="M130 176 Q142 178 144 188 Q134 188 130 176 Z M170 176 Q158 178 156 188 Q166 188 170 176 Z" fill="#f8fafc" stroke="${a}" stroke-width="1.6"/>`,
  dominoMask: (a: string, p: string) => `
    <path d="M125 178 L146 182 L150 179 L154 182 L175 178 L173 190 L153 188 L147 188 L127 190 Z" fill="${p}" stroke="${a}" stroke-width="1"/>
    <path d="M133 183 L143 184 M167 183 L157 184" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>`,
  pantherMask: (a: string, p: string) => `
    <path d="M122 182 Q122 144 150 144 Q178 144 178 182 Q176 214 150 218 Q124 214 122 182 Z" fill="${p}"/>
    <path d="M126 154 L125 138 L136 149 M174 154 L175 138 L164 149" fill="${p}"/>
    <path d="M132 182 L144 184 M168 182 L156 184" stroke="${a}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M132 198 L150 205 L168 198" fill="none" stroke="${a}" stroke-width="1.5"/>`,
  hornedCrown: (a: string) => `
    <path d="M128 160 C114 132 124 110 136 112 C130 130 134 148 142 158" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round"/>
    <path d="M172 160 C186 132 176 110 164 112 C170 130 166 148 158 158" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round"/>
    <rect x="132" y="156" width="36" height="8" rx="2" fill="${a}"/>`,
  wingedHelm: (a: string, s: string) => `
    <path d="M122 166 Q124 142 150 140 Q176 142 178 166 Z" fill="${a}"/>
    <path d="M122 162 L106 140 L118 152 L110 130 L126 150 M178 162 L194 140 L182 152 L190 130 L174 150" fill="${s}"/>`,
}

const PORTRAIT_THEMES: Record<string, PortraitTheme> = {
  // === MOVIES (26) ===
  mov_rancho: {
    bgTop: '#0f172a',
    bgMid: '#1e3a5f',
    bgBot: '#09111e',
    accent: '#38bdf8',
    accentSoft: '#bae6fd',
    skinTone: '#d4a17a',
    garbPrimary: '#e2e8f0',
    garbSecondary: '#0284c7',
    backdrop: 'grid',
    silhouette: 'scholar',
    emblem: EMP.chalkboardOrbit,
    headgear: (a) => HEAD.glasses(a),
  },
  mov_amarendra_bahubali: {
    bgTop: '#2c1810',
    bgMid: '#5b2113',
    bgBot: '#1b0d09',
    accent: '#f59e0b',
    accentSoft: '#fde68a',
    skinTone: '#c68a5c',
    garbPrimary: '#7c2d12',
    garbSecondary: '#f59e0b',
    backdrop: 'rays',
    silhouette: 'royal',
    emblem: EMP.crownConch,
    headgear: (a, _p) => HEAD.crown(a, '#fde68a'),
  },
  mov_mahendra_bahubali: {
    bgTop: '#082f49',
    bgMid: '#0e7490',
    bgBot: '#0a192f',
    accent: '#22d3ee',
    accentSoft: '#cffafe',
    skinTone: '#c68a5c',
    garbPrimary: '#164e63',
    garbSecondary: '#f59e0b',
    backdrop: 'waves' as BackdropStyle,
    silhouette: 'heroic',
    emblem: EMP.waterfallSpear,
  },
  mov_sitarama_raju: {
    bgTop: '#2b120c',
    bgMid: '#7f1d1d',
    bgBot: '#180907',
    accent: '#fb923c',
    accentSoft: '#fed7aa',
    skinTone: '#b87b52',
    garbPrimary: '#3f2e21',
    garbSecondary: '#ea580c',
    backdrop: 'rays',
    silhouette: 'warrior',
    emblem: EMP.risingFlame,
  },
  mov_rani_mehra: {
    bgTop: '#3b0764',
    bgMid: '#6b21a8',
    bgBot: '#1e0634',
    accent: '#f472b6',
    accentSoft: '#fbcfe8',
    skinTone: '#d9a480',
    garbPrimary: '#a21caf',
    garbSecondary: '#f472b6',
    backdrop: 'rings',
    silhouette: 'classic',
    emblem: EMP.flightCompass,
  },
  mov_munna_bhai: {
    bgTop: '#451a03',
    bgMid: '#92400e',
    bgBot: '#291002',
    accent: '#fbbf24',
    accentSoft: '#fef08a',
    skinTone: '#cc8f63',
    garbPrimary: '#ea580c',
    garbSecondary: '#fde047',
    backdrop: 'rays',
    silhouette: 'classic',
    emblem: EMP.heartPulse,
  },
  mov_sherlock_holmes: {
    bgTop: '#0f172a',
    bgMid: '#1e293b',
    bgBot: '#090d16',
    accent: '#cbd5e1',
    accentSoft: '#94a3b8',
    skinTone: '#e8c4b0',
    garbPrimary: '#1e293b',
    garbSecondary: '#64748b',
    backdrop: 'arch',
    silhouette: 'scholar',
    emblem: EMP.magnifierLens,
    headgear: (a) => HEAD.deerstalker(a, '#334155'),
  },
  mov_hermione_granger: {
    bgTop: '#2e1029',
    bgMid: '#581c3a',
    bgBot: '#1b0917',
    accent: '#f59e0b',
    accentSoft: '#fde68a',
    skinTone: '#e8c2ab',
    garbPrimary: '#3f1d28',
    garbSecondary: '#b45309',
    backdrop: 'arch',
    silhouette: 'scholar',
    emblem: EMP.openBookQuill,
  },
  mov_forrest_gump: {
    bgTop: '#1c2b21',
    bgMid: '#365314',
    bgBot: '#141e16',
    accent: '#facc15',
    accentSoft: '#fef9c3',
    skinTone: '#e6beaa',
    garbPrimary: '#d6d3d1',
    garbSecondary: '#2563eb',
    backdrop: 'hills',
    silhouette: 'classic',
    emblem: EMP.featherBench,
  },
  mov_rocky_balboa: {
    bgTop: '#18181b',
    bgMid: '#3f3f46',
    bgBot: '#09090b',
    accent: '#ef4444',
    accentSoft: '#fecaca',
    skinTone: '#d9a48a',
    garbPrimary: '#27272a',
    garbSecondary: '#dc2626',
    backdrop: 'arch',
    silhouette: 'warrior',
    emblem: EMP.boxingSteps,
  },
  mov_naina_talwar: {
    bgTop: '#064e3b',
    bgMid: '#0f766e',
    bgBot: '#042f2e',
    accent: '#5eead4',
    accentSoft: '#ccfbf1',
    skinTone: '#d8a37f',
    garbPrimary: '#134e4a',
    garbSecondary: '#2dd4bf',
    backdrop: 'hills',
    silhouette: 'scholar',
    emblem: EMP.journalCamera,
    headgear: (a) => HEAD.glasses(a),
  },
  mov_ved_vardhan: {
    bgTop: '#1e1b4b',
    bgMid: '#4338ca',
    bgBot: '#0f0d2b',
    accent: '#c084fc',
    accentSoft: '#e9d5ff',
    skinTone: '#d29c76',
    garbPrimary: '#312e81',
    garbSecondary: '#818cf8',
    backdrop: 'rings',
    silhouette: 'classic',
    emblem: EMP.stageMask,
  },
  mov_komaram_bheem: {
    bgTop: '#052e16',
    bgMid: '#166534',
    bgBot: '#021c0d',
    accent: '#4ade80',
    accentSoft: '#bbf7d0',
    skinTone: '#be8359',
    garbPrimary: '#3f2e21',
    garbSecondary: '#15803d',
    backdrop: 'hills',
    silhouette: 'warrior',
    emblem: EMP.axeWolf,
  },
  mov_sita_mahalakshmi: {
    bgTop: '#4c0519',
    bgMid: '#881337',
    bgBot: '#29030f',
    accent: '#fbbf24',
    accentSoft: '#fef08a',
    skinTone: '#dcad8c',
    garbPrimary: '#9f1239',
    garbSecondary: '#fcd34d',
    backdrop: 'arch',
    silhouette: 'royal',
    emblem: EMP.sealedLetter,
  },
  mov_kabir_khan: {
    bgTop: '#042f2e',
    bgMid: '#1e3a8a',
    bgBot: '#09152b',
    accent: '#60a5fa',
    accentSoft: '#dbeafe',
    skinTone: '#cf9873',
    garbPrimary: '#1e293b',
    garbSecondary: '#3b82f6',
    backdrop: 'grid',
    silhouette: 'warrior',
    emblem: EMP.whistleTurf,
  },
  mov_geet_dhillon: {
    bgTop: '#701a75',
    bgMid: '#be185d',
    bgBot: '#3b0740',
    accent: '#fde047',
    accentSoft: '#fef9c3',
    skinTone: '#dfa986',
    garbPrimary: '#db2777',
    garbSecondary: '#facc15',
    backdrop: 'rays',
    silhouette: 'agile',
    emblem: EMP.trainWindow,
  },
  mov_piku_banerjee: {
    bgTop: '#312e2a',
    bgMid: '#78350f',
    bgBot: '#1c1917',
    accent: '#fb923c',
    accentSoft: '#ffedd5',
    skinTone: '#d39c78',
    garbPrimary: '#57534e',
    garbSecondary: '#f97316',
    backdrop: 'grid',
    silhouette: 'classic',
    emblem: EMP.compassClock,
  },
  mov_nedumaaran: {
    bgTop: '#172554',
    bgMid: '#1d4ed8',
    bgBot: '#0c1638',
    accent: '#f59e0b',
    accentSoft: '#fef3c7',
    skinTone: '#c38860',
    garbPrimary: '#1e3a8a',
    garbSecondary: '#fbbf24',
    backdrop: 'rays',
    silhouette: 'heroic',
    emblem: EMP.jetPropeller,
  },
  mov_george_kutty: {
    bgTop: '#14221d',
    bgMid: '#1f3d32',
    bgBot: '#0b1410',
    accent: '#a3e635',
    accentSoft: '#ecfccb',
    skinTone: '#c48d65',
    garbPrimary: '#365314',
    garbSecondary: '#84cc16',
    backdrop: 'grid',
    silhouette: 'classic',
    emblem: EMP.rainFilm,
  },
  mov_chihiro: {
    bgTop: '#0f293a',
    bgMid: '#0e7490',
    bgBot: '#081a26',
    accent: '#fda4af',
    accentSoft: '#ffe4e6',
    skinTone: '#f1d4c3',
    garbPrimary: '#e11d48',
    garbSecondary: '#fbcfe8',
    backdrop: 'aurora',
    silhouette: 'agile',
    emblem: EMP.paperLantern,
  },
  mov_po: {
    bgTop: '#431407',
    bgMid: '#b45309',
    bgBot: '#290c04',
    accent: '#fbbf24',
    accentSoft: '#fef3c7',
    skinTone: '#f1f5f9',
    garbPrimary: '#1e293b',
    garbSecondary: '#f59e0b',
    backdrop: 'mandala',
    silhouette: 'warrior',
    emblem: EMP.yinYangStaff,
  },
  mov_carl_fredricksen: {
    bgTop: '#1e293b',
    bgMid: '#0369a1',
    bgBot: '#0f172a',
    accent: '#f43f5e',
    accentSoft: '#fecdd3',
    skinTone: '#eabfa8',
    garbPrimary: '#57534e',
    garbSecondary: '#a8a29e',
    backdrop: 'hills',
    silhouette: 'scholar',
    emblem: EMP.balloonHouse,
    headgear: (a) => HEAD.glasses(a),
  },
  mov_atticus_finch: {
    bgTop: '#1c1917',
    bgMid: '#44403c',
    bgBot: '#0c0a09',
    accent: '#e7e5e4',
    accentSoft: '#d6d3d1',
    skinTone: '#e8c4b0',
    garbPrimary: '#292524',
    garbSecondary: '#a8a29e',
    backdrop: 'arch',
    silhouette: 'scholar',
    emblem: EMP.scalesJustice,
    headgear: (a) => HEAD.glasses(a),
  },
  mov_elizabeth_bennet: {
    bgTop: '#1e2e24',
    bgMid: '#3f6212',
    bgBot: '#121d15',
    accent: '#f9a8d4',
    accentSoft: '#fce7f3',
    skinTone: '#f2d0be',
    garbPrimary: '#4d7c0f',
    garbSecondary: '#f472b6',
    backdrop: 'arch',
    silhouette: 'classic',
    emblem: EMP.ribbonTea,
  },
  mov_katniss_everdeen: {
    bgTop: '#0a1f1c',
    bgMid: '#134e4a',
    bgBot: '#051210',
    accent: '#f59e0b',
    accentSoft: '#fde68a',
    skinTone: '#e3bca6',
    garbPrimary: '#1c1917',
    garbSecondary: '#d97706',
    backdrop: 'hills',
    silhouette: 'agile',
    emblem: EMP.bowMockingjay,
  },
  mov_chitti_babu: {
    bgTop: '#451a03',
    bgMid: '#c2410c',
    bgBot: '#271002',
    accent: '#fbbf24',
    accentSoft: '#fef08a',
    skinTone: '#c3865c',
    garbPrimary: '#9a3412',
    garbSecondary: '#facc15',
    backdrop: 'rays',
    silhouette: 'warrior',
    emblem: EMP.riverPumpWave,
  },

  // === SUPERHEROES (26) ===
  sup_spiderman: {
    bgTop: '#450a0a',
    bgMid: '#991b1b',
    bgBot: '#1e1b4b',
    accent: '#38bdf8',
    accentSoft: '#f8fafc',
    skinTone: '#ef4444',
    garbPrimary: '#dc2626',
    garbSecondary: '#1d4ed8',
    backdrop: 'hex',
    silhouette: 'agile',
    emblem: EMP.webCrest,
    headgear: (a) => HEAD.spiderMask(a, '#dc2626'),
  },
  sup_ironman: {
    bgTop: '#450a0a',
    bgMid: '#7f1d1d',
    bgBot: '#180505',
    accent: '#38bdf8',
    accentSoft: '#fef08a',
    skinTone: '#dc2626',
    garbPrimary: '#b91c1c',
    garbSecondary: '#f59e0b',
    backdrop: 'hex',
    silhouette: 'heroic',
    emblem: EMP.arcCore,
    headgear: () => HEAD.ironHelmet('#f59e0b', '#b91c1c'),
  },
  sup_captain_america: {
    bgTop: '#0f172a',
    bgMid: '#1e3a8a',
    bgBot: '#091124',
    accent: '#ef4444',
    accentSoft: '#f8fafc',
    skinTone: '#eac2ad',
    garbPrimary: '#1d4ed8',
    garbSecondary: '#dc2626',
    backdrop: 'rays',
    silhouette: 'heroic',
    emblem: EMP.starShield,
  },
  sup_batman: {
    bgTop: '#09090b',
    bgMid: '#1e293b',
    bgBot: '#030712',
    accent: '#facc15',
    accentSoft: '#94a3b8',
    skinTone: '#d9b5a0',
    garbPrimary: '#18181b',
    garbSecondary: '#facc15',
    backdrop: 'arch',
    silhouette: 'heroic',
    emblem: EMP.batEmblem,
    headgear: (a) => HEAD.cowlMask(a, '#18181b'),
  },
  sup_superman: {
    bgTop: '#082f49',
    bgMid: '#0284c7',
    bgBot: '#0a192f',
    accent: '#facc15',
    accentSoft: '#ef4444',
    skinTone: '#eac0aa',
    garbPrimary: '#1d4ed8',
    garbSecondary: '#dc2626',
    backdrop: 'rays',
    silhouette: 'heroic',
    emblem: EMP.solarCrest,
  },
  sup_doctor_strange: {
    bgTop: '#1e1b4b',
    bgMid: '#4c1d95',
    bgBot: '#0f0a2b',
    accent: '#f97316',
    accentSoft: '#fde047',
    skinTone: '#e3bba7',
    garbPrimary: '#1e3a8a',
    garbSecondary: '#dc2626',
    backdrop: 'mandala',
    silhouette: 'royal',
    emblem: EMP.mysticEye,
  },
  sup_black_panther: {
    bgTop: '#09090b',
    bgMid: '#3b0764',
    bgBot: '#040407',
    accent: '#a855f7',
    accentSoft: '#e9d5ff',
    skinTone: '#18181b',
    garbPrimary: '#18181b',
    garbSecondary: '#9333ea',
    backdrop: 'hex',
    silhouette: 'warrior',
    emblem: EMP.pantherClaw,
    headgear: (a) => HEAD.pantherMask(a, '#18181b'),
  },
  sup_wonder_woman: {
    bgTop: '#450a0a',
    bgMid: '#1e3a8a',
    bgBot: '#290707',
    accent: '#fbbf24',
    accentSoft: '#fef08a',
    skinTone: '#e8c0aa',
    garbPrimary: '#b91c1c',
    garbSecondary: '#f59e0b',
    backdrop: 'rays',
    silhouette: 'heroic',
    emblem: EMP.amazonStar,
    headgear: (a) => HEAD.headbandTiara(a, '#ef4444'),
  },
  sup_flash: {
    bgTop: '#450a0a',
    bgMid: '#b91c1c',
    bgBot: '#250505',
    accent: '#facc15',
    accentSoft: '#fef9c3',
    skinTone: '#ecc4b0',
    garbPrimary: '#dc2626',
    garbSecondary: '#facc15',
    backdrop: 'rays',
    silhouette: 'agile',
    emblem: EMP.lightningBolt,
  },
  sup_daredevil: {
    bgTop: '#1c0508',
    bgMid: '#6b0f1a',
    bgBot: '#0b0203',
    accent: '#f43f5e',
    accentSoft: '#fda4af',
    skinTone: '#e0b7a1',
    garbPrimary: '#991b1b',
    garbSecondary: '#f43f5e',
    backdrop: 'rings',
    silhouette: 'agile',
    emblem: EMP.sonicRadar,
    headgear: (a) => HEAD.crimsonMask(a, '#991b1b'),
  },
  sup_black_widow: {
    bgTop: '#09090b',
    bgMid: '#3f3f46',
    bgBot: '#09090b',
    accent: '#ef4444',
    accentSoft: '#fca5a5',
    skinTone: '#efd0be',
    garbPrimary: '#18181b',
    garbSecondary: '#dc2626',
    backdrop: 'grid',
    silhouette: 'agile',
    emblem: EMP.hourglassMark,
  },
  sup_wolverine: {
    bgTop: '#1c1917',
    bgMid: '#713f12',
    bgBot: '#0c0a09',
    accent: '#facc15',
    accentSoft: '#fef08a',
    skinTone: '#dfb59d',
    garbPrimary: '#ca8a04',
    garbSecondary: '#1e3a8a',
    backdrop: 'hills',
    silhouette: 'warrior',
    emblem: EMP.clawsThree,
  },
  sup_scarlet_witch: {
    bgTop: '#2b0510',
    bgMid: '#881337',
    bgBot: '#160208',
    accent: '#fb7185',
    accentSoft: '#ffe4e6',
    skinTone: '#f0cdb8',
    garbPrimary: '#9f1239',
    garbSecondary: '#fb7185',
    backdrop: 'aurora',
    silhouette: 'royal',
    emblem: EMP.chaosHex,
    headgear: (a) => HEAD.headbandTiara(a, '#fb7185'),
  },
  sup_hulk_banner: {
    bgTop: '#052e16',
    bgMid: '#15803d',
    bgBot: '#02170b',
    accent: '#a3e635',
    accentSoft: '#ecfccb',
    skinTone: '#16a34a',
    garbPrimary: '#4c1d95',
    garbSecondary: '#84cc16',
    backdrop: 'hex',
    silhouette: 'warrior',
    emblem: EMP.atomGamma,
  },
  sup_thor: {
    bgTop: '#0f172a',
    bgMid: '#1d4ed8',
    bgBot: '#070b1a',
    accent: '#38bdf8',
    accentSoft: '#e0f2fe',
    skinTone: '#eac3ad',
    garbPrimary: '#334155',
    garbSecondary: '#dc2626',
    backdrop: 'rays',
    silhouette: 'heroic',
    emblem: EMP.mjolnirHammer,
    headgear: (a) => HEAD.wingedHelm(a, '#f8fafc'),
  },
  sup_loki: {
    bgTop: '#022c22',
    bgMid: '#065f46',
    bgBot: '#011812',
    accent: '#fbbf24',
    accentSoft: '#6ee7b7',
    skinTone: '#efd2c0',
    garbPrimary: '#064e3b',
    garbSecondary: '#f59e0b',
    backdrop: 'arch',
    silhouette: 'royal',
    emblem: EMP.scepterHorns,
    headgear: (a) => HEAD.hornedCrown(a),
  },
  sup_hawkeye: {
    bgTop: '#1e1b4b',
    bgMid: '#4c1d95',
    bgBot: '#0f0d2b',
    accent: '#c084fc',
    accentSoft: '#f3e8ff',
    skinTone: '#e6bda6',
    garbPrimary: '#3b0764',
    garbSecondary: '#a855f7',
    backdrop: 'rings',
    silhouette: 'agile',
    emblem: EMP.bullsEyeBow,
  },
  sup_ms_marvel: {
    bgTop: '#1e1b4b',
    bgMid: '#4f46e5',
    bgBot: '#130f33',
    accent: '#facc15',
    accentSoft: '#f472b6',
    skinTone: '#cfa07d',
    garbPrimary: '#2563eb',
    garbSecondary: '#e11d48',
    backdrop: 'rays',
    silhouette: 'agile',
    emblem: EMP.starLightning,
    headgear: (a) => HEAD.dominoMask(a, '#dc2626'),
  },
  sup_storm: {
    bgTop: '#0f172a',
    bgMid: '#312e81',
    bgBot: '#070b1a',
    accent: '#e2e8f0',
    accentSoft: '#7dd3fc',
    skinTone: '#6d4732',
    garbPrimary: '#1e293b',
    garbSecondary: '#cbd5e1',
    backdrop: 'aurora',
    silhouette: 'royal',
    emblem: EMP.cloudVortex,
  },
  sup_nightwing: {
    bgTop: '#090d16',
    bgMid: '#0c4a6e',
    bgBot: '#05070d',
    accent: '#38bdf8',
    accentSoft: '#bae6fd',
    skinTone: '#e8c1ab',
    garbPrimary: '#0f172a',
    garbSecondary: '#0ea5e9',
    backdrop: 'grid',
    silhouette: 'agile',
    emblem: EMP.wingChevron,
    headgear: (a) => HEAD.dominoMask(a, '#0f172a'),
  },
  sup_green_lantern: {
    bgTop: '#022c22',
    bgMid: '#047857',
    bgBot: '#011912',
    accent: '#34d399',
    accentSoft: '#d1fae5',
    skinTone: '#6f4832',
    garbPrimary: '#064e3b',
    garbSecondary: '#10b981',
    backdrop: 'rings',
    silhouette: 'heroic',
    emblem: EMP.powerRing,
  },
  sup_aquaman: {
    bgTop: '#042f2e',
    bgMid: '#0f766e',
    bgBot: '#021b1a',
    accent: '#fbbf24',
    accentSoft: '#5eead4',
    skinTone: '#dcb296',
    garbPrimary: '#ea580c',
    garbSecondary: '#15803d',
    backdrop: 'waves' as BackdropStyle,
    silhouette: 'heroic',
    emblem: EMP.tridentMark,
  },
  sup_martian_manhunter: {
    bgTop: '#064e3b',
    bgMid: '#0e7490',
    bgBot: '#03271e',
    accent: '#ef4444',
    accentSoft: '#6ee7b7',
    skinTone: '#15803d',
    garbPrimary: '#1e3a8a',
    garbSecondary: '#dc2626',
    backdrop: 'aurora',
    silhouette: 'royal',
    emblem: EMP.martianCross,
  },
  sup_oracle: {
    bgTop: '#052e16',
    bgMid: '#0f766e',
    bgBot: '#03190d',
    accent: '#facc15',
    accentSoft: '#6ee7b7',
    skinTone: '#f0ccba',
    garbPrimary: '#065f46',
    garbSecondary: '#facc15',
    backdrop: 'grid',
    silhouette: 'scholar',
    emblem: EMP.networkOwl,
    headgear: (a) => HEAD.glasses(a),
  },
  sup_invincible: {
    bgTop: '#0369a1',
    bgMid: '#0284c7',
    bgBot: '#0f172a',
    accent: '#facc15',
    accentSoft: '#e0f2fe',
    skinTone: '#e8c1ab',
    garbPrimary: '#facc15',
    garbSecondary: '#0284c7',
    backdrop: 'rays',
    silhouette: 'agile',
    emblem: EMP.invincibleMark,
  },
  sup_hellboy: {
    bgTop: '#2b0505',
    bgMid: '#7f1d1d',
    bgBot: '#140303',
    accent: '#f59e0b',
    accentSoft: '#fecaca',
    skinTone: '#dc2626',
    garbPrimary: '#44403c',
    garbSecondary: '#991b1b',
    backdrop: 'arch',
    silhouette: 'warrior',
    emblem: EMP.stoneHandCrescent,
  },

  // === HINDU MYTHOLOGY (26) ===
  myt_krishna: {
    bgTop: '#0f172a',
    bgMid: '#1e3a8a',
    bgBot: '#081024',
    accent: '#facc15',
    accentSoft: '#38bdf8',
    skinTone: '#2563eb',
    garbPrimary: '#eab308',
    garbSecondary: '#f59e0b',
    backdrop: 'mandala',
    silhouette: 'royal',
    emblem: EMP.flutePeacock,
    headgear: (a) => HEAD.mukutPeacock(a, '#67e8f9'),
  },
  myt_arjuna: {
    bgTop: '#1e1b4b',
    bgMid: '#3730a3',
    bgBot: '#0e0c29',
    accent: '#fbbf24',
    accentSoft: '#c7d2fe',
    skinTone: '#c68a5c',
    garbPrimary: '#4338ca',
    garbSecondary: '#f59e0b',
    backdrop: 'rays',
    silhouette: 'warrior',
    emblem: EMP.gandivaBow,
    headgear: (a) => HEAD.crown(a, '#e0e7ff'),
  },
  myt_karna: {
    bgTop: '#451a03',
    bgMid: '#b45309',
    bgBot: '#290d02',
    accent: '#fde047',
    accentSoft: '#fed7aa',
    skinTone: '#cf956c',
    garbPrimary: '#d97706',
    garbSecondary: '#fbbf24',
    backdrop: 'rays',
    silhouette: 'warrior',
    emblem: EMP.radiantSolarKavach,
    headgear: (a) => HEAD.crown(a, '#f97316'),
  },
  myt_rama: {
    bgTop: '#064e3b',
    bgMid: '#0f766e',
    bgBot: '#04241b',
    accent: '#f59e0b',
    accentSoft: '#fde68a',
    skinTone: '#388e7c',
    garbPrimary: '#d97706',
    garbSecondary: '#fbbf24',
    backdrop: 'mandala',
    silhouette: 'royal',
    emblem: EMP.ramaKodanda,
    headgear: (a) => HEAD.crown(a, '#fde68a'),
  },
  myt_hanuman: {
    bgTop: '#431407',
    bgMid: '#c2410c',
    bgBot: '#290c04',
    accent: '#fbbf24',
    accentSoft: '#ffedd5',
    skinTone: '#d48d59',
    garbPrimary: '#ea580c',
    garbSecondary: '#facc15',
    backdrop: 'rays',
    silhouette: 'heroic',
    emblem: EMP.sunriseGada,
  },
  myt_bhishma: {
    bgTop: '#1e293b',
    bgMid: '#475569',
    bgBot: '#0f172a',
    accent: '#f8fafc',
    accentSoft: '#cbd5e1',
    skinTone: '#d9b59e',
    garbPrimary: '#e2e8f0',
    garbSecondary: '#94a3b8',
    backdrop: 'arch',
    silhouette: 'sage',
    emblem: EMP.oceanVow,
  },
  myt_yudhishthira: {
    bgTop: '#2e1065',
    bgMid: '#6d28d9',
    bgBot: '#19083a',
    accent: '#fbbf24',
    accentSoft: '#ede9fe',
    skinTone: '#d29c76',
    garbPrimary: '#7c3aed',
    garbSecondary: '#f59e0b',
    backdrop: 'mandala',
    silhouette: 'royal',
    emblem: EMP.dharmaWheel,
    headgear: (a) => HEAD.crown(a, '#ede9fe'),
  },
  myt_draupadi: {
    bgTop: '#4c0519',
    bgMid: '#9f1239',
    bgBot: '#29030d',
    accent: '#fb923c',
    accentSoft: '#fecdd3',
    skinTone: '#bc815a',
    garbPrimary: '#be123c',
    garbSecondary: '#f59e0b',
    backdrop: 'rays',
    silhouette: 'royal',
    emblem: EMP.sacredFlameLotus,
    headgear: (a) => HEAD.crown(a, '#fb7185'),
  },
  myt_vidura: {
    bgTop: '#1c1917',
    bgMid: '#57534e',
    bgBot: '#0c0a09',
    accent: '#f59e0b',
    accentSoft: '#fef3c7',
    skinTone: '#cfa07b',
    garbPrimary: '#78716c',
    garbSecondary: '#f59e0b',
    backdrop: 'arch',
    silhouette: 'sage',
    emblem: EMP.manuscriptLamp,
  },
  myt_kunti: {
    bgTop: '#422006',
    bgMid: '#854d0e',
    bgBot: '#231003',
    accent: '#fbbf24',
    accentSoft: '#fef9c3',
    skinTone: '#d49d78',
    garbPrimary: '#a16207',
    garbSecondary: '#fde047',
    backdrop: 'arch',
    silhouette: 'classic',
    emblem: EMP.braidedCord,
  },
  myt_lakshmana: {
    bgTop: '#31120c',
    bgMid: '#7c2d12',
    bgBot: '#1b0905',
    accent: '#fb923c',
    accentSoft: '#fed7aa',
    skinTone: '#e0b394',
    garbPrimary: '#9a3412',
    garbSecondary: '#f59e0b',
    backdrop: 'grid',
    silhouette: 'warrior',
    emblem: EMP.shadowShieldBow,
  },
  myt_ravana: {
    bgTop: '#1c050a',
    bgMid: '#581c36',
    bgBot: '#0b0104',
    accent: '#f59e0b',
    accentSoft: '#fda4af',
    skinTone: '#aa7755',
    garbPrimary: '#3f1d28',
    garbSecondary: '#f59e0b',
    backdrop: 'mandala',
    silhouette: 'royal',
    emblem: EMP.veenaCrown,
    headgear: (a) => HEAD.crown(a, '#fb7185'),
  },
  myt_abhimanyu: {
    bgTop: '#1e1b4b',
    bgMid: '#4f46e5',
    bgBot: '#0f0d2b',
    accent: '#facc15',
    accentSoft: '#e0e7ff',
    skinTone: '#cc946e',
    garbPrimary: '#4338ca',
    garbSecondary: '#facc15',
    backdrop: 'mandala',
    silhouette: 'agile',
    emblem: EMP.chakraDisc,
  },
  myt_ghatotkacha: {
    bgTop: '#141e30',
    bgMid: '#243b55',
    bgBot: '#0a0f18',
    accent: '#38bdf8',
    accentSoft: '#fde047',
    skinTone: '#8b6a52',
    garbPrimary: '#1e293b',
    garbSecondary: '#f59e0b',
    backdrop: 'aurora',
    silhouette: 'heroic',
    emblem: EMP.crescentMoonMace,
  },
  myt_nakula: {
    bgTop: '#451a03',
    bgMid: '#92400e',
    bgBot: '#290d02',
    accent: '#fde047',
    accentSoft: '#fef08a',
    skinTone: '#d39c76',
    garbPrimary: '#b45309',
    garbSecondary: '#fde047',
    backdrop: 'rays',
    silhouette: 'agile',
    emblem: EMP.twinBladeSun,
  },
  myt_sahadeva: {
    bgTop: '#0f172a',
    bgMid: '#312e81',
    bgBot: '#050814',
    accent: '#818cf8',
    accentSoft: '#e0e7ff',
    skinTone: '#cb936e',
    garbPrimary: '#1e1b4b',
    garbSecondary: '#818cf8',
    backdrop: 'rings',
    silhouette: 'scholar',
    emblem: EMP.starAstrolabe,
  },
  myt_sita: {
    bgTop: '#311b0c',
    bgMid: '#92400e',
    bgBot: '#1c0f06',
    accent: '#fbbf24',
    accentSoft: '#fef3c7',
    skinTone: '#d9a47f',
    garbPrimary: '#d97706',
    garbSecondary: '#fef08a',
    backdrop: 'mandala',
    silhouette: 'royal',
    emblem: EMP.lotusGrain,
  },
  myt_bharata: {
    bgTop: '#2e1f14',
    bgMid: '#78350f',
    bgBot: '#1a110b',
    accent: '#fcd34d',
    accentSoft: '#fef3c7',
    skinTone: '#cc936e',
    garbPrimary: '#92400e',
    garbSecondary: '#f59e0b',
    backdrop: 'arch',
    silhouette: 'scholar',
    emblem: EMP.padukaThrone,
  },
  myt_vibhishana: {
    bgTop: '#042f2e',
    bgMid: '#0e7490',
    bgBot: '#021b1a',
    accent: '#2dd4bf',
    accentSoft: '#ccfbf1',
    skinTone: '#be8a66',
    garbPrimary: '#155e75',
    garbSecondary: '#f59e0b',
    backdrop: 'arch',
    silhouette: 'royal',
    emblem: EMP.dividingSeaLamp,
    headgear: (a) => HEAD.crown(a, '#2dd4bf'),
  },
  myt_shakuni: {
    bgTop: '#18181b',
    bgMid: '#3b0764',
    bgBot: '#09090b',
    accent: '#c084fc',
    accentSoft: '#e9d5ff',
    skinTone: '#caa188',
    garbPrimary: '#3f3f46',
    garbSecondary: '#9333ea',
    backdrop: 'grid',
    silhouette: 'scholar',
    emblem: EMP.ivoryDice,
  },
  myt_ekalavya: {
    bgTop: '#052e16',
    bgMid: '#14532d',
    bgBot: '#02180b',
    accent: '#a3e635',
    accentSoft: '#dcfce7',
    skinTone: '#ae764f',
    garbPrimary: '#3f2e21',
    garbSecondary: '#65a30d',
    backdrop: 'hills',
    silhouette: 'agile',
    emblem: EMP.clayTargetBow,
  },
  myt_parashurama: {
    bgTop: '#450a0a',
    bgMid: '#9a3412',
    bgBot: '#210505',
    accent: '#fb923c',
    accentSoft: '#ffedd5',
    skinTone: '#c8926e',
    garbPrimary: '#7c2d12',
    garbSecondary: '#f97316',
    backdrop: 'rays',
    silhouette: 'sage',
    emblem: EMP.mountainAxe,
  },
  myt_urmila: {
    bgTop: '#1e1b4b',
    bgMid: '#4c1d95',
    bgBot: '#0e0c29',
    accent: '#e9d5ff',
    accentSoft: '#f3e8ff',
    skinTone: '#dcb091',
    garbPrimary: '#6d28d9',
    garbSecondary: '#ddd6fe',
    backdrop: 'arch',
    silhouette: 'classic',
    emblem: EMP.stillWindowMoon,
  },
  myt_shabari: {
    bgTop: '#14331d',
    bgMid: '#3f6212',
    bgBot: '#0a1d10',
    accent: '#fde047',
    accentSoft: '#fef9c3',
    skinTone: '#aa7755',
    garbPrimary: '#57534e',
    garbSecondary: '#eab308',
    backdrop: 'hills',
    silhouette: 'sage',
    emblem: EMP.forestBasket,
  },
  myt_kumbhakarna: {
    bgTop: '#1e293b',
    bgMid: '#334155',
    bgBot: '#0f172a',
    accent: '#94a3b8',
    accentSoft: '#e2e8f0',
    skinTone: '#9a7158',
    garbPrimary: '#475569',
    garbSecondary: '#cbd5e1',
    backdrop: 'hills',
    silhouette: 'heroic',
    emblem: EMP.mountainSleep,
  },
  myt_gandhari: {
    bgTop: '#292524',
    bgMid: '#57534e',
    bgBot: '#141210',
    accent: '#e7e5e4',
    accentSoft: '#fef3c7',
    skinTone: '#d6a483',
    garbPrimary: '#78716c',
    garbSecondary: '#d6d3d1',
    backdrop: 'arch',
    silhouette: 'sage',
    emblem: EMP.linenBlindfoldBand,
    headgear: (a) => HEAD.blindfold(a, '#f5f5f4'),
  },
}

function renderBackdrop(style: BackdropStyle, accent: string, soft: string): string {
  switch (style) {
    case 'rays':
      return `
        <g opacity="0.16" stroke="${accent}" stroke-width="1.2">
          <line x1="150" y1="180" x2="20" y2="20"/>
          <line x1="150" y1="180" x2="150" y2="10"/>
          <line x1="150" y1="180" x2="280" y2="20"/>
          <line x1="150" y1="180" x2="10" y2="180"/>
          <line x1="150" y1="180" x2="290" y2="180"/>
        </g>`
    case 'rings':
      return `
        <g opacity="0.22" fill="none" stroke="${soft}">
          <circle cx="150" cy="182" r="76" stroke-width="1"/>
          <circle cx="150" cy="182" r="102" stroke-width="1" stroke-dasharray="4 4"/>
          <circle cx="150" cy="182" r="128" stroke-width="0.8"/>
        </g>`
    case 'mandala':
      return `
        <g opacity="0.2" fill="none" stroke="${accent}">
          <circle cx="150" cy="180" r="88" stroke-width="1.2"/>
          <circle cx="150" cy="180" r="68" stroke-width="1" stroke-dasharray="3 3"/>
          <polygon points="150,86 218,150 192,238 108,238 82,150" stroke-width="1"/>
          <polygon points="150,274 82,210 108,122 192,122 218,210" stroke-width="0.9"/>
        </g>`
    case 'grid':
      return `
        <g opacity="0.14" stroke="${soft}" stroke-width="0.9">
          <line x1="60" y1="0" x2="60" y2="400"/>
          <line x1="150" y1="0" x2="150" y2="400"/>
          <line x1="240" y1="0" x2="240" y2="400"/>
          <line x1="0" y1="110" x2="300" y2="110"/>
          <line x1="0" y1="200" x2="300" y2="200"/>
          <line x1="0" y1="290" x2="300" y2="290"/>
        </g>`
    case 'hills':
      return `
        <g opacity="0.24" fill="${soft}">
          <path d="M0 320 Q75 268 150 302 T300 286 L300 400 L0 400 Z"/>
          <path d="M0 348 Q95 312 180 342 T300 326 L300 400 L0 400 Z" opacity="0.6"/>
        </g>`
    case 'hex':
      return `
        <g opacity="0.18" fill="none" stroke="${accent}" stroke-width="1.1">
          <polygon points="150,74 228,118 228,208 150,252 72,208 72,118"/>
          <polygon points="150,98 206,130 206,196 150,228 94,196 94,130"/>
        </g>`
    case 'aurora':
      return `
        <g opacity="0.22" fill="none" stroke="${soft}" stroke-width="1.8">
          <path d="M0 120 Q80 80 150 124 T300 112"/>
          <path d="M0 154 Q100 110 180 154 T300 140"/>
          <path d="M0 280 Q95 245 190 278 T300 264"/>
        </g>`
    case 'waves':
      return `
        <g opacity="0.22" fill="none" stroke="${soft}" stroke-width="1.6">
          <path d="M0 245 Q60 220 120 245 T240 245 T360 245"/>
          <path d="M0 278 Q60 253 120 278 T240 278 T360 278"/>
          <path d="M0 312 Q60 287 120 312 T240 312 T360 312"/>
        </g>`
    case 'arch':
    default:
      return `
        <g opacity="0.2" fill="none" stroke="${accent}" stroke-width="1.3">
          <path d="M52 380 L52 152 A98 98 0 0 1 248 152 L248 380"/>
          <path d="M72 380 L72 158 A78 78 0 0 1 228 158 L228 380" stroke-dasharray="4 4"/>
        </g>`
  }
}

function renderPortraitBust(theme: PortraitTheme, idHash: number): string {
  const hairVariant = idHash % 3
  const hairCrown =
    hairVariant === 0
      ? `<path d="M120 178 Q120 138 150 136 Q180 138 180 178 Q168 156 150 156 Q132 156 120 178 Z" fill="${DEFAULT_HAIR}"/>`
      : hairVariant === 1
        ? `<path d="M118 184 Q118 134 150 134 Q182 134 182 184 L175 204 Q172 162 150 158 Q128 162 125 204 Z" fill="${DEFAULT_HAIR}"/>`
        : `<path d="M122 174 Q126 140 150 140 Q174 140 178 174 Q165 162 150 162 Q135 162 122 174 Z" fill="${DEFAULT_HAIR}"/>`

  const shoulders =
    theme.silhouette === 'heroic' || theme.silhouette === 'warrior'
      ? `
        <path d="M56 392 C60 286 96 254 150 254 C204 254 240 286 244 392 Z" fill="${theme.garbPrimary}"/>
        <path d="M84 392 C92 312 118 282 150 282 C182 282 208 312 216 392 Z" fill="${theme.garbSecondary}" opacity="0.28"/>
        <path d="M112 256 L150 296 L188 256" fill="none" stroke="${theme.accent}" stroke-width="2.4"/>`
      : theme.silhouette === 'royal'
        ? `
          <path d="M62 392 C66 292 98 258 150 258 C202 258 234 292 238 392 Z" fill="${theme.garbPrimary}"/>
          <path d="M98 262 Q150 322 202 262" fill="none" stroke="${theme.accent}" stroke-width="3.2"/>
          <path d="M114 272 Q150 308 186 272" fill="none" stroke="${theme.accentSoft}" stroke-width="1.6"/>`
        : `
          <path d="M68 392 C72 296 104 260 150 260 C196 260 228 296 232 392 Z" fill="${theme.garbPrimary}"/>
          <path d="M122 262 L150 318 L178 262" fill="${theme.garbSecondary}" opacity="0.5"/>
          <path d="M124 262 L150 294 L176 262" fill="none" stroke="${theme.accent}" stroke-width="1.8"/>`

  const maskOrHead = theme.headgear
    ? theme.headgear(theme.accent, theme.garbPrimary, DEFAULT_HAIR)
    : ''

  return `
    ${shoulders}
    <rect x="137" y="216" width="26" height="44" rx="10" fill="${theme.skinTone}"/>
    <ellipse cx="150" cy="184" rx="28" ry="34" fill="${theme.skinTone}"/>
    ${hairCrown}
    <path d="M136 184 L142 184 M158 184 L164 184" stroke="#1e293b" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
    <path d="M143 200 Q150 204 157 200" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>
    ${maskOrHead}`
}

function hashString(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

function renderCharacterSvg(char: CharacterProfile): string {
  const theme = PORTRAIT_THEMES[char.id]
  if (!theme) {
    throw new Error(`Missing PORTRAIT_THEMES definition for character: ${char.id}`)
  }

  const gradId = `bg_${char.id}`
  const glowId = `glow_${char.id}`
  const idHash = hashString(char.id)

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400" role="img" aria-label="${char.name}">
  <defs>
    <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.bgTop}"/>
      <stop offset="52%" stop-color="${theme.bgMid}"/>
      <stop offset="100%" stop-color="${theme.bgBot}"/>
    </linearGradient>
    <radialGradient id="${glowId}" cx="50%" cy="44%" r="48%">
      <stop offset="0%" stop-color="${theme.accent}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${theme.accent}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="frame_${char.id}">
      <rect x="0" y="0" width="300" height="400" rx="18"/>
    </clipPath>
  </defs>
  <g clip-path="url(#frame_${char.id})">
    <rect width="300" height="400" fill="url(#${gradId})"/>
    <circle cx="150" cy="176" r="142" fill="url(#${glowId})"/>
    ${renderBackdrop(theme.backdrop, theme.accent, theme.accentSoft)}
    ${theme.emblem(theme.accent, theme.accentSoft, theme.garbPrimary)}
    ${renderPortraitBust(theme, idHash)}
    <rect x="10" y="10" width="280" height="380" rx="12" fill="none" stroke="${theme.accent}" stroke-opacity="0.32" stroke-width="1.2"/>
    <circle cx="32" cy="34" r="4" fill="${theme.accent}" opacity="0.6"/>
  </g>
</svg>
`
}

function renderFallbackSvg(category: CharacterCategory): string {
  const palette: Record<
    CharacterCategory,
    { bgTop: string; bgMid: string; bgBot: string; accent: string; soft: string; symbol: string }
  > = {
    movies: {
      bgTop: '#1e293b',
      bgMid: '#334155',
      bgBot: '#0f172a',
      accent: '#f59e0b',
      soft: '#fde68a',
      symbol: EMP.rainFilm('#f59e0b', '#fde68a'),
    },
    superheroes: {
      bgTop: '#172554',
      bgMid: '#1e3a8a',
      bgBot: '#090d16',
      accent: '#38bdf8',
      soft: '#bae6fd',
      symbol: EMP.starShield('#38bdf8', '#bae6fd'),
    },
    mythology: {
      bgTop: '#451a03',
      bgMid: '#78350f',
      bgBot: '#1c0f06',
      accent: '#fbbf24',
      soft: '#fef3c7',
      symbol: EMP.dharmaWheel('#fbbf24', '#fef3c7'),
    },
  }
  const p = palette[category]

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400" role="img" aria-label="${category} portrait fallback">
  <defs>
    <linearGradient id="fb_${category}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.bgTop}"/>
      <stop offset="55%" stop-color="${p.bgMid}"/>
      <stop offset="100%" stop-color="${p.bgBot}"/>
    </linearGradient>
  </defs>
  <rect width="300" height="400" rx="18" fill="url(#fb_${category})"/>
  <circle cx="150" cy="180" r="88" fill="none" stroke="${p.accent}" stroke-opacity="0.28" stroke-width="1.4" stroke-dasharray="5 4"/>
  <ellipse cx="150" cy="176" rx="28" ry="34" fill="${p.soft}" fill-opacity="0.18"/>
  <path d="M68 388 C74 294 106 258 150 258 C194 258 226 294 232 388 Z" fill="${p.soft}" fill-opacity="0.16"/>
  ${p.symbol}
  <rect x="10" y="10" width="280" height="380" rx="12" fill="none" stroke="${p.accent}" stroke-opacity="0.34" stroke-width="1.2"/>
</svg>
`
}

function main() {
  const publicDir = path.resolve(process.cwd(), 'public')
  const categories: CharacterCategory[] = ['movies', 'superheroes', 'mythology']

  for (const cat of [...categories, 'fallbacks']) {
    fs.mkdirSync(path.join(publicDir, 'characters', cat), { recursive: true })
  }

  let written = 0
  for (const char of ALL_CHARACTERS) {
    const relPath = char.imagePath.replace(/^\.\//, '')
    const absPath = path.join(publicDir, relPath)
    fs.writeFileSync(absPath, renderCharacterSvg(char), 'utf8')
    written++
  }

  for (const cat of categories) {
    const absFallback = path.join(publicDir, 'characters', 'fallbacks', `${cat}-fallback.svg`)
    fs.writeFileSync(absFallback, renderFallbackSvg(cat), 'utf8')
    written++
  }

  console.log(`Generated ${written} 3:4 portrait SVG files (${ALL_CHARACTERS.length} characters + 3 fallbacks).`)
}

main()
