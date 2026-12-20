// Draft silhouette cards for iteration 3. Everything is drawn in code as SVG,
// and each figure is built from jointed parts so it can be animated later.
import '@fontsource/roboto/latin-400.css'
import '@fontsource/roboto/latin-500.css'

const W = 300
const H = 460
const GROUND = 372
const INK = '#0d0b0e'
const PAPER = '#f6ebd9'
const FONT = 'Roboto, system-ui, sans-serif'

const r1 = (n) => Math.round(n * 10) / 10

// Repeatable "randomness", so every render draws the same tree.
let seed = 1
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647

// ---- Shared pieces -------------------------------------------------------

/** A spiral, the curling flourish that runs through the whole style. */
function curl(cx, cy, r, { turns = 1.5, dir = 1, w = 2, start = 0, color = INK } = {}) {
  let d = ''
  for (let i = 0; i <= 48; i++) {
    const t = i / 48
    const a = start + dir * t * turns * Math.PI * 2
    const rr = r * (1 - t * 0.85)
    d += `${i ? 'L' : 'M'}${r1(cx + Math.cos(a) * rr)} ${r1(cy + Math.sin(a) * rr)}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

/** Smooth line through points (Catmull-Rom as cubic Béziers). */
function smooth(points) {
  let d = `M${points[0][0]} ${points[0][1]}`
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [points[i - 1] ?? points[i], points[i], points[i + 1], points[i + 2] ?? points[i + 1]]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${p2[0]} ${p2[1]}`
  }
  return d
}

function leaf(x, y, angle, length = 9) {
  const L = length
  return `<path d="M0 0 Q${r1(L * 0.38)} ${r1(-L * 0.5)} 0 ${-L} Q${r1(-L * 0.38)} ${r1(-L * 0.5)} 0 0Z" transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(angle)})"/>`
}

/** A lacy tree: branches fork and finish in leaves and curls. `bend` pushes it with the wind. */
function tree(x, y, { size = 70, bend = 0, depth = 5, seedValue = 11 } = {}) {
  seed = seedValue
  let branches = ''
  let tips = ''
  const grow = (x1, y1, len, angle, width, level) => {
    const a = (angle * Math.PI) / 180
    const x2 = x1 + Math.sin(a) * len
    const y2 = y1 - Math.cos(a) * len
    const wobble = (rand() - 0.5) * len * 0.35
    const cx = (x1 + x2) / 2 + Math.cos(a) * wobble
    const cy = (y1 + y2) / 2 + Math.sin(a) * wobble
    branches += `<path d="M${r1(x1)} ${r1(y1)} Q${r1(cx)} ${r1(cy)} ${r1(x2)} ${r1(y2)}" stroke-width="${r1(width)}"/>`
    if (level === 0) {
      tips +=
        rand() < 0.22
          ? curl(x2, y2, 4.5, { dir: rand() < 0.5 ? 1 : -1, w: 1.4, start: a })
          : leaf(x2, y2, angle + bend * 1.5 + (rand() - 0.5) * 50, 7 + rand() * 4)
      return
    }
    const forks = level > 3 ? 2 : rand() < 0.55 ? 2 : 3
    for (let i = 0; i < forks; i++) {
      const spread = forks === 2 ? (i ? 1 : -1) * (20 + rand() * 14) : (i - 1) * (28 + rand() * 8)
      grow(x2, y2, len * (0.7 + rand() * 0.1), angle + spread + bend, width * 0.66, level - 1)
    }
  }
  grow(x, y, size * 0.42, bend * 0.6, size * 0.11, depth)
  return `<g stroke="${INK}" stroke-linecap="round" fill="none">${branches}</g><g fill="${INK}">${tips}</g>`
}

/**
 * A jointed figure in profile, 100 units tall, feet at (x, y), facing right
 * (face = -1 faces left). Angles are in degrees: 0 hangs straight down,
 * -90 reaches forward, 180 points straight up.
 */
