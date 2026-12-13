import type { Education, Job } from '../data/types'
import { reveal } from '../hooks/reveal'
import { useSectionTitles, useText } from '../i18n/context'
import { BulletList, Section } from './Section'
import { TechRow } from './TechRow'
import { techItems } from './techIcons'

function JobEntry({ job }: { job: Job }) {
  const t = useText()
  return (
    <article ref={reveal} data-reveal="up" className="space-y-2">
      {/*
        Two rows: name | place, period | role – so a long role never squeezes the name onto two lines.
        Fun version: one small size for the whole header (a size smaller still on narrow desktops, where its wide,
        uppercase letters would not fit).
      */}
      <header className="font-heading text-[0.95rem] leading-snug font-medium fun:text-sm fun:leading-tight fun:font-bold fun:uppercase fun:lg:text-xs fun:xl:text-sm">
        <div className="flex flex-wrap justify-between gap-x-4 fun:items-baseline">
          <h3>{job.company}</h3>
          <p className="ml-auto text-right">{job.location}</p>
        </div>
        <div className="flex flex-wrap justify-between gap-x-4 fun:items-baseline">
          <p>{job.period}</p>
          <p className="ml-auto text-right">{job.role}</p>
        </div>
      </header>

      {job.intro && <p className="leading-relaxed hyphens-auto sm:text-justify">{job.intro}</p>}
      {job.highlights && (
        <>
          <BulletList items={job.highlights.filter((line) => !techItems(line))} />
          {/* the "Tech: …" bullet becomes a row of logos with their names */}
          {job.highlights.map((line) => {
            const tech = techItems(line)
            return tech && <TechRow key={line} items={tech} />
          })}
        </>
      )}

      {job.project && (
        <>
          <p className="font-bold">{t.projectDescription}</p>
          <BulletList items={job.project} />
        </>
      )}

      {job.achievements && (
        <>
          <p className="font-bold">{t.achievements}</p>
          <BulletList items={job.achievements} />
        </>
      )}
    </article>
  )
}

/**
 * Jobs or projects under one title, with a thin line between two of them, in the colour of its height on the page
 * (page ombre). An entry is never split between two pages when printed.
 */
function EntryList({ entries }: { entries: Job[] }) {
  return (
    <div className="space-y-16">
      {/* Index keys: the entries stay mounted when the language changes, so they don't animate in again. */}
      {entries.map((entry, index) => (
        <div key={index} className="relative print:break-inside-avoid">
          {/*
            The line hangs in the middle of the gap above its entry. data-entry-line: in the PDFs it is hidden where
            a page break falls there, so no page starts with a stray line (scripts/pdf.mjs).
          */}
          {index > 0 && <div aria-hidden data-ombre data-entry-line className="absolute inset-x-0 -top-8 h-px bg-(--ombre-color) opacity-60" />}
          <JobEntry job={entry} />
        </div>
      ))}
    </div>
  )
}

export function ExperienceSection({ jobs, other = false }: { jobs: Job[]; other?: boolean }) {
  const titles = useSectionTitles()
  return (
    <Section title={other ? titles.otherExperience : titles.experience}>
      <EntryList entries={jobs} />
    </Section>
  )
}

/** Own projects – same layout as a job (name, kind, period, role, description, bullets). */
export function ProjectsSection({ projects }: { projects: Job[] }) {
  const titles = useSectionTitles()
  return (
    <Section title={titles.projects}>
      <EntryList entries={projects} />
    </Section>
  )
}

export function EducationSection({ items }: { items: Education[] }) {
  const titles = useSectionTitles()
  return (
    <Section title={titles.education}>
      <div ref={reveal} data-reveal="up" className="space-y-4 print:break-inside-avoid">
        {items.map((item, index) => (
          <div key={item.school ?? index}>
            {item.school && <h3 className="font-heading text-base font-semibold">{item.school}</h3>}
            {item.field && <p className="text-sm">{item.field}</p>}
            {item.period && <p className="text-sm text-neutral-600">{item.period}</p>}
            {item.story && <p className="leading-relaxed hyphens-auto sm:text-justify">{item.story}</p>}
          </div>
        ))}
      </div>
    </Section>
  )
}
