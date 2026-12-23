export type Lang = 'fr' | 'en'
/** A text in both languages. */
export type T = { fr: string; en: string }
/** Technology and brand names read the same in both languages. */
export type Text = T | string
export const pick = (text: Text, lang: Lang): string => (typeof text === 'string' ? text : text[lang])

export type Tag = 'ia' | 'data' | 'finance' | 'dev'
export type Art = 'invoice' | 'market' | 'contracts' | 'listed' | 'medicine' | 'floor' | 'delivery' | 'annuity'
/** Work done in a company, or during the engineering degree. */
export type Family = 'work' | 'school'

export type Project = {
  id: string
  family: Family
  title: T
  summary: T
  org: Text
  year: string
  tags: Tag[]
  tools: Text[]
  /** The project's own page. */
  study: {
    slug: T
    art: Art
    seoTitle: T
    context: T
    role: T
    steps: { title: T; text: T }[]
    results: { value: Text; label: T }[]
    /** Left empty until Rayen has written it: the page hides the section. */
    challenges?: T
    lessons?: T
    links?: { label: T; href: string }[]
  }
}

export type Stop = {
  id: string
  year: string
  dates: T
  place: Text
  org: string
  title: Text
  kind: 'work' | 'study'
  points: T[]
  tools?: Text[]
}

export type Testimonial = { quote: T; name: string; role: T; company: string }
export type Credential = { title: T; issuer: string; date: string; href?: string }
export type Article = {
  slug: T
  title: T
  description: T
  date: string
  body: { heading?: T; text: T }[]
}