function person({
  x,
  y = GROUND + 2,
  s = 0.95,
  face = 1,
  hat = 'bowler',
  lean = 0,
  head = 0,
  armA = [8, -12],
  armB = [-10, -14],
  legs = [5, -5],
  paper = '',
}) {
  const arm = ([shoulder, elbow], holding) => `
    <g transform="translate(1 -64) rotate(${shoulder})">
      <rect x="-4" y="-2" width="8" height="22" rx="4"/>
      <g transform="translate(0 19) rotate(${elbow})">
        <rect x="-3.4" y="-1" width="6.8" height="19" rx="3.4"/>
        <circle cy="0" r="3.6"/>
        <circle cy="19" r="4.2"/>
        ${holding ? '<rect x="-1" y="16" width="14" height="17" rx="1.5" transform="rotate(-24 0 19)"/>' : ''}
      </g>
    </g>`
  const leg = (angle) => `
    <g transform="translate(1 -38) rotate(${angle})">
      <path d="M-4 0 L4 0 L2.6 37 L-2.6 37Z"/>
      <ellipse cx="3.5" cy="37" rx="6.5" ry="2.6"/>
    </g>`
  const hats = {
    bowler: '<path d="M-8 -83 Q-8 -98 2 -98 Q12 -98 12 -83Z"/><ellipse cx="2" cy="-83" rx="13" ry="2.4"/>',
    top: '<rect x="-6" y="-107" width="15" height="23" rx="1.5"/><ellipse cx="1.5" cy="-84" rx="12.5" ry="2.4"/>',
    none: '',
  }
  return `
  <g transform="translate(${x} ${y}) scale(${s * face} ${s})" fill="${INK}">
    ${leg(legs[0])}${leg(legs[1])}
    <g transform="rotate(${lean} 0 -36)">
      <path d="M-11 -28 Q-13 -56 -7 -68 L9 -68 Q15 -56 14 -28 Q1 -24 -11 -28Z"/>
      ${arm(armA, paper === 'A')}${arm(armB, paper === 'B')}
      <g transform="rotate(${head} 1 -70)">
        <rect x="-2.5" y="-76" width="7" height="10"/>
        <circle cx="1" cy="-81" r="8.5"/>
        <path d="M8 -84 L12.8 -79.5 L8.4 -77.5Z"/>
        ${hats[hat]}
      </g>
    </g>
  </g>`
}

function ground(y = GROUND) {
  return `<path d="M0 ${y} C50 ${y - 14} 110 ${y + 8} 170 ${y - 4} S260 ${y - 14} 300 ${y - 2} L300 ${H} L0 ${H}Z" fill="${INK}"/>`
}

/** Distant hills on a translucent layer, as shadow theatres stacked grey gauze for depth. */
function farHills(y = 340) {
  return `<path d="M0 ${y} C40 ${y - 30} 90 ${y - 34} 130 ${y - 12} S210 ${y - 44} 300 ${y - 18} L300 ${H} L0 ${H}Z" fill="${INK}" opacity="0.28"/>`
}

/** Onion-domed house with a minaret. Windows glow when `lit`. */
function domeHouse(x, y, lit = false) {
  const dome = (cx, base, w) =>
    `<path d="M${cx - w / 2} ${base} C${cx - w / 2} ${base - w * 0.62} ${cx - w * 0.06} ${base - w * 0.7} ${cx} ${base - w * 1.15} C${cx + w * 0.06} ${base - w * 0.7} ${cx + w / 2} ${base - w * 0.62} ${cx + w / 2} ${base}Z"/>`
  const glow = lit ? '#ffd98a' : INK
  const window = (wx, wy) =>
    `<path d="M${wx} ${wy} L${wx} ${wy - 9} Q${wx + 3.5} ${wy - 15} ${wx + 7} ${wy - 9} L${wx + 7} ${wy}Z" fill="${glow}"/>`
  return `<g fill="${INK}">
    <rect x="${x}" y="${y - 44}" width="58" height="48"/>
    ${dome(x + 29, y - 43, 42)}
    <rect x="${x + 28}" y="${y - 104}" width="2" height="14"/>
    <path d="M${x + 29} ${y - 112} a5 5 0 1 0 5 6 a4 4 0 1 1 -5 -6Z"/>
    <rect x="${x + 64}" y="${y - 84}" width="10" height="88"/>
    <rect x="${x + 61}" y="${y - 64}" width="16" height="4"/>
    ${dome(x + 69, y - 84, 14)}
    ${window(x + 9, y - 14)}${window(x + 25, y - 14)}${window(x + 41, y - 14)}${window(x + 65.5, y - 70)}
  </g>`
}

