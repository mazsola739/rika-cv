import { reveal } from '../hooks/reveal'
import { MaskIcon } from './MaskIcon'

/** A list with a round icon in front of every item – the same look as the contact rows. */
export function IconList({ items, icons }: { items: string[]; icons: readonly string[] }) {
  return (
    <ul ref={reveal} data-reveal="stagger" className="space-y-3 print:break-inside-avoid">
      {items.map((item, index) => (
        <li key={item} className="flex items-center gap-4">
          {/* The colour of its height on the page (page ombre). */}
          <span data-ombre className="grid size-10 shrink-0 place-items-center rounded-full bg-(--ombre-color) text-page fun:text-white text-contour">
            {icons[index] && <MaskIcon name={icons[index]} className="size-5 bg-current" />}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
