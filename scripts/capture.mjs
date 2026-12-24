// Records stills and GIFs of the app for the design log.
//
//   npm run capture            every iteration in design-log/iterations.json
//   npm run capture -- 02      only folders starting with "02"
//
// A "ref" is any git commit or tag. Use "working" to capture uncommitted code.
// An iteration with a "page" (a path such as "explorations/silhouette-cards/")
// is a draft page: each element with the class "card" is saved as a still.
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import gifenc from 'gifenc'
import { chromium } from 'playwright-core'
import { PNG } from 'pngjs'
import { createServer } from 'vite'

const { GIFEncoder, quantize, applyPalette } = gifenc
const root = path.resolve(import.meta.dirname, '..')
const PHONE = { width: 390, height: 844 }
const PICKS = ['Top stories', 'Technology & AI', 'Science & health']

// ---- What to capture. Edit this part to change the shots. ----------------

async function story({ page, still, gif, tap, drag, pause }) {
  const button = (name) => page.getByRole('button', { name, exact: true })

  await gif('select-topics', async () => {
    for (const topic of PICKS) await tap(button(topic))
  })
  await still('1-topics')
  // Only the carousel design scrolls sideways; show the cards that have art.
  const group = page.getByRole('group', { name: 'Topics' })
  if (await group.evaluate((el) => el.scrollWidth > el.clientWidth)) {
    await button('Business & markets').scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
    await still('1b-carousel-business')
    await button('Weather').scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
    await still('1c-carousel-weather')
  }
  await tap(button('Continue'))

  await still('2-priorities')
  await gif('rank-by-drag', async () => {
    // Matches the drag handle's label in both the first and the later design.
    const row = (topic) => page.getByRole('button', { name: new RegExp(`Reorder ${topic}|^${topic}, ranked`) })
    await drag(row(PICKS[0]), row(PICKS[2]))
  })

  const up = button(`Move ${PICKS[0]} up`)
  if (await up.count()) {
    await gif('rank-by-arrows', async () => {
      await tap(up)
      await tap(up)
    })
    // Put the order back, off camera, so every iteration ends on the same result.
    const down = button(`Move ${PICKS[0]} down`)
    await tap(down)
    await tap(down)
  }
  await tap(button('Continue'))

  await gif('choose-length', async () => {
    await tap(page.getByText('5 min', { exact: true }))
    await pause(400)
    await tap(page.getByText('15 min', { exact: true }))
  })
  await still('3-length')

  await gif('finish', async () => {
    await tap(button('Finish'))
    await pause(600)
  })
  await still('4-ready')

  // Only designs with a player have this button.
  const play = button('Play my brief')
  if (await play.count()) {
    await tap(play)
    await still('5-player')
    await gif('play-and-skip', async () => {
      await tap(button('Play'))
      await pause(2500)
      await tap(button('Next story'))
      await pause(600)
      await tap(button('Pause'))
    })
    await tap(button('Read the text'))
    await pause(600)
    await still('5b-player-text')
  }
}

/** Draft pages: one still per card, named after its figure caption. */
async function cards({ page, outDir }) {
  const figures = await page.locator('figure').all()
  for (const [i, figure] of figures.entries()) {
    const caption = (await figure.locator('b').textContent()) ?? `card ${i + 1}`
    const heading = figure.locator('xpath=ancestor::section//h2')
    const topic = (await heading.count()) ? await heading.textContent() : 'card'
    const name = `${topic}-${caption}`.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    await figure.locator('.card').screenshot({ path: path.join(outDir, `${name}.png`) })
  }
}

// ---- Recording machinery ------------------------------------------------

const pause = (ms) => new Promise((done) => setTimeout(done, ms))

/** A dot that follows the pointer, so viewers can see what was touched. */
function showPointer() {
  addEventListener('DOMContentLoaded', () => {
    const dot = document.createElement('div')
    dot.style.cssText =
      'position:fixed;z-index:9999;width:32px;height:32px;margin:-16px;border-radius:50%;background:rgba(29,27,32,.28);pointer-events:none;display:none'
    document.body.append(dot)
    addEventListener('mousemove', (e) => {
      Object.assign(dot.style, { display: 'block', left: `${e.clientX}px`, top: `${e.clientY}px` })
    }, true)
    window.hidePointer = () => (dot.style.display = 'none')
  })
}