/** A cloud cut from paper, with curls and holes carved through it. */
function cloud(id, cx, cy, w, dir = 1) {
  seed = Math.round(cx * 7 + cy)
  const bumps = [
    [-0.4, 0.13],
    [-0.24, 0.2],
    [-0.04, 0.25],
    [0.18, 0.22],
    [0.36, 0.14],
  ]
  const fringe = Array.from({ length: 9 }, (_, i) => {
    const fx = -0.44 + i * 0.11
    return `<circle cx="${r1(cx + fx * w)}" cy="${r1(cy + w * 0.11)}" r="${r1(w * (0.045 + rand() * 0.02))}"/>`
  }).join('')
  const carve = [
    curl(cx - w * 0.2, cy - w * 0.02, w * 0.075, { dir: 1, w: 1.8, color: '#000' }),
    curl(cx + w * 0.12, cy - w * 0.06, w * 0.09, { dir: -1, w: 1.8, color: '#000' }),
    `<g fill="#000">${Array.from({ length: 6 }, (_, i) => `<circle cx="${r1(cx + (-0.33 + i * 0.13) * w)}" cy="${r1(cy + w * 0.08)}" r="1.8"/>`).join('')}</g>`,
  ].join('')
  return `<mask id="${id}-cloud${cx}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">
      <g fill="#fff">
        <rect x="${r1(cx - w * 0.45)}" y="${r1(cy - w * 0.04)}" width="${r1(w * 0.9)}" height="${r1(w * 0.14)}"/>
        ${bumps.map(([fx, fr]) => `<circle cx="${r1(cx + fx * w)}" cy="${cy}" r="${r1(fr * w)}"/>`).join('')}
        ${fringe}
      </g>
      ${carve}
    </mask>
    <rect width="${W}" height="${H}" fill="${INK}" mask="url(#${id}-cloud${cx})"/>
    ${curl(cx + dir * w * 0.55, cy + w * 0.02, w * 0.08, { dir, w: 2.4 })}
    ${curl(cx + dir * w * 0.49, cy - w * 0.17, w * 0.05, { dir: -dir, w: 1.8 })}`
}

function star(x, y, r) {
  const q = r * 0.24
  return `<path d="M${x} ${y - r} L${x + q} ${y - q} L${x + r} ${y} L${x + q} ${y + q} L${x} ${y + r} L${x - q} ${y + q} L${x - r} ${y} L${x - q} ${y - q}Z"/>`
}

/** A wind stream that ends in a curl. */
function gust(x, y, length, { amp = 6, w = 2.2 } = {}) {
  const pts = []
  for (let i = 0; i <= 30; i++) {
    const t = i / 30
    pts.push([x + t * length, y + Math.sin(t * Math.PI * 1.6) * amp])
  }
  const [ex, ey] = pts.at(-1)
  const tail = curl(ex + 7, ey - 7, 7, { dir: -1, w, start: Math.PI * 0.75, turns: 1.3 })
  return `<path d="M${pts.map((p) => p.map(r1).join(' ')).join(' L')}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>${tail}`
}

/** Ornamental label. Values are marked as examples so they don't read as live data. */
function cartouche(cx, cy, value) {
  return `<g>
    ${curl(cx - 60, cy, 9, { dir: -1, w: 2.4, start: 0 })}
    ${curl(cx + 60, cy, 9, { dir: 1, w: 2.4, start: Math.PI })}
    <rect x="${cx - 52}" y="${cy - 27}" width="104" height="54" rx="27" fill="${INK}"/>
    <text x="${cx}" y="${cy - 8}" text-anchor="middle" fill="${PAPER}" font-family="${FONT}" font-size="9" letter-spacing="1.6" opacity="0.8">EXAMPLE</text>
    <text x="${cx}" y="${cy + 17}" text-anchor="middle" fill="${PAPER}" font-family="${FONT}" font-size="23" font-weight="500">${value}</text>
  </g>`
}

