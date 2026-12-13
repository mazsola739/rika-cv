/**
 * Makes the downloadable PDFs: every version × language of the built site (dist/), printed by headless Chromium onto
 * A4 pages – the desktop layout (1180 CSS px wide) scaled to the paper's width, vector text, no switches.
 * Written to dist/cv/Erika-Rostas-CV-<mode>-<lang>.pdf, which the PDF button of the toolbar links to (Toolbar.tsx).
 *
 * Then the plain-text pro CV (`?view=text`, PlainCv.tsx) in both languages: one column, standard section titles, real
 * links, no graphics – as dist/cv/Erika-Rostas-CV-text-<lang>.pdf (the toolbar's Text button) and as static HTML,
 * dist/cv/text-<lang>.html, which works without JavaScript.
 *
 * Usage (after `bun run build`): bun run pdf
 *
 * Private copies with the real phone number: `bun run pdf:private`. The number is read from cv.local/phone.txt (one
 * line, e.g. +36 30 123 4567) and written into the printed page only – it never goes into the site, the bundle or
 * git. Pro and plain-text PDFs, both languages, into cv.local/ (git-ignored, like every *.local path): to attach
 * when applying to a company directly. The public site and its PDFs keep the number masked.
 * Uses Playwright's own Chromium when it is installed (CI: `bunx playwright install chromium`), otherwise the Chrome
 * or Edge installed on the computer.
 */
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'
import { chromium } from 'playwright'

const DIST = resolve('dist')
const PRIVATE = process.argv.includes('--private')
const OUT = PRIVATE ? resolve('cv.local') : join(DIST, 'cv')
const PHONE_FILE = join(resolve('cv.local'), 'phone.txt')
const PHONE = PRIVATE && existsSync(PHONE_FILE) ? readFileSync(PHONE_FILE, 'utf8').trim() : ''
if (PRIVATE && !PHONE) {
  console.error(`The phone number is missing: put it in ${PHONE_FILE} (one line).`)
  process.exit(1)
}
/** Layout width of the PDF in CSS px: the desktop layout, as wide as the page gets on screen. */
const LAYOUT_WIDTH = 1180
const MM = 96 / 25.4 // CSS px per millimetre
/** A4 (210 × 297 mm), printed at this scale so the layout is LAYOUT_WIDTH wide. */
const SCALE = (210 * MM) / LAYOUT_WIDTH
/** Height of a page in layout px: the first one whole, the others below their 12 mm top margin (@page in index.css). */
const FIRST_PAGE = (297 * MM) / SCALE
const NEXT_PAGE = ((297 - 12) * MM) / SCALE

const VERSIONS = [
  ['pro', 'en'],
  ['pro', 'hu'],
  ['fun', 'en'],
  ['fun', 'hu'],
].filter(([mode]) => !PRIVATE || mode === 'pro')

/**
 * Private copies only: the masked phone number (and its "on request" note) on the page, or the "Phone: available on
 * request" line of the plain-text CV, becomes the real number.
 */
const showPhone = (page) =>
  page.evaluate((phone) => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const nodes = []
    while (walker.nextNode()) nodes.push(walker.currentNode)
    for (const node of nodes) {
      const text = node.textContent ?? ''
      if (text.includes('••')) {
        node.textContent = phone
        // the note line under it ("Available on request")
        node.parentElement?.nextElementSibling?.remove()
      } else if (/^(Phone: available on request|Telefon: kérésre)/.test(text)) {
        node.textContent = text.replace(/available on request|kérésre/, phone)
      }
    }
  }, PHONE)

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
}

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/ is missing – run `bun run build` first.')
  process.exit(1)
}

/** A tiny static server for dist/ (the site uses relative URLs, so it works from any path). */
const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname)
  let file = normalize(join(DIST, path))
  if (!file.startsWith(DIST)) {
    response.writeHead(403).end()
    return
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
  if (!existsSync(file)) {
    response.writeHead(404).end()
    return
  }
  response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
  createReadStream(file).pipe(response)
})
await new Promise((done) => server.listen(0, '127.0.0.1', done))
const { port } = server.address()

async function launch() {
  try {
    return await chromium.launch()
  } catch {
    for (const channel of ['chrome', 'msedge']) {
      try {
        return await chromium.launch({ channel })
      } catch {
        // try the next one
      }
    }
    throw new Error('No Chromium found: run `bunx playwright install chromium`, or install Chrome.')
  }
}

const countPages = (pdf) => pdf.toString('latin1').match(/\/Type\s*\/Page(?![a-z])/g)?.length ?? 0

/** Lets the page settle (fonts, images, the fun page rainbow measured again). */
const settle = (page) =>
  page.evaluate(async () => {
    await document.fonts.ready
    // only the images on the page: a lazy one in a hidden copy (display: none, VersionSlot.tsx) never loads, and
    // waiting for it would never end
    const shown = [...document.images].filter((image) => image.getClientRects().length)
    await Promise.all(shown.map((image) => image.decode().catch(() => {})))
    window.dispatchEvent(new Event('resize'))
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
  })

