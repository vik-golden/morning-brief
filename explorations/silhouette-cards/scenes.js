// Draft topic cards, iteration 4: quiet, tonal silhouettes in the spirit of
// Iverson's Poppy work. People come from a Figma silhouette library and are
// used as masks, so each one can take a soft gradient instead of flat black.
// Everything stays in the app's purple tints for now.
import '@fontsource/roboto/latin-400.css'
import '@fontsource/roboto/latin-500.css'

const W = 300
const H = 460
const FONT = 'Roboto, system-ui, sans-serif'

// Width / height of each figure, from its SVG.
const FIGURES = {
  'hand-behind-head': 74.97 / 210.31,
  'walking-coat': 112 / 236,
  'hat-coat-wind': 115 / 248,
  'reading-paper': 94.66 / 216.72,
  'phone-call': 85.94 / 222.23,
  laptop: 88.2 / 217.21,
  'hand-on-head': 93 / 248,
}

const r1 = (n) => Math.round(n * 10) / 10

// ---- Pieces --------------------------------------------------------------

/** A library figure, filled with a vertical gradient. Feet may run off the card, as in a cropped photo. */
function person(id, name, { x, top, height, colors: [from, to], flip = false, opacity = 1 }) {
  const width = height * FIGURES[name]
  const key = `${id}-${name}`
  const mirror = flip ? ` transform="translate(${r1(2 * x + width)} 0) scale(-1 1)"` : ''
  return `<linearGradient id="${key}-fill" gradientUnits="userSpaceOnUse" x1="0" y1="${top}" x2="0" y2="${top + height * 0.8}">
      <stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <mask id="${key}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}" style="mask-type:alpha">
      <image href="figures/${name}.svg" x="${r1(x)}" y="${top}" width="${r1(width)}" height="${height}" preserveAspectRatio="none"${mirror}/>
    </mask>
    <rect width="${W}" height="${H}" fill="url(#${key}-fill)" mask="url(#${key})" opacity="${opacity}"/>`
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

/** A thin market line with a dot on the latest value. */
function chart(points, color = '#ffffff') {
  const line = smooth(points)
  const [ex, ey] = points.at(-1)
  return `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>
    <circle cx="${ex}" cy="${ey}" r="9" fill="${color}" opacity="0.25"/>
    <circle cx="${ex}" cy="${ey}" r="4" fill="${color}"/>`
}

/** Light bleeding through, like a lens flare in a photograph. */
const glow = (x, y, r, color, opacity = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${opacity}"/>`

function gust(x, y, length, bow, opacity) {
  return `<path d="M${x} ${y} q${length / 2} ${bow} ${length} 0" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="${opacity}"/>`
}

const leaf = (x, y, angle, color) =>
  `<ellipse cx="0" cy="0" rx="5" ry="2.2" fill="${color}" transform="translate(${x} ${y}) rotate(${angle})"/>`

// ---- Card ----------------------------------------------------------------

/**
 * `sky` is the background gradient, top to bottom. `glows` are blurred light
 * sources behind everything. `ink` is the text color, chosen per card for contrast.
 */
function card({ id, title, label, value, sky: [top, bottom], glows = '', ink, art }) {
  const chipFill = ink === '#ffffff' ? '#ffffff' : '#21005d'
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}. ${label}">
    <defs>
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
    <g filter="url(#${id}-blur)">${glows}</g>
    ${art(id)}
    <text x="24" y="50" fill="${ink}" font-family="${FONT}" font-size="26" font-weight="500">${title}</text>
    <g transform="translate(24 66)">
      <rect width="${value.length * 7.6 + 76}" height="28" rx="14" fill="${chipFill}" opacity="0.14"/>
      <text x="12" y="18.5" fill="${ink}" font-family="${FONT}" font-size="13"><tspan font-weight="500">${value}</tspan><tspan opacity="0.75"> · Example</tspan></text>
    </g>
    <rect width="${W}" height="${H}" filter="url(#${id}-grain)" opacity="0.16" style="mix-blend-mode:overlay"/>
  </svg>`
}

// ---- Weather -------------------------------------------------------------

const weather = {
  title: 'Weather',
  beats: [
    {
      name: 'Morning sun',
      note: 'Warm light from the upper right. Someone stretches into the day.',
      label: 'Soft morning light. A person stretches with a hand behind their head. Example temperature 72°F.',
      value: '72°F',
      sky: ['#f3edff', '#b69df8'],
      ink: '#21005d',
      glows: `${glow(232, 120, 120, '#ffffff', 0.95)}${glow(40, 420, 140, '#7f67be', 0.55)}`,
      art: (id) => `${glow(232, 120, 34, '#ffffff')}
        ${person(id, 'hand-behind-head', { x: 54, top: 150, height: 400, colors: ['#6750a4', '#381e72'] })}`,
    },
    {
      name: 'Night',
      note: 'The light turns to a crescent and the walk home begins.',
      label: 'A crescent moon in a deep purple sky. A person in a long coat walks home. Example temperature 54°F.',
      value: '54°F',
      sky: ['#381e72', '#14002e'],
      ink: '#ffffff',
      glows: `${glow(222, 122, 90, '#b69df8', 0.55)}${glow(60, 440, 120, '#4f378b', 0.6)}`,
      art: (id) => `<mask id="${id}-moon" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">
          <circle cx="222" cy="122" r="22" fill="#fff"/><circle cx="232" cy="114" r="19" fill="#000"/>
        </mask>
        <rect width="${W}" height="${H}" fill="#eaddff" mask="url(#${id}-moon)"/>
        <g fill="#eaddff">${[[64, 132, 1.2], [146, 98, 0.9], [268, 186, 1], [180, 172, 0.8], [252, 60, 0.9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" opacity="0.7"/>`).join('')}</g>
        ${person(id, 'walking-coat', { x: 70, top: 170, height: 380, colors: ['#0b001f', '#05000f'] })}`,
    },
    {
      name: 'Wind',
      note: 'A coat and hat caught mid-gust, a few leaves passing through.',
      label: 'A person in a hat and long coat braces against the wind as leaves blow past. Example temperature 61°F.',
      value: '61°F',
      sky: ['#e8def8', '#9a82db'],
      ink: '#21005d',
      glows: `${glow(250, 330, 130, '#ffffff', 0.6)}${glow(30, 150, 110, '#ccc2dc', 0.7)}`,
      art: (id) => `${gust(-10, 160, 150, -10, 0.55)}${gust(110, 214, 200, 12, 0.4)}${gust(40, 262, 120, -8, 0.35)}
        ${leaf(150, 150, 20, '#4f378b')}${leaf(232, 196, -30, '#4f378b')}${leaf(196, 280, 50, '#381e72')}${leaf(262, 246, 10, '#381e72')}
        ${person(id, 'hat-coat-wind', { x: 40, top: 160, height: 390, colors: ['#4f378b', '#21005d'] })}`,
    },
  ],
}

// ---- Business & markets --------------------------------------------------

const markets = {
  title: 'Business & markets',
  beats: [
    {
      name: 'The chart climbs',
      note: 'Reading the morning paper while the line rises behind.',
      label: 'A person reads a newspaper as a market line climbs behind them. Example change +1.2%.',
      value: '+1.2%',
      sky: ['#f3edff', '#a990e8'],
      ink: '#21005d',
      glows: `${glow(240, 160, 110, '#ffffff', 0.9)}${glow(20, 420, 130, '#7f67be', 0.5)}`,
      art: (id) => `${chart([[0, 300], [40, 286], [76, 292], [112, 252], [148, 262], [184, 214], [220, 222], [256, 168], [276, 150]])}
        ${person(id, 'reading-paper', { x: 30, top: 168, height: 390, colors: ['#6750a4', '#381e72'] })}`,
    },
    {
      name: 'Busy floor',
      note: 'The line peaks. Calls go out, screens open.',
      label: 'Two people at work as a market line peaks, one on the phone and one holding a laptop. Example change +3.4%.',
      value: '+3.4%',
      sky: ['#d0bcff', '#6750a4'],
      ink: '#21005d',
      glows: `${glow(230, 130, 110, '#ffffff', 0.75)}${glow(40, 300, 100, '#eaddff', 0.5)}`,
      art: (id) => `${chart([[0, 280], [36, 250], [72, 262], [108, 206], [144, 188], [180, 166], [214, 130], [244, 138], [276, 112]])}
        ${person(id, 'laptop', { x: 168, top: 196, height: 340, colors: ['#4f378b', '#381e72'], opacity: 0.85 })}
        ${person(id, 'phone-call', { x: 34, top: 172, height: 380, colors: ['#381e72', '#1d0047'] })}`,
    },
    {
      name: 'The chart dips',
      note: 'Dusk. The line slides and a hand goes to the head.',
      label: 'At dusk a market line falls. A person stands with a hand on their head. Example change −0.8%.',
      value: '−0.8%',
      sky: ['#625b71', '#1d1b20'],
      ink: '#ffffff',
      glows: `${glow(220, 170, 100, '#ccc2dc', 0.45)}${glow(30, 430, 120, '#4a4458', 0.6)}`,
      art: (id) => `${chart([[0, 200], [36, 182], [72, 192], [108, 158], [144, 150], [180, 178], [214, 222], [244, 244], [276, 272]], '#e8def8')}
        ${person(id, 'hand-on-head', { x: 62, top: 166, height: 390, colors: ['#1d1b20', '#0d0b0e'] })}`,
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
            <div class="card">${card({ id: `c${t}${i}`, title: topic.title, ...beat })}</div>
            <figcaption><b>${i + 1}. ${beat.name}</b>${beat.note}</figcaption>
          </figure>`,
        )
        .join('')}</div>
    </section>`,
  )
  .join('')
