// Card art for the topics, shared by the carousel and the player. Drafted in explorations/mix-cards.
// Flat color, one dark figure, one white object, one white line. No gradients, blur or grain.
// This is an illustration palette, so hex values live here instead of the UI theme.
// People are silhouettes by Gineton Rodrigues (CC BY 4.0), remixed. See CREDITS.md.
import armsRaised from './figures/arms-raised.svg?url'
import handOut from './figures/hand-out.svg?url'
import handRaised from './figures/hand-raised.svg?url'
import readingPaper from './figures/reading-paper.svg?url'
import walkingCoat from './figures/walking-coat.svg?url'
import womanLaptop from './figures/woman-laptop.svg?url'

export const W = 300
export const H = 460
/** Figures, card titles and the picked badge. */
export const INK = '#000000'
const WHITE = '#ffffff'
/** Every line enters and leaves its card at this height, so the cards connect in any order. */
const LINE_Y = 300
/** Carries the line past both sides of the scene, for spaces wider than a card. */
export const LINE_BEYOND = `<path d="M-1500 ${LINE_Y} H0 M${W} ${LINE_Y} H1800" stroke="${WHITE}" stroke-width="5"/>`
/** The part of the scene to show in a wide space: from the tallest object down to the waist. */
export const WIDE_VIEW = `0 92 ${W} 236`

type Figure = { url: string; w: number; h: number }
const FIGURES = {
  'reading-paper': { url: readingPaper, w: 94.66, h: 216.72 },
  'walking-coat': { url: walkingCoat, w: 112, h: 236 },
  'hand-raised': { url: handRaised, w: 91.0161, h: 214.351 },
  'arms-raised': { url: armsRaised, w: 134.957, h: 226.993 },
  'woman-laptop': { url: womanLaptop, w: 82.7875, h: 200.835 },
  'hand-out': { url: handOut, w: 83.1252, h: 194.188 },
} satisfies Record<string, Figure>

type PersonOptions = { x: number; top: number; scale: number; under?: string; over?: string; flip?: boolean }

/** Places a figure, plus anything drawn in the figure's own coordinates so it stays attached. */
function person(name: keyof typeof FIGURES, { x, top, scale, under = '', over = '', flip = false }: PersonOptions) {
  const { url, w, h } = FIGURES[name]
  return `<g transform="translate(${x} ${top}) scale(${scale})${flip ? ` translate(${w} 0) scale(-1 1)` : ''}">
    ${under}
    <image href="${url}" width="${w}" height="${h}" preserveAspectRatio="none"/>
    ${over}
  </g>`
}

const line = (d: string) =>
  `<path d="${d}" fill="none" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`

/** A smooth sound wave of half-cycles, each as tall as given, ending back on the line. */
const wave = (heights: number[]) => heights.map((h, i) => `q7 ${i % 2 ? h * 2 : -h * 2} 14 0`).join(' ')

// Drawn flat on a 100 x 100 sheet, then tilted to match the reader's hands.
const newspaper = `<g transform="matrix(0.38 -0.22 0.185 0.39 -2 27)">
    <rect width="100" height="100" fill="${WHITE}"/>
    <g fill="${INK}">
      <rect x="9" y="9" width="82" height="13"/>
      <rect x="9" y="31" width="44" height="30"/>
      ${[31, 40, 49, 58].map((y) => `<rect x="60" y="${y}" width="31" height="3"/>`).join('')}
      ${[69, 78, 87].map((y) => `<rect x="9" y="${y}" width="44" height="3"/><rect x="60" y="${y}" width="31" height="3"/>`).join('')}
    </g>
  </g>`

const umbrella = `<path d="M7 82 L21 -22" stroke="${WHITE}" stroke-width="2.4" stroke-linecap="round"/>
  <g transform="translate(21 -22) rotate(8)">
    <path d="M0 -44 V-37" stroke="${WHITE}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M-62 10 A62 48 0 0 1 62 10 Q51.7 1 41.3 10 Q31 1 20.7 10 Q10.3 1 0 10 Q-10.3 1 -20.7 10 Q-31 1 -41.3 10 Q-51.7 1 -62 10 Z" fill="${WHITE}"/>
  </g>`