/**
 * Turns every [data-pdf-picture] element (the skill rings, Skills.tsx) into a sharp picture of itself, so its words and
 * numbers are drawn, not text: text readers of the PDF (applicant tracking systems, AI) don't take them as data.
 */
async function drawAsPictures(page) {
  for (const element of await page.$$('[data-pdf-picture]')) {
    // the other version, stacked behind the shown one (VersionSlot.tsx), is not printed
    if (!(await element.isVisible())) continue
    const png = await element.screenshot({ omitBackground: true, animations: 'disabled' })
    await element.evaluate((node, src) => {
      const { width, height } = node.getBoundingClientRect()
      const picture = document.createElement('img')
      picture.src = src
      picture.alt = ''
      picture.style.cssText = `display: block; width: ${width}px; height: ${height}px;`
      node.replaceWith(picture)
    }, `data:image/png;base64,${png.toString('base64')}`)
  }
  await settle(page)
}

/**
 * The line between two jobs (data-entry-line) is hidden where a page break falls between it and the end of its entry:
 * the entry is then printed on the next page (entries are never split), and the line would be left alone at its top.
 */
const hideLinesAtBreaks = (page) =>
  page.evaluate(
    ({ first, next }) => {
      for (const line of document.querySelectorAll('[data-entry-line]')) {
        const top = line.getBoundingClientRect().top + window.scrollY
        const bottom = line.parentElement.getBoundingClientRect().bottom + window.scrollY
        for (let edge = first; edge < bottom; edge += next) if (top < edge) line.style.visibility = 'hidden'
      }
    },
    { first: FIRST_PAGE, next: NEXT_PAGE },
  )

const print = (page) => page.pdf({ format: 'A4', scale: SCALE, printBackground: true })

const browser = await launch()
try {
  mkdirSync(OUT, { recursive: true })
  for (const [mode, lang] of VERSIONS) {
    // 3x pixels: the pictures of drawAsPictures stay sharp on paper.
    const page = await browser.newPage({ viewport: { width: LAYOUT_WIDTH, height: 1000 }, deviceScaleFactor: 3 })
    await page.goto(`http://127.0.0.1:${port}/?mode=${mode}&lang=${lang}`, { waitUntil: 'networkidle' })
    // Print layout before measuring, so the fun page rainbow is coloured for the page as it will be printed.
    await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' })
    await settle(page)
    if (PRIVATE) await showPhone(page)
    await drawAsPictures(page)
    await hideLinesAtBreaks(page)

    // First print: how many pages. Then make the page exactly that many pages high, so the footer and the bottom-left
    // shapes sit at the bottom of the last page (data-pdf in index.css) – unless that would add a page.
    const plain = await print(page)
    const pages = countPages(plain)
    await page.evaluate((height) => {
      document.documentElement.style.setProperty('--pdf-height', `${height}px`)
      document.documentElement.dataset.pdf = ''
    }, FIRST_PAGE + (pages - 1) * NEXT_PAGE - 1)
    await settle(page)
    let pdf = await print(page)
    if (countPages(pdf) !== pages) pdf = plain

    const file = join(OUT, `Erika-Rostas-CV-${mode}-${lang}.pdf`)
    writeFileSync(file, pdf)
    console.log(`${file}: ${pages} pages, ${Math.round(pdf.length / 1024)} KB${pdf === plain ? ' (footer left in place)' : ''}`)
    await page.close()
  }

  for (const lang of ['en', 'hu']) {
    const page = await browser.newPage({ viewport: { width: 900, height: 1200 } })
    await page.goto(`http://127.0.0.1:${port}/?view=text&lang=${lang}`, { waitUntil: 'networkidle' })
    await page.emulateMedia({ media: 'print' })
    await settle(page)
    if (PRIVATE) await showPhone(page)
    const pdf = await page.pdf({ format: 'A4', margin: { top: '16mm', bottom: '16mm', left: '16mm', right: '16mm' } })
    const file = join(OUT, `Erika-Rostas-CV-text-${lang}.pdf`)
    writeFileSync(file, pdf)
    console.log(`${file}: ${countPages(pdf)} pages, ${Math.round(pdf.length / 1024)} KB`)

    if (PRIVATE) {
      await page.close()
      continue
    }

    // The same page as static HTML: no scripts and no app stylesheet (the plain CV brings its own styles).
    const html = (await page.content())
      .replace(/<script\b[\s\S]*?<\/script>/g, '')
      .replace(/<link\b[^>]*rel="(?:stylesheet|modulepreload)"[^>]*>/g, '')
      .replace('href="./favicon.svg"', 'href="../favicon.svg"')
      .replace(/<div id="root">/, '<div>')
    writeFileSync(join(OUT, `text-${lang}.html`), `<!doctype html>\n${html.replace(/^<!DOCTYPE html>/i, '')}`)
    await page.close()
  }
} finally {
  await browser.close()
  server.close()
}
