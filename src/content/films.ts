import type { PosterKey } from '../assets/registry'

export type FilmKind = 'feature' | 'series'

export interface Film {
  id: string
  title: string
  year: number
  kind: FilmKind
  genre: string
  credits: string
  starring?: string
  synopsis: string
  /** Short status chip shown on the card */
  badge?: string
  /** Extra highlight line shown in the detail view */
  note?: string
  platform?: string
  poster?: PosterKey
  trailerId?: string
  siteUrl?: string
}

/** Source: "Shravan Tiwari — Final Website Content". Ordered newest first. */
export const FILMS: readonly Film[] = [
  {
    id: 'sundown-town',
    title: 'Sundown Town',
    year: 2027,
    kind: 'feature',
    genre: 'Thriller',
    credits: 'Director',
    starring: 'Michael Paré',
    synopsis:
      'Shot on location in the United States and showcased at Cannes 2026; slated for release in 2027.',
    badge: 'Coming 2027',
    note: 'Showcased at Cannes 2026',
  },
  {
    id: 'grace',
    title: 'Grace',
    year: 2026,
    kind: 'feature',
    genre: 'Supernatural Thriller',
    credits: 'Writer · Director · Editor · Cinematographer',
    starring: 'Jason Pierce (as Hank)',
    synopsis:
      'An intimate supernatural thriller bringing together a family and a priest whose beliefs are put to the test — exploring human emotion, family tension, and spiritual uncertainty.',
    badge: 'Production complete',
  },
  {
    id: 'holy-father',
    title: 'Holy Father',
    year: 2026,
    kind: 'feature',
    genre: 'Supernatural Crime Thriller',
    credits: 'Writer · Director · Editor',
    starring: 'Eric Roberts, Mary Lirette, Robert Gunton',
    synopsis:
      'Battle-tested exorcist Father Isaac Wales investigates a string of disturbing, violent crimes where spiritual evil and criminal mystery collide.',
    badge: 'Award winner',
    note: 'Best Director — Toronto Alternative Film Festival, alongside multiple international awards.',
    poster: 'holy-father',
    trailerId: 'qZQBUop20QA',
    siteUrl: 'https://holyfathermovie.com/',
  },
  {
    id: 'holy-ghost',
    title: 'Holy Ghost',
    year: 2025,
    kind: 'feature',
    genre: 'Supernatural Mystery',
    credits: 'Writer · Director · Editor',
    starring: 'Jenn Osborne, Cleve Langdale, Maya Adler',
    synopsis:
      "Set in a quiet US town, a young girl rescued from a kidnapper's remote farm insists she was saved by a police officer who died a year earlier — pulling Detective Madison Wells into a dark mystery blurring real-world crime and the supernatural.",
    badge: 'Streaming now',
    note: 'Released across 39 countries.',
    platform: 'Amazon Prime Video · Tubi · Apple TV',
    poster: 'holy-ghost',
    trailerId: '7Fv7jBCgGXU',
  },
  {
    id: 'cocaine',
    title: 'Cocaine',
    year: 2024,
    kind: 'feature',
    genre: 'Crime Thriller',
    credits: 'Writer · Director · Editor',
    synopsis:
      'Set against the perilous backdrop of Mumbai, a crime thriller delving into the murky intersection of law enforcement, politics, and a powerful drug cartel.',
    poster: 'cocaine',
    trailerId: 'ApOjRqnDR3g',
  },
  {
    id: 'two-zero-one-four',
    title: 'Two Zero One Four',
    year: 2024,
    kind: 'feature',
    genre: 'Spy / Action Thriller',
    credits: 'Writer · Director · Editor',
    starring: 'Jackie Shroff, Akshay Oberoi',
    synopsis:
      'Former army and intelligence officer Captain Khanna interrogates a captured terrorist, uncovering a wider conspiracy involving Indian and foreign secret agents.',
    poster: 'two-zero-one-four',
  },
  {
    id: 'murshid',
    title: 'Murshid',
    year: 2024,
    kind: 'series',
    genre: 'Crime Thriller Series',
    credits: 'Director',
    starring: 'Kay Kay Menon, Tanuj Virwani',
    synopsis:
      'Murshid Pathan is forced to return to his criminal roots when his family is threatened, in a raw, critically acclaimed gangster drama.',
    badge: 'ZEE5 Original',
    platform: 'ZEE5',
    poster: 'murshid',
    trailerId: 'Gc44u7ePbfg',
  },
  {
    id: 'aazam',
    title: 'Aazam',
    year: 2023,
    kind: 'feature',
    genre: 'Crime / Gangster Thriller',
    credits: 'Writer · Director · Editor',
    starring: 'Jimmy Shergill, Abhimanyu Singh, Indraneil Sengupta',
    synopsis:
      "A gritty crime thriller centered on the high-stakes succession battles within Mumbai's underworld.",
    badge: '10M+ views',
    note: 'Over 10 million views on YouTube.',
    poster: 'aazam',
  },
  {
    id: 'kamathipura',
    title: 'Kamathipura',
    year: 2021,
    kind: 'series',
    genre: 'Mystery Crime Thriller Series',
    credits: 'Director',
    starring: 'Meera Chopra, Kulbhushan Kharbanda, Tanuj Virwani',
    synopsis:
      'Also known as The Tattoo Murders — a seven-episode mystery crime thriller revolving around a dark investigation and the mysterious use of LSD.',
    platform: 'Disney+ Hotstar · Amazon Prime Video',
    poster: 'kamathipura',
  },
  {
    id: '706',
    title: '706',
    year: 2019,
    kind: 'feature',
    genre: 'Supernatural Crime Thriller',
    credits: 'Writer · Director · Editor',
    starring: 'Divya Dutta, Atul Kulkarni, Mohan Agashe',
    synopsis:
      'Shot on location in Mumbai, Ahmedabad, and Varanasi, following psychiatrist Dr. Suman Asthana and an investigating officer after her husband vanishes.',
    badge: 'Netflix',
    platform: 'Netflix',
    poster: '706',
    trailerId: 'Iz7cNvFY3w0',
  },
  {
    id: 'the-last-don',
    title: 'The Last Don',
    year: 2014,
    kind: 'feature',
    genre: 'Crime Thriller',
    credits: 'Writer · Director · Editor',
    synopsis:
      'A theatrical crime thriller inspired by real-life gangsters, exploring the gritty underworld.',
  },
  {
    id: 'the-advocate',
    title: 'The Advocate',
    year: 2013,
    kind: 'feature',
    genre: 'Supernatural Thriller',
    credits: 'Writer · Director · Editor',
    synopsis:
      'A feature-length supernatural thriller exploring the ancient black-magic practice of Karn-Pisachi, a method used to read minds.',
  },
]

export const getFilm = (id: string): Film | undefined => FILMS.find((f) => f.id === id)
