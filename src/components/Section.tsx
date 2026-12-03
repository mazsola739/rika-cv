import { useId, type ReactNode } from 'react'
import { reveal } from '../hooks/reveal'
import { TitleBlooms } from './Blooms'

interface SectionProps {
  title: string
  children: ReactNode
  className?: string
}

/**
 * A titled CV block. The title pill takes the colour of its height on the page (`data-ombre`, see usePageOmbre):
 * black fading to dark grey in the pro version, a rainbow from crimson to violet in the fun one, where it also has
 * little flowers at its ends.
 */
export function Section({ title, children, className = '' }: SectionProps) {
  const id = useId()
  return (
    // data-reveal="section": the title bar grows out of its middle when the section scrolls into view.
    // The pill is 2.75rem high in both versions (--title-half in index.css), so everything lines up when switching.
    // A long title may wrap on a phone: balanced lines, a little room above and below.
    <section ref={reveal} data-reveal="section" aria-labelledby={id} className={className}>
      <h2
        id={id}
        data-ombre
        className="relative mb-5 flex min-h-11 items-center justify-center rounded-full bg-(--ombre-color) py-1.5 pl-[0.32em] text-center leading-tight text-balance font-heading text-[0.95rem] font-medium tracking-[0.32em] text-page uppercase fun:pl-[0.2em] fun:text-sm fun:font-bold fun:tracking-[0.2em] fun:text-white fun:max-sm:pr-11 fun:max-sm:pl-[calc(2.75rem+0.2em)] text-contour"
      >
        <TitleBlooms />
        {title}
      </h2>
      {/* Inset a little, so the content does not line up with the pill's rounded end. */}
      <div className="px-3 sm:px-4">{children}</div>
    </section>
  )
}

interface BulletListProps {
  items: string[]
  className?: string
  /** Let the items slide in one after the other when the list scrolls into view. */
  animate?: boolean
}

/** Bullets in the colour of their height on the page (`data-ombre`) – little flowers in the fun version. */
export function BulletList({ items, className = '', animate = false }: BulletListProps) {
  return (
    <ul
      ref={animate ? reveal : undefined}
      data-reveal={animate ? 'stagger' : undefined}
      className={`bullets list-disc space-y-1 pl-5 marker:text-(--ombre-color) ${className}`}
    >
      {items.map((item) => (
        <li key={item} data-ombre>
          {item}
        </li>
      ))}
    </ul>
  )
}