function chart(points, { arrow = 'up' } = {}) {
  const [ax, ay] = points.at(-1)
  const [bx, by] = points.at(-2)
  const angle = (Math.atan2(ay - by, ax - bx) * 180) / Math.PI
  const grid = [110, 155, 200, 245]
    .map((gy) => `<line x1="34" x2="266" y1="${gy}" y2="${gy}" stroke="${INK}" stroke-dasharray="2 6" opacity="0.3"/>`)
    .join('')
  const markers = points
    .slice(1, -1)
    .map(([px, py]) => `<path d="M${px} ${py - 4.5} L${px + 4.5} ${py} L${px} ${py + 4.5} L${px - 4.5} ${py}Z"/>`)
    .join('')
  const [sx, sy] = points[0]
  return `${grid}
    <path d="${smooth(points)}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <g fill="${INK}">${markers}
      <path d="M0 0 L-15 -8 L-11 0 L-15 8Z" transform="translate(${ax} ${ay}) rotate(${r1(angle)})"/>
    </g>
    ${curl(sx - 6, sy + (arrow === 'up' ? 7 : -7), 7, { dir: arrow === 'up' ? 1 : -1, w: 2.6, start: -Math.PI / 2 })}`
}

/** A horseshoe arch over the exchange floor, its border pierced like lace. */
function archFrame(id) {
  const cx = 150
  const cy = 153.4
  const holes = []
  for (const [R, size] of [
    [148, 2.6],
    [160, 1.7],
  ]) {
    for (let a = 0; a <= 360; a += size > 2 ? 5.2 : 4.4) {
      const px = cx + Math.cos((a * Math.PI) / 180) * R
      const py = cy + Math.sin((a * Math.PI) / 180) * R
      if (py < 196) holes.push(`<circle cx="${r1(px)}" cy="${r1(py)}" r="${size}"/>`)
    }
  }
  for (let py = 206; py < 362; py += 13) {
    holes.push(`<circle cx="9" cy="${py}" r="2.6"/><circle cx="291" cy="${py}" r="2.6"/>`)
  }
  return `<mask id="${id}-arch" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">
      <rect width="${W}" height="${H}" fill="#fff"/>
      <path d="M18 390 L18 200 A140 140 0 1 1 282 200 L282 390Z" fill="#000"/>
      <g fill="#000">${holes.join('')}</g>
    </mask>
    <rect width="${W}" height="${H}" fill="${INK}" mask="url(#${id}-arch)"/>`
}

function lantern(x, y) {
  return `<g fill="${INK}">
    <rect x="${x - 0.8}" y="${y - 40}" width="1.6" height="22"/>
    <path d="M${x - 8} ${y - 14} Q${x} ${y - 26} ${x + 8} ${y - 14}Z"/>
    <path d="M${x - 7} ${y - 14} L${x + 7} ${y - 14} L${x + 5} ${y + 4} L${x - 5} ${y + 4}Z"/>
    <path d="M${x - 5} ${y + 4} L${x + 5} ${y + 4} L${x} ${y + 12}Z"/>
  </g>`
}

/** A sheet of paper caught mid-air. */
function slip(x, y, angle) {
  return `<rect x="-4.5" y="-6" width="9" height="12" rx="1" transform="translate(${x} ${y}) rotate(${angle})" fill="${INK}"/>`
}

// ---- Card ----------------------------------------------------------------

