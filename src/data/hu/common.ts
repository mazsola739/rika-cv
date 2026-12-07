import { contactBase, type JobKey, type JobMeta } from '../shared'
import type { Contact } from '../types'

export const contact: Contact = { ...contactBase, location: '6800 Hódmezővásárhely' }

export const languages = ['Angol (B2)', 'Magyar (anyanyelv)']

/** Saját projektek: a `company` a projekt, a `location` a projekt fajtája. */
export const projects = {
  boardGame: { company: 'Többjátékos online társasjáték', location: 'Önálló full-stack projekt', period: '2023 – jelenleg', role: 'Full-stack fejlesztő' },
} satisfies Record<string, JobMeta>

export const jobs = {
  exchange: { company: 'Interchange FX', location: '', period: '2024 – jelenleg', role: 'Valutapénztáros' },
  epamProject: { company: 'EPAM Systems', location: 'Szeged', period: '2023', exactPeriod: '2023. január – 2023. december', role: 'Software Engineer' },
  epamJunior: { company: 'EPAM Systems', location: 'Szeged', period: '2021 – 2022', exactPeriod: '2021. szeptember – 2022. december', role: 'Junior Software Engineer' },
  bank: { company: 'MKB Bank (ma MBH Bank)', location: '', period: '2016 – 2021', role: 'Főpénztáros' },
} satisfies Record<JobKey, JobMeta>