const laptopScreen = `<path d="M57.6 32.6 L81.6 33.5 L75.4 60.2 L51.2 56.4 Z" fill="${WHITE}" stroke="${WHITE}" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M60 38.5 L71 39.2 M62.4 43.7 L75.6 44.6 M61.2 48.8 L69 49.6 M57.4 53.2 L70.4 55" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`

const flask = `<path d="M0.5 22 H9.5 M2 22 V35 L-10 55 Q-12 60 -7 60 H17 Q22 60 20 55 L8 35 V22 Z" fill="${WHITE}" stroke="${WHITE}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M-3.4 48 H13.4 L17.4 55 Q18.2 57.4 15.6 57.4 H-5.6 Q-8.2 57.4 -7.4 55 Z" fill="${INK}"/>
  <circle cx="3" cy="53" r="1.6" fill="${WHITE}"/><circle cx="8.6" cy="51.2" r="1.1" fill="${WHITE}"/>`

/** A small open ring at the end of a circuit trace. */
const node = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${WHITE}" stroke-width="5"/>`

const ball = (x: number, y: number, r: number) => `<g transform="translate(${x} ${y})">
    <circle r="${r}" fill="${WHITE}"/>
    <g fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round">
      <path d="M${-r} 0 Q0 ${r * 0.35} ${r} 0 M0 ${-r} Q${r * 0.35} 0 0 ${r}"/>
      <path d="M${-r * 0.72} ${-r * 0.69} Q${-r * 0.1} 0 ${-r * 0.72} ${r * 0.69} M${r * 0.72} ${-r * 0.69} Q${r * 0.35} 0 ${r * 0.72} ${r * 0.69}"/>
    </g>
  </g>`

type Scene = { color: string; art: string }

/** One scene per topic id in data.ts. A new topic needs a scene here. */
export const SCENES: Record<string, Scene> = {
  top: {
    color: '#ff7a66',
    art: `${line(`M-5 ${LINE_Y} H10 ${wave([10, 24, 16, 30, 20, 10])} H305`)}
      ${person('reading-paper', { x: 68, top: 140, scale: 2, over: newspaper })}`,
  },
  business: {
    color: '#4dbb9b',
    art: `${line(`M-5 ${LINE_Y} H16 L42 266 L62 282 L100 226 L120 240 L166 184 L184 198 L226 144 L246 220 L254 ${LINE_Y} H305`)}
      ${person('hand-raised', { x: 118, top: 176, scale: 1.9, flip: true })}`,
  },
  tech: {
    color: '#a99cf0',
    art: `${line(`M-5 ${LINE_Y} H305 M206 ${LINE_Y} L228 278 V183 M240 ${LINE_Y} L264 276 V235`)}
      ${node(228, 176)}${node(264, 228)}
      ${person('woman-laptop', { x: 26, top: 158, scale: 2, over: laptopScreen })}`,
  },
  science: {
    color: '#f59bbd',
    art: `${person('hand-out', { x: 58, top: 168, scale: 2.3 })}
      ${line(`M-5 ${LINE_Y} H176 L184 284 L196 338 L212 246 L224 312 L230 ${LINE_Y} H305`)}
      <g transform="translate(58 168) scale(2.3)">${flask}</g>`,
  },
  sports: {
    color: '#f9bb3c',
    art: `${line(`M-5 ${LINE_Y} C50 190 95 150 150 150 S250 190 305 ${LINE_Y}`)}
      ${person('arms-raised', { x: 28, top: 186, scale: 1.8 })}
      ${ball(150, 150, 34)}`,
  },
  weather: {
    color: '#6cb8ea',
    art: `${line(`M-5 ${LINE_Y} H226 C262 ${LINE_Y} 268 250 240 248 C218 247 216 276 236 278 M226 ${LINE_Y} H305`)}
      ${person('walking-coat', { x: 82, top: 196, scale: 1.55, under: umbrella })}`,
  },
}