function card({ id, title, label, tint: [light, dark], art }) {
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}. ${label}">
    <defs>
      <radialGradient id="${id}-sky" cx="50%" cy="36%" r="78%">
        <stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/>
      </radialGradient>
      <radialGradient id="${id}-vignette" cx="50%" cy="45%" r="75%">
        <stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.42"/>
      </radialGradient>
      <filter id="${id}-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#${id}-sky)"/>
    ${art(id)}
    <text x="150" y="428" text-anchor="middle" fill="${PAPER}" font-family="${FONT}" font-size="22" font-weight="500">${title}</text>
    <rect width="${W}" height="${H}" fill="url(#${id}-vignette)"/>
    <rect width="${W}" height="${H}" filter="url(#${id}-grain)" opacity="0.13" style="mix-blend-mode:multiply"/>
  </svg>`
}

// ---- Weather -------------------------------------------------------------

function sun(x, y) {
  const rays = Array.from({ length: 14 }, (_, i) => {
    const a = (i * 360) / 14
    return `<path d="M0 -44 L5 -175 L-5 -175Z" transform="translate(${x} ${y}) rotate(${a})"/>`
  }).join('')
  return `<g fill="#fff6dc" opacity="0.5">${rays}</g>
    <circle cx="${x}" cy="${y}" r="52" fill="#fff6dc" opacity="0.35"/>
    <circle cx="${x}" cy="${y}" r="38" fill="#fff6dc"/>`
}

function moon(id, x, y) {
  return `<mask id="${id}-moon"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="${x + 15}" cy="${y - 10}" r="30" fill="#000"/></mask>
    <circle cx="${x}" cy="${y}" r="58" fill="#f4f1e4" opacity="0.12"/>
    <circle cx="${x}" cy="${y}" r="34" fill="#f4f1e4" mask="url(#${id}-moon)"/>`
}

const weather = {
  title: 'Weather',
  beats: [
    {
      name: 'Clouds part',
      note: 'Morning light breaks through. The temperature sits in a label marked as an example.',
      label: 'Clouds part to reveal the morning sun over a domed house and a lacy tree. Example temperature 72°F.',
      tint: ['#ffe6a8', '#d47f35'],
      art: (id) => `${sun(150, 152)}
        ${cloud(id, 40, 156, 136, -1)}${cloud(id, 264, 132, 128, 1)}
        ${farHills()}${ground()}
        ${tree(64, GROUND - 2, { size: 74 })}
        ${domeHouse(196, GROUND + 4)}
        ${cartouche(84, 54, '72°F')}`,
    },
    {
      name: 'Sun becomes moon',
      note: 'The sun shrinks into a crescent and the sky turns to night. Windows light up.',
      label: 'A crescent moon and stars over the same house, its windows lit. Example temperature 54°F.',
      tint: ['#afc2ee', '#33427a'],
      art: (id) => `${moon(id, 168, 118)}
        <g fill="#f4f1e4">${star(52, 150, 5)}${star(96, 196, 3.5)}${star(238, 186, 4.5)}${star(262, 82, 3)}${star(214, 54, 3.5)}${star(120, 104, 2.5)}</g>
        ${farHills()}${ground()}
        ${tree(64, GROUND - 2, { size: 74 })}
        ${domeHouse(196, GROUND + 4, true)}
        ${cartouche(84, 54, '54°F')}`,
    },
    {
      name: 'Wind',
      note: 'The tree bends, leaves fly and a walker loses their hat.',
      label: 'Wind bends the tree and blows leaves across the sky. A walker leans into it as their hat flies off. Example temperature 61°F.',
      tint: ['#c9e6cb', '#4e8a70'],
      art: () => `${farHills()}${ground()}
        ${gust(-10, 150, 120)}${gust(70, 210, 150, { amp: 8 })}${gust(130, 118, 110, { amp: 5 })}
        <g fill="${INK}">${leaf(140, 180, 70, 12)}${leaf(186, 160, 120, 11)}${leaf(236, 224, 40, 12)}${leaf(262, 146, 100, 10)}${leaf(112, 250, 80, 11)}${leaf(150, 228, 150, 12)}</g>
        ${tree(64, GROUND - 2, { size: 72, bend: 9 })}
        ${domeHouse(214, GROUND + 4)}
        ${person({ x: 166, face: -1, hat: 'none', lean: 18, head: 4, armA: [138, 12], armB: [-40, -50], legs: [-22, 20] })}
        <path d="M-8 -83 Q-8 -98 2 -98 Q12 -98 12 -83Z M-11 -83 h26 v2.4 h-26Z" fill="${INK}" transform="translate(200 290) rotate(32) scale(0.95)"/>
        ${curl(226, 196, 7, { dir: -1, w: 1.8 })}${curl(236, 212, 4, { dir: 1, w: 1.4 })}
        ${cartouche(84, 54, '61°F')}`,
    },
  ],
}

// ---- Business & markets --------------------------------------------------

const traders = (poses) => poses.map((pose) => person(pose)).join('')

const markets = {
  title: 'Business & markets',
  beats: [
    {
      name: 'The chart climbs',
      note: 'Traders under a pierced arch watch a line rise. One points, one reads the news.',
      label: 'On an exchange floor under a horseshoe arch, traders watch a chart line climb. Example change +1.2%.',
      tint: ['#f8d3b8', '#b9583e'],
      art: (id) => `${chart([[44, 236], [72, 222], [98, 228], [126, 196], [152, 204], [178, 166], [204, 174], [230, 128], [254, 98]])}
        ${ground()}
        ${traders([
          { x: 54, armA: [-138, -12], armB: [12, -8] },
          { x: 112, hat: 'top', s: 1, armA: [-62, -62], armB: [6, -6], paper: 'A' },
          { x: 192, face: -1, armA: [-96, -34], armB: [14, -6] },
          { x: 248, face: -1, s: 0.9, armA: [-150, -18], armB: [8, -10], paper: 'A' },
        ])}
        ${archFrame(id)}${lantern(150, 52)}
        ${cartouche(84, 104, '+1.2%')}`,
    },
    {
      name: 'Hands go up',
      note: 'The line peaks. The floor erupts, arms raised and papers thrown into the air.',
      label: 'The chart peaks and the traders throw up their arms. Papers fly into the air. Example change +3.4%.',
      tint: ['#ffe6a0', '#c8862c'],
      art: (id) => `${chart([[44, 246], [74, 212], [102, 222], [132, 170], [160, 152], [186, 136], [212, 106], [236, 114], [254, 88]])}
        ${slip(64, 170, 20)}${slip(112, 128, -30)}${slip(206, 200, 50)}${slip(170, 96, 12)}${slip(246, 166, -18)}${slip(150, 222, 70)}
        ${ground()}
        ${traders([
          { x: 54, armA: [-138, -14], armB: [142, 14], legs: [10, -12] },
          { x: 112, hat: 'top', s: 1, armA: [-132, -22], armB: [146, 10], paper: 'A' },
          { x: 192, face: -1, armA: [-142, -10], armB: [138, 18] },
          { x: 248, face: -1, s: 0.9, armA: [-136, -18], armB: [144, 8], paper: 'A' },
        ])}
        ${archFrame(id)}${lantern(150, 52)}
        ${cartouche(84, 104, '+3.4%')}`,
    },
    {
      name: 'The chart dips',
      note: 'Dusk. The line turns down, heads drop and a paper lies on the floor.',
      label: 'At dusk the chart line falls and the traders slump, one holding their head. Example change −0.8%.',
      tint: ['#d6c7ea', '#5e4b86'],
      art: (id) => `${chart([[44, 200], [72, 178], [100, 188], [128, 146], [156, 138], [182, 162], [208, 196], [232, 214], [254, 240]], { arrow: 'down' })}
        ${ground()}
        ${slip(226, GROUND - 4, 78)}
        ${traders([
          { x: 54, head: 12, armA: [-140, -83], armB: [-128, -96] },
          { x: 112, hat: 'top', s: 1, lean: 14, head: 18, armA: [-6, 0], armB: [8, 0] },
          { x: 192, face: -1, head: 14, lean: 6, armA: [-140, -83], armB: [4, 0] },
          { x: 250, face: -1, s: 0.9, lean: 10, head: 22, armA: [-20, -40], armB: [-10, -50] },
        ])}
        ${archFrame(id)}${lantern(150, 52)}
        ${cartouche(84, 104, '−0.8%')}`,
    },
  ],
}

// ---- Page ----------------------------------------------------------------

document.getElementById('scenes').innerHTML = [weather, markets]
  .map(
    (topic, t) => `<section>
      <h2>${topic.title}</h2>
      <div class="beats">${topic.beats
        .map(
          (beat, i) => `<figure>
            <div class="card">${card({ id: `c${t}${i}`, title: topic.title, label: beat.label, tint: beat.tint, art: beat.art })}</div>
            <figcaption><b>${i + 1}. ${beat.name}</b>${beat.note}</figcaption>
          </figure>`,
        )
        .join('')}</div>
    </section>`,
  )
  .join('')