function helpers(page, outDir) {
  const centre = async (locator) => {
    await locator.scrollIntoViewIfNeeded()
    const box = await locator.boundingBox()
    return [box.x + box.width / 2, box.y + box.height / 2]
  }

  return {
    page,
    pause,
    async tap(locator) {
      await page.mouse.move(...(await centre(locator)), { steps: 8 })
      await page.mouse.down()
      await pause(120)
      await page.mouse.up()
      await pause(500)
    },
    async drag(from, to) {
      const start = await centre(from)
      const [, endY] = await centre(to)
      await page.mouse.move(...start, { steps: 8 })
      await page.mouse.down()
      await pause(200)
      await page.mouse.move(start[0], endY + 8, { steps: 30 })
      await pause(300)
      await page.mouse.up()
      await pause(600)
    },
    async still(name) {
      await page.evaluate(() => window.hidePointer())
      await page.mouse.move(0, 0)
      await page.evaluate(() => {
        window.hidePointer()
        document.activeElement?.blur()
      })
      await pause(700)
      await page.screenshot({ path: path.join(outDir, `${name}.png`) })
    },
    async gif(name, actions) {
      const frames = []
      let recording = true
      const camera = (async () => {
        while (recording) {
          const at = Date.now()
          frames.push({ at, png: await page.screenshot({ scale: 'css' }) })
          await pause(Math.max(0, 70 - (Date.now() - at)))
        }
      })()
      await pause(500)
      await actions()
      await pause(900)
      recording = false
      await camera
      writeGif(path.join(outDir, `${name}.gif`), frames)
    },
  }
}

function writeGif(file, frames) {
  // Merge identical frames into one longer frame to keep files small.
  const unique = frames.filter((frame, i) => i === 0 || !frame.png.equals(frames[i - 1].png))
  const gif = GIFEncoder()
  unique.forEach((frame, i) => {
    const { data, width, height } = PNG.sync.read(frame.png)
    const palette = quantize(data, 256)
    const delay = (unique[i + 1]?.at ?? frames.at(-1).at + 1200) - frame.at
    gif.writeFrame(applyPalette(data, palette), width, height, { palette, delay })
  })
  gif.finish()
  writeFileSync(file, gif.bytes())
}

// ---- Run each iteration -------------------------------------------------

const git = (...args) => execFileSync('git', args, { cwd: root, stdio: 'pipe' })
const only = process.argv[2] ?? ''
const iterations = JSON.parse(readFileSync(path.join(root, 'design-log/iterations.json'), 'utf8'))
  .filter((it) => it.folder.startsWith(only))
if (!iterations.length) throw new Error(`No iteration folder starts with "${only}"`)

const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const { folder, ref, page: draftPage } of iterations) {
    const temp = mkdtempSync(path.join(tmpdir(), 'capture-'))
    let source = root
    let server
    try {
      if (ref !== 'working') {
        source = path.join(temp, 'source')
        git('worktree', 'add', '--detach', source, ref)
        symlinkSync(path.join(root, 'node_modules'), path.join(source, 'node_modules'))
      }
      server = await createServer({
        root: source,
        cacheDir: path.join(temp, 'cache'),
        logLevel: 'error',
        server: { port: 5199, fs: { strict: false } },
      })
      await server.listen()

      const outDir = path.join(root, 'design-log', folder)
      mkdirSync(outDir, { recursive: true })
      const context = await browser.newContext({ viewport: PHONE, deviceScaleFactor: 2 })
      await context.addInitScript(showPointer)
      const page = await context.newPage()
      if (draftPage) {
        await page.setViewportSize({ width: 860, height: 1200 })
        await page.goto(server.resolvedUrls.local[0] + draftPage, { waitUntil: 'networkidle' })
        await cards({ page, outDir })
      } else {
        await page.goto(server.resolvedUrls.local[0], { waitUntil: 'networkidle' })
        await story(helpers(page, outDir))
      }
      await context.close()
      console.log(`captured ${folder} (${ref})`)
    } finally {
      await server?.close()
      if (source !== root) git('worktree', 'remove', '--force', source)
      rmSync(temp, { recursive: true, force: true })
    }
  }
} finally {
  await browser.close()
}
