/**
 * A thin line at the very top of the window that shows how far down the page the reader is: black into red in the pro
 * version, a rainbow in the fun one. Pure CSS (`.scroll-progress` in index.css, a scroll-driven animation), so browsers
 * without scroll-driven animations simply do not show it.
 */
export function ScrollProgress() {
  return <div aria-hidden className="scroll-progress print:hidden" />
}
