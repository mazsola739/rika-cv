import { techIconUrl } from './techIcons'

/**
 * A single-colour icon: the SVG is the shape (a CSS mask), the colour comes from the element's background – so it can
 * follow the page ombre (`bg-(--ombre-color)`) or the text colour (`bg-current`) like a font icon.
 */
export function MaskIcon({ name, className = '' }: { name: string; className?: string }) {
  const image = `url("${techIconUrl(name)}")`
  return (
    <span
      aria-hidden
      className={`block ${className}`}
      style={{
        maskImage: image,
        WebkitMaskImage: image,
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  )
}
