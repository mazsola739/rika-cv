import { useLayoutEffect, type RefObject } from 'react'

/**
 * Number of colour stops of the page ombre, evenly spread from the topmost coloured element to the lowest one: `--ombre-0` …
 * `--ombre-8` in index.css – a rainbow in the fun version, black to dark grey in the pro one.
 */
const STOPS = 9

/**
 * Page ombre: every `[data-ombre]` element inside `page` gets the colour of its height on the page, so everything on
 * the same horizontal band shares one colour. Sets the two neighbouring colour stops (`--ombre-from`, `--ombre-to`)
 * and the mix between them (`--ombre-mix`); index.css turns them into `--ombre-color`. The stops are CSS variables,
 * so the same measurement serves both versions (each copy resolves its own palette).
 * Measured again whenever the page changes size, and when `key` changes (version or language switch).
 */
export function usePageOmbre(page: RefObject<HTMLElement | null>, key: string) {
  useLayoutEffect(() => {
    const root = page.current
    if (!root) return

    const measure = () => {
      // PDF (scripts/pdf.mjs): data-pdf pushes the footer to the bottom of the last page. Keep the colours measured
      // before that, as on the screen – over the empty stretch the rainbow would jump straight to violet.
      if ('pdf' in document.documentElement.dataset) return
      // The middle of every coloured element; the hidden copy of an unstacked block (display: none) has no height.
      const centres = [...root.querySelectorAll<HTMLElement>('[data-ombre]')]
        .map((element) => ({ element, box: element.getBoundingClientRect() }))
        .filter(({ box }) => box.height)
        .map(({ element, box }) => ({ element, centre: box.top + box.height / 2 }))
      if (!centres.length) return
      // The rainbow runs from the topmost coloured element to the lowest one, not over the whole page: the header has
      // no coloured elements, so over the whole page its first colours (red, orange) would never be seen.
      const first = Math.min(...centres.map(({ centre }) => centre))
      const span = Math.max(...centres.map(({ centre }) => centre)) - first
      for (const { element, centre } of centres) {
        const position = span ? Math.min(1, Math.max(0, (centre - first) / span)) : 0
        const scaled = position * (STOPS - 1)
        const index = Math.min(STOPS - 2, Math.floor(scaled))
        element.style.setProperty('--ombre-from', `var(--ombre-${index})`)
        element.style.setProperty('--ombre-to', `var(--ombre-${index + 1})`)
        element.style.setProperty('--ombre-mix', `${((scaled - index) * 100).toFixed(1)}%`)
      }
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    return () => observer.disconnect()
  }, [page, key])
}
