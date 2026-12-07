import { catsPhoto, photos } from '../shared'
import { contact, jobs, projects } from './common'
import type { Cv } from '../types'

export const funEn: Cv = {
  name: 'Erika “Rika” Rostás',
  title: 'Full-stack unicorn',
  tagline: 'Team player / Perpetual beta / Humble-Hungry-Smart / ENTP',
  summary:
    'I’ve been coding for so long that I can’t even remember when I started. I began on the front end, then peeked behind the curtain to see what goes on backstage – it sucked me in, I got stuck there, and now I’m full-stack. I became a programmer because I’d rather not starve, and I’m job hunting now because I still don’t want to starve. Whether the AI helps me or I help the AI, we haven’t decided yet – either way, we share the keyboard.',
  photo: {
    src: photos.fun,
    alt: 'Erika lying on her back, hiding her face behind her hands, bright red hair fanned out, with a pixel speech bubble saying “I’m a unicorn”',
  },
  // playful contact details: a made-up, movie-style 555 number instead of the masked real one, and playful labels
  // for the real e-mail, LinkedIn and GitHub links (the links themselves go to the real places)
  contact: {
    ...contact,
    phone: '+36 555 CALL-ME-NOW',
    emailLabel: 'Send me a message',
    location: 'Wherever the Wi-Fi is good',
    locationNote: 'Office, hybrid or remote – as long as there’s coffee',
    portfolioLabel: 'Where I show off',
    linkedinLabel: 'My professional alter ego',
  },
  expertise: [
    'Reading in bed (night mode)',
    'Board games, online and off (conflict resolution)',
    'Shower singing (closed beta)',
    'Coffee → code (experimental technology)',
    'Claude-ing',
    'DIY, recycling and refactoring',
    'Bug hunting (mostly in my own code)',
  ],
  languages: ['Hunglish (C3)', 'Dothraki (basic)', 'Gibberish (fluent)', 'Lorem ipsum (native speaker)'],
  // no company names in the fun version – playful ones instead; same sections and order as the pro version, but no tech details
  experience: [
    {
      ...jobs.epamProject,
      company: 'Some Programming Company™',
      location: 'Sunny Szeged',
      period: 'One year that felt like three',
      role: 'Coffee-to-Code Converter',
      intro: "I worked on a bank's internal app. I used to count the bank's money; here I counted its bugs.",
      highlights: [
        "I built components, from simple to 'who wrote this?' – which turned out to be me.",
        "I learned the biggest lie in programming: 'it's just a tiny change'.",
        'I nodded along in English in the meetings – getting pretty good at it.',
        "I can say 'almost done' in three languages: Hungarian, English and Jira.",
      ],
    },
    {
      ...jobs.epamJunior,
      company: 'Same place, still in beta',
      location: 'Still sunny Szeged',
      period: 'Junior era',
      role: 'Junior Lumberjack',
      intro: "I started on a construction company's mobile app: other people built houses, I built buttons – in headphones instead of a hard hat.",
      highlights: [
        'I got the classic junior wood-chopping: I tidied up the CSS and renamed whatever was misnamed – so the seniors could walk in a clean forest.',
        "I wrote tests, because I don't blindly trust even my own code.",
        'When a new colleague joined, I was the one who showed them where the coffee was and where the docs were – in that order.',
      ],
    },
  ],
  otherExperience: [
    {
      ...jobs.exchange,
      company: 'The Currency Empire Ltd.',
      period: 'Still counting',
      role: 'Money Dealer',
      intro: 'By day I exchange currencies, by night I switch modes: from cashier to programmer.',
      highlights: [
        "I'm the merchant NPC at the city gate: bring your euros, leave with forints – no haggling.",
        "I do the maths in my head faster than the machine – the machine doesn't know, and it's better that way.",
      ],
    },
    {
      ...jobs.bank,
      company: 'Fort Knox',
      period: 'Five golden years',
      role: 'Chief Treasurer',
      intro: "For five years I looked after other people's money – I've never been that careful with my own.",
      highlights: [
        "As the guild's treasurer I took in all the loot, counted it and locked it away – by evening the inventory always added up.",
        'Daily quest: gold in, gold out, and not a single coin may vanish from the chest.',
        'I fed the ATMs the way other people feed their cats: on time, every single day – and not once did they say thank you.',
      ],
    },
  ],
  projects: [
    {
      ...projects.boardGame,
      company: 'Rika & Rika & Rika Ltd.',
      location: 'Night shift, unpaid',
      period: 'To be continued',
      role: 'CEO, intern and cleaner in one',
      intro:
        "Since 2023 I've been building an online version of a secret identity bluffing board game, where nobody can trust anybody – I don't even trust my own code.",
      highlights: [
        'I laid the foundations by hand; these days AI helps out too – I argue with it as well.',
        "There's voice chat too, so the accusations don't have to be typed.",
        "Over 2,400 commits, and every one of them says 'now it's really done'.",
        "My friends test it on weekends and always say it's good – but then, it is a bluffing game.",
      ],
    },
  ],
  education: [
    {
      story:
        'I spent my high school years with mathematics, physics and computer science – the full nerd starter pack. Back then, an eraser was my Ctrl+Z.',
    },
    {
      story:
        'Then came the EPAM training camp: a junior front-end program, React and Node.js – by then I had a real Ctrl+Z, and I used it a lot.',
    },
  ],
  skills: [
    { label: 'Reading', value: 42 },
    { label: 'Boardgames', value: 82 },
    { label: 'Singing', value: 39 },
    { label: 'Coffee', value: 7 },
    { label: 'Unicorn', value: 100 },
  ],
  helpers: {
    title: 'My minions',
    photo: catsPhoto,
    alt: 'Four cats curled up together on a turquoise blanket: a grey one, two white ones and a black one',
    caption:
      'Natasa, Luna, Kira and Sura (top to bottom) are my code review board: they usually fall asleep over my pull requests. A merge is only allowed when every test is green and none of them is lying on Enter.',
  },
  contactCta: {
    text: 'Drop me a line – I reply faster than the build finishes.',
    button: 'Slide into my inbox',
    subject: 'Hello Rika! 🦄',
  },
  copyright: 'Rika – works on my machine.',
}
