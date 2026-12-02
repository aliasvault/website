/**
 * Press coverage shown in the "Featured in" strip under the homepage hero.
 */

type Locale = 'en' | 'nl'

export interface PressMention {
  publication: string
  kind: 'print' | 'article' | 'listing' | 'video'
  /** Issue, date or headline; shown as the tooltip. */
  details: string
  /** Link to the piece (online coverage). */
  url?: string
  /** Image shown in a lightbox when the logo is clicked (print: the cover). */
  image?: { src: string; width: number; height: number }
  /** PDF of the article (in public/media/), offered under the cover in the lightbox. */
  pdf?: string
  logo: { src: string; width: number; height: number }
  /** Homepage languages that show this mention. */
  languages: Locale[]
}

const PRESS_MENTIONS: PressMention[] = [
  {
    publication: 'Computer!Totaal',
    kind: 'print',
    image: { src: '/media/computertotaal-nov-2026.jpg', width: 1239, height: 1752 },
    details: 'november 2026: artikel met handleiding',
    logo: { src: '/images/press/press-computer-totaal.png', width: 191, height: 60 },
    languages: ['nl'],
  },
  {
    publication: 'Tips & Trucs',
    kind: 'print',
    image: { src: '/media/tips-en-trucs-nov-2026.jpg', width: 1239, height: 1752 },
    details: 'nr. 11, november 2026: artikel met handleiding',
    logo: { src: '/images/press/press-tips-en-trucs.png', width: 229, height: 50 },
    languages: ['nl'],
  },
  {
    publication: 'Computer Idee',
    kind: 'print',
    image: { src: '/media/computer-idee-19.jpg', width: 1239, height: 1752 },
    pdf: '/media/AliasVault_Computer-Idee_19-2026.pdf',
    details: 'nr. 19, september 2026: artikel van 4 pagina’s met handleiding',
    logo: { src: '/images/press/press-computer-idee.png', width: 174, height: 60 },
    languages: ['nl'],
  },
  {
    publication: 'ID.nl',
    kind: 'article',
    details: 'AliasVault: voor elk account een andere identiteit (september 2026)',
    url: 'https://id.nl/huis-en-entertainment/computer-en-gaming/laptops-en-ultrabooks/aliasvault-voor-elk-account-een-andere-identiteit',
    logo: { src: '/images/press/press-id-nl.png', width: 77, height: 50 },
    languages: ['nl'],
  },
  {
    publication: 'Veiliginternetten.nl',
    kind: 'article',
    details: 'Wat is een wachtwoordmanager? AliasVault in het overzicht van Europese wachtwoordmanagers',
    url: 'https://veiliginternetten.nl/wat-een-wachtwoordmanager/',
    // Rebuilt from their header logo (check circle + text pill, PP Mori), one colour.
    logo: { src: '/images/press/press-veiliginternetten.svg', width: 270, height: 52 },
    languages: ['nl'],
  },
  {
    publication: 'Tweakers',
    kind: 'listing',
    details: 'AliasVault 0.32.0 in Tweakers Downloads',
    url: 'https://tweakers.net/downloads/79238/aliasvault-0320.html',
    logo: { src: '/images/press/press-tweakers.svg', width: 263, height: 89 },
    languages: ['nl'],
  },
]

/** Mentions for the homepage strip in this language, in list order. */
export function getStripMentions(locale: string): PressMention[] {
  const lang: Locale = locale === 'nl' ? 'nl' : 'en'
  return PRESS_MENTIONS.filter((m) => m.languages.includes(lang))
}

/** A mention by publication name, e.g. to open the same cover lightbox from the press kit. */
export function getPressMention(publication: string): PressMention | undefined {
  return PRESS_MENTIONS.find((m) => m.publication === publication)
}
