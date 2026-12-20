// Card art for the topic carousel, ported from explorations/silhouette-cards (iteration 4).
// This is an illustration palette, so hex values live here instead of the UI theme.
// People are silhouettes by Gineton Rodrigues (CC BY 4.0), used as masks. See CREDITS.md.
import handBehindHead from './figures/hand-behind-head.svg?url'
import handOnHead from './figures/hand-on-head.svg?url'
import hatCoatWind from './figures/hat-coat-wind.svg?url'
import laptop from './figures/laptop.svg?url'
import phoneCall from './figures/phone-call.svg?url'
import readingPaper from './figures/reading-paper.svg?url'
import walkingCoat from './figures/walking-coat.svg?url'

export const W = 300
export const H = 460

type Figure = { url: string; ratio: number }
const FIGURES = {
  'hand-behind-head': { url: handBehindHead, ratio: 74.97 / 210.31 },
  'walking-coat': { url: walkingCoat, ratio: 112 / 236 },
  'hat-coat-wind': { url: hatCoatWind, ratio: 115 / 248 },
  'reading-paper': { url: readingPaper, ratio: 94.66 / 216.72 },
  'phone-call': { url: phoneCall, ratio: 85.94 / 222.23 },
  laptop: { url: laptop, ratio: 88.2 / 217.21 },
  'hand-on-head': { url: handOnHead, ratio: 93 / 248 },
} satisfies Record<string, Figure>
type FigureName = keyof typeof FIGURES

const r1 = (n: number) => Math.round(n * 10) / 10

type PersonOptions = {
  x: number
  top: number
  height: number
  colors: [string, string]
  opacity?: number
}

function person(id: string, name: FigureName, { x, top, height, colors: [from, to], opacity = 1 }: PersonOptions) {
  const { url, ratio } = FIGURES[name]
  const width = height * ratio
  const key = `${id}-${name}`
  return `<linearGradient id="${key}-fill" gradientUnits="userSpaceOnUse" x1="0" y1="${top}" x2="0" y2="${top + height * 0.8}">
      <stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <mask id="${key}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}" style="mask-type:alpha">
      <image href="${url}" x="${r1(x)}" y="${top}" width="${r1(width)}" height="${height}" preserveAspectRatio="none"/>
    </mask>
    <rect width="${W}" height="${H}" fill="url(#${key}-fill)" mask="url(#${key})" opacity="${opacity}"/>`
}

/** Smooth line through points (Catmull-Rom as cubic Béziers). */
function smooth(points: number[][]) {
  let d = `M${points[0][0]} ${points[0][1]}`
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [points[i - 1] ?? points[i], points[i], points[i + 1], points[i + 2] ?? points[i + 1]]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${p2[0]} ${p2[1]}`
  }
  return d
}

function chart(points: number[][], color = '#ffffff') {
  return `<path d="${smooth(points)}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>`
}

const glow = (x: number, y: number, r: number, color: string, opacity = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${opacity}"/>`

type Scene = {
  /** Text color that reads on this card. */
  ink: string
  /** What the picture shows, for people who can't see it. */
  description: string
  sky: [string, string]
  glows: string
  art: (id: string) => string
}

// First beat of each scene only. The other beats and the motion come later.
export const SCENES: Record<string, Scene> = {
  weather: {
    ink: '#21005d',
    description: 'Soft morning light and a person stretching.',
    sky: ['#f3edff', '#b69df8'],
    glows: `${glow(232, 120, 120, '#ffffff', 0.95)}${glow(40, 420, 140, '#7f67be', 0.55)}`,
    art: (id) => `${glow(232, 120, 34, '#ffffff')}
      ${person(id, 'hand-behind-head', { x: 54, top: 150, height: 400, colors: ['#6750a4', '#381e72'] })}`,
  },
  business: {
    ink: '#21005d',
    description: 'A person reading the paper while a market line climbs.',
    sky: ['#f3edff', '#a990e8'],
    glows: `${glow(240, 160, 110, '#ffffff', 0.9)}${glow(20, 420, 130, '#7f67be', 0.5)}`,
    art: (id) => `${chart([[0, 300], [40, 286], [76, 292], [112, 252], [148, 262], [184, 214], [220, 222], [256, 168], [276, 150]])}
      ${person(id, 'reading-paper', { x: 30, top: 168, height: 390, colors: ['#6750a4', '#381e72'] })}`,
  },
}

/** Calm tonal card for topics that don't have a scene yet. */
export const PLACEHOLDER_SKIES: [string, string][] = [
  ['#eaddff', '#b69df8'],
  ['#e8def8', '#9a82db'],
  ['#d0bcff', '#7f67be'],
]

/** The scene for a topic. Topics without one get a calm tonal card. */
export function sceneFor(topic: { id: string }, index: number): Scene {
  return (
    SCENES[topic.id] ?? {
      ink: '#21005d',
      description: '',
      sky: PLACEHOLDER_SKIES[index % PLACEHOLDER_SKIES.length],
      glows: '',
      art: () => '',
    }
  )
}

export function sceneSvg(id: string, scene: Scene) {
  const [top, bottom] = scene.sky
  return `<defs>
      <linearGradient id="${id}-sky" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/>
      </linearGradient>
      <filter id="${id}-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="34"/></filter>
      <filter id="${id}-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#${id}-sky)"/>
    <g filter="url(#${id}-blur)">${scene.glows}</g>
    ${scene.art(id)}
    <rect width="${W}" height="${H}" filter="url(#${id}-grain)" opacity="0.16" style="mix-blend-mode:overlay"/>`
}
