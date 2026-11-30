/**
 * Site content — single source of truth for every piece of copy that is
 * not a film record. Source: "Shravan Tiwari — Final Website Content" and
 * the hero template supplied by the director.
 */
export const SITE = {
  name: 'Shravan Tiwari',
  roles: ['Writer', 'Director', 'Editor'],
  year: 2026,
} as const

export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'filmography', label: 'Filmography' },
  { id: 'awards', label: 'Awards' },
  { id: 'press', label: 'Press' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']

export const PROFILES = {
  wikipedia: { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Shravan_Tiwari' },
  imdb: { label: 'IMDb', url: 'https://www.imdb.com/name/nm5090744/' },
} as const

export const HERO = {
  eyebrow: 'Indian-American Filmmaker',
  tagline: 'Stories at the intersection of crime, mystery and the supernatural.',
  intro:
    'An Indian-American filmmaker making dark, atmospheric horror, thrillers, and crime noir for global cinema and streaming.',
  heroTrailerFilmId: 'holy-father',
} as const

export type WordmarkTone = 'gold' | 'silver'

export const KNOWN_FOR: readonly { filmId: string; lines: readonly string[]; tone: WordmarkTone; swoosh?: boolean; cross?: boolean }[] = [
  { filmId: 'holy-father', lines: ['Holy', 'Father'], tone: 'gold', cross: true },
  { filmId: 'holy-ghost', lines: ['Holy', 'Ghost'], tone: 'silver' },
  { filmId: 'murshid', lines: ['Murshid'], tone: 'gold', swoosh: true },
  { filmId: 'aazam', lines: ['Aazam'], tone: 'silver' },
]

export const AWARD = {
  label: 'Award Winner',
  title: 'Best Director',
  festival: 'Toronto Alternative Film Festival',
  /** Hero shows the short form, exactly as in the approved reference design. */
  festivalShort: 'Alternative Film Festival',
  season: 'Summer 2026',
  film: 'Holy Father',
} as const

export const MARQUEE = [
  'Horror',
  'Gangster Cinema',
  'Crime Noir',
  'Supernatural',
  'Mystery',
  'Psychological Tension',
] as const

export const ABOUT = {
  heading: 'About Shravan Tiwari',
  lead: 'An Indian-American filmmaker working exclusively across two genres: horror and gangster cinema.',
  intro:
    'Drawing inspiration from classic suspense architects like Alfred Hitchcock and modern masters like David Fincher, he writes, directs, and edits his projects with a meticulous, atmosphere-first approach — grounding every frame in psychological tension, moral ambiguity, and raw realism.',
  influences: ['Alfred Hitchcock', 'David Fincher'],
  craft: [
    {
      title: 'On-location storytelling',
      text: 'Restrained, real-world filmmaking over spectacle — from a quiet Georgia town to the criminal underworld.',
    },
    {
      title: 'Full creative control',
      text: 'Hands-on from script to final cut: he writes, directs and edits his own films.',
    },
    {
      title: 'Behind the camera',
      text: 'Has also served as cinematographer on several of his Hollywood features.',
    },
    {
      title: 'Beyond the screen',
      text: 'Published books adapted from the screenplays of his films.',
    },
  ],
  career: {
    title: 'From Crime Noir',
    subtitle: 'Mumbai · Feature debut to streaming series',
    items: [
      { year: '2013', title: 'The Advocate', note: 'Feature debut' },
      { year: '2014', title: 'The Last Don', note: 'Theatrical crime thriller' },
      { year: '2019', title: '706', note: 'Breakthrough · Divya Dutta, Atul Kulkarni · Netflix' },
      { year: '2021', title: 'Kamathipura', note: 'Crime series · Disney+ Hotstar / Prime Video' },
      { year: '2023', title: 'Aazam', note: 'Theatrical gangster drama · Jimmy Shergill' },
      { year: '2024', title: 'Murshid', note: 'ZEE5 Original · Kay Kay Menon' },
    ],
  },
  us: {
    title: 'To American Indie Horror',
    subtitle: 'US / Hollywood slate with Georgia-based SRHP Films',
    items: [
      { year: '2025', title: 'Holy Ghost', note: 'Released across 39 countries' },
      { year: '2026', title: 'Holy Father', note: 'Eric Roberts · Best Director, Toronto Alternative Film Festival' },
      { year: '2026', title: 'Grace', note: 'Latest feature' },
      { year: '2027', title: 'Sundown Town', note: 'Featuring Michael Paré' },
    ],
  },
} as const

export const REACH = [
  { value: 39, suffix: '', label: 'Countries', detail: 'Holy Ghost released worldwide' },
  { value: 10, suffix: 'M+', label: 'YouTube views', detail: 'Aazam' },
  { value: 2026, suffix: '', label: 'Cannes showcase', detail: 'Sundown Town', plain: true },
] as const

export const PLATFORMS = [
  'Netflix',
  'ZEE5',
  'Disney+ Hotstar',
  'Amazon Prime Video',
  'Tubi',
  'Apple TV',
] as const

export const PRESS = {
  heading: 'Press & Profiles',
  intro: 'Verified profiles, credits and published work.',
  books: {
    title: 'Published Books',
    body: 'Books adapted from the screenplays of his films, extending each story beyond the screen.',
  },
} as const

export const CONTACT = {
  heading: 'Get in Touch',
  intro: 'For collaborations, screenings, representation and press enquiries.',
  // TODO(client): confirm the inbox that should receive enquiries.
  email: 'hello@shravantiwari.com',
  topics: ['Collaboration', 'Press & Media', 'Screening / Festival', 'Representation', 'Other'],
} as const