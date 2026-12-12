import { MaskIcon } from './MaskIcon'
import { techIconUrl } from './techIcons'

/** Icon file (src/assets/tech) per technology; a technology without an entry is shown as text only. */
const ICONS: Record<string, string> = {
  React: 'si-react',
  TypeScript: 'si-typescript',
  MobX: 'si-mobx',
  'Tailwind CSS': 'si-tailwindcss',
  'Node.js': 'si-nodedotjs',
  Express: 'si-express',
  WebSocket: 't-plug-connected',
  WebRTC: 'si-webrtc',
  Rust: 'si-rust',
  DynamoDB: 'si-amazondynamodb',
  'SQL Server': 'si-microsoftsqlserver',
  'Azure DevOps': 'si-azuredevops',
  Jira: 'si-jira',
  Confluence: 'si-confluence',
  'Oracle DB': 'oracle-wordmark',
  BrowserStack: 'browserstack',
}

function TechIcon({ name }: { name: string }) {
  const file = ICONS[name]
  if (!file) return null
  // The Oracle logo is a wide wordmark; the BrowserStack one is a full-colour picture, turned grey by hand.
  if (file === 'oracle-wordmark') return <MaskIcon name={file} className="h-3 w-[4.65rem] bg-(--ombre-color)" />
  if (file === 'browserstack') return <img src={techIconUrl(file)} alt="" className="size-5 contrast-75 brightness-90 grayscale" />
  return <MaskIcon name={file} className="size-5 bg-(--ombre-color)" />
}

/**
 * Technologies as logo + name in a row. Every logo is one flat colour: the grey of its height on the page
 * (`data-ombre`), darker at the top and lighter further down, like the bullets and title pills. The names stay as
 * text, so they remain readable for people and for applicant tracking systems.
 */
export function TechRow({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
      {items.map((name) => (
        <li key={name} data-ombre className="inline-flex items-center gap-2 text-[0.9rem] leading-tight">
          <TechIcon name={name} />
          {name}
        </li>
      ))}
    </ul>
  )
}
