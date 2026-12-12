const files = import.meta.glob('../assets/tech/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

/** URL of an icon in src/assets/tech (file name without .svg). */
export const techIconUrl = (name: string) => files[`../assets/tech/${name}.svg`]

/** The "Tech: …" bullet of a job or project ("Technológiák: …" in Hungarian), or null for any other line. */
export function techItems(line: string): string[] | null {
  const match = /^(?:Tech|Technológiák): (.*?)\.?$/.exec(line)
  return match ? match[1].split(', ') : null
}

/** One icon per list item, in order. */
export const ICON_SETS = {
  // pro expertise: AI, front end, back end, testing, other
  proExpertise: ['t-robot', 't-browser', 't-server', 't-test-pipe', 't-tools'],
  // pro languages: the same "language" sign for each – no flags
  proLanguages: ['t-language', 't-language'],
  // fun superpowers: reading, board games, singing, coffee, Claude, DIY, bug hunting
  funExpertise: ['t-moon', 't-dice-5', 't-microphone-2', 't-coffee', 't-sparkles', 't-recycle', 't-bug'],
  // fun languages: Hunglish, Dothraki, gibberish, lorem ipsum
  funLanguages: ['t-language', 't-horseshoe', 't-message-question', 't-typography'],
} as const
