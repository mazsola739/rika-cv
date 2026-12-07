import { catsPhoto, photos } from '../shared'
import { contact, jobs, projects } from './common'
import type { Cv } from '../types'

export const funHu: Cv = {
  name: 'Rostás „Rika” Erika',
  title: 'Full-stack unikornis',
  tagline: 'Csapatjátékos / Örök béta / Szerény-Elszánt-Okos / ENTP',
  summary:
    'Olyan régóta programozok, hogy már arra sem emlékszem, mikor kezdtem. Front-endesként indultam, aztán bekukkantottam a függöny mögé, mi zajlik a háttérben – beszippantott, ott ragadtam, és most már full-stack vagyok. Azért lettem programozó, mert nem szeretnék éhen halni, és azért keresek most is munkát, mert továbbra sem szeretnék éhen halni. Hogy az AI segít nekem, vagy én neki, azt még nem döntöttük el – a billentyűzet mindenesetre közös.',
  photo: {
    src: photos.fun,
    alt: 'Erika a hátán fekszik, az arcát a kezei mögé rejti, élénkpiros haja szétterül, mellette pixeles szövegbuborék: „I’m a unicorn”',
  },
  // playful contact details: a made-up, movie-style 555 number instead of the masked real one, and playful labels
  // for the real e-mail, LinkedIn and GitHub links (the links themselves go to the real places)
  contact: {
    ...contact,
    phone: '+36 555 HÍVJ-FEL-MOST',
    emailLabel: 'Kattints, és írj!',
    location: 'Ahol jó a Wi-Fi',
    locationNote: 'Iroda, hibrid vagy remote – csak legyen kávé',
    portfolioLabel: 'Itt dicsekszem',
    linkedinLabel: 'Szakmai alteregóm',
  },
  expertise: [
    'Olvasás ágyban (éjszakai mód)',
    'Társasozás on- és offline (konfliktuskezelés)',
    'Éneklés a zuhany alatt (zárt béta)',
    'Kávé → kód (kísérleti technológia)',
    'Claude-olás',
    'Barkácsolás, újrahasznosítás, refaktorálás',
    'Bugkeresés (főleg a sajátjaimban)',
  ],
  languages: ['Hunglish (C3)', 'Dothraki (alapfok)', 'Halandzsa (folyékony)', 'Lorem ipsum (anyanyelvi szint)'],
  // no company names in the fun version – playful ones instead; same sections and order as the pro version, but no tech details
  experience: [
    {
      ...jobs.epamProject,
      company: 'Valami Programozós Cég Kft.',
      location: 'Napfényes Szeged',
      period: 'Egy év, ami háromnak tűnt',
      role: 'Kávé-kód átalakító',
      intro: 'Egy bank belső appján dolgoztam. Korábban a bank pénzét számoltam, itt már a hibáit.',
      highlights: [
        'Komponenseket gyártottam, az egyszerűtől a „ki írta ezt?”-ig – aztán kiderült, hogy én.',
        'Megtanultam, hogy a programozók legnagyobb hazugsága: „ez csak egy kis módosítás”.',
        'A meetingeken angolul bólogattam – egész jól megy.',
        'A „majdnem kész” mondatot három nyelven is tudom: magyarul, angolul és Jirául.',
      ],
    },
    {
      ...jobs.epamJunior,
      company: 'Ugyanott, csak zöldfülűként',
      location: 'Még mindig Szeged',
      period: 'A juniorévek',
      role: 'Junior favágó',
      intro: 'Egy építőipari cég mobilappján kezdtem: mások házakat építettek, én gombokat – sisak helyett fejhallgatóban.',
      highlights: [
        'Megkaptam a klasszikus junior favágást: rendbe raktam a CSS-t, és átneveztem, ami félre volt nevezve – hogy a seniorok tiszta erdőben sétálhassanak.',
        'Teszteket írtam, mert a saját kódomban sem bízom vakon.',
        'Amikor új kolléga érkezett, én mutattam meg neki, hol a kávé és hol a dokumentáció – ebben a sorrendben.',
      ],
    },
  ],
  otherExperience: [
    {
      ...jobs.exchange,
      company: 'Valutabirodalom Kft.',
      period: 'Még mindig számolok',
      role: 'Pénzdíler',
      intro: 'Nappal valutát váltok, este üzemmódot: pénztárosból programozó leszek.',
      highlights: [
        'Én vagyok a kereskedő NPC a város kapujában: hozod az eurót, viszed a forintot – alkudni nem lehet.',
        'Fejben gyorsabban számolok, mint a gép – a gép ezt nem tudja, és jobb is így.',
      ],
    },
    {
      ...jobs.bank,
      company: 'Fort Knox',
      period: 'Öt aranyév',
      role: 'Főkincstárnok',
      intro: 'Öt évig vigyáztam más pénzére – a sajátomra azóta sem ilyen gondosan.',
      highlights: [
        'A céh kincstárnokaként minden lootot átvettem, megszámoltam és elzártam – estére mindig stimmelt az inventory.',
        'Napi quest: arany be, arany ki, és egyetlen érme sem tűnhetett el a ládából.',
        'Az ATM-eket úgy etettem, ahogy más a cicáit: pontosan, minden nap – és egyszer sem köszönték meg.',
      ],
    },
  ],
  projects: [
    {
      ...projects.boardGame,
      company: 'Rika & Rika & Rika Bt.',
      location: 'Éjszakai műszak, ingyen',
      period: 'Folyt. köv.',
      role: 'Főnök, gyakornok és takarító egy személyben',
      intro:
        '2023 óta építem egy titkos identitású, blöffölős társasjáték online játszható változatát, ahol senki sem bízhat senkiben – én a saját kódomban sem.',
      highlights: [
        'Az alapokat még kézzel raktam le, ma már az AI is besegít – vitatkozni is vele szoktam.',
        'Van benne hangchat is, hogy a gyanúsítgatást ne kelljen begépelni.',
        'Több mint 2400 commit, és mindegyik azt üzeni: „most már tényleg kész”.',
        'A barátaim hétvégente tesztelik, és mindig azt mondják, hogy jó – de hát ez egy blöffölős játék.',
      ],
    },
  ],
  education: [
    {
      story:
        'A gimiben a matek, a fizika és a számtek volt a kedvenc trióm – a teljes kocka kezdőcsomag. Akkor még a radír volt a Ctrl+Z.',
    },
    {
      story:
        'Aztán jött az EPAM-os edzőtábor: junior front-end program, React és Node.js – itt már volt igazi Ctrl+Z, és bőven használtam is.',
    },
  ],
  skills: [
    { label: 'Olvasás', value: 42 },
    { label: 'Társasjáték', value: 82 },
    { label: 'Éneklés', value: 39 },
    { label: 'Kávé', value: 7 },
    { label: 'Unikornis', value: 100 },
  ],
  helpers: {
    title: 'Minionjaim',
    photo: catsPhoto,
    alt: 'Négy macska összegömbölyödve egy türkiz takarón: egy szürke, két fehér és egy fekete',
    caption:
      'Natasa, Luna, Kira és Sura (fentről lefelé) a code review bizottságom: a pull requestjeim fölött általában elalszanak. Mergelni csak akkor lehet, ha minden teszt zöld, és egyikük sem fekszik az Enteren.',
  },
  contactCta: {
    text: 'Írj bátran – gyorsabban válaszolok, mint ahogy lefut a build.',
    button: 'Írj, ha mersz!',
    subject: 'Szia Rika! 🦄',
  },
  copyright: 'Rika – nálam működik.',
}
