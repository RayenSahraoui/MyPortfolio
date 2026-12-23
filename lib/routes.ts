import { articles } from '@/content/profile'
import { projects } from '@/content/projects'
import type { Lang, T } from '@/content/types'

/** Vercel gives the public address by itself; NEXT_PUBLIC_SITE_URL is only for a personal domain. */
const onVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (onVercel ? `https://${onVercel}` : 'https://rayensahraoui.vercel.app')).replace(/\/$/, '')

export type View = 'home' | 'projects' | 'expertise' | 'journey' | 'about' | 'contact' | 'privacy' | 'articles' | 'study' | 'article'
export type Route = { view: View; path: T; title: T; description: T; id?: string }

const pages: Route[] = [
  { view: 'home', path: { fr: '', en: '' },
    title: { fr: 'Rayen Sahraoui, Data & AI Engineer à Paris', en: 'Rayen Sahraoui, Data & AI Engineer in Paris' },
    description: { fr: "Portfolio de Rayen Sahraoui, ingénieur data et IA à Paris : IA générative, pipelines de données et machine learning. Disponible en CDI en avril 2027.", en: 'Portfolio of Rayen Sahraoui, data and AI engineer in Paris: generative AI, data pipelines and machine learning. Available for a permanent role in April 2027.' } },
  { view: 'projects', path: { fr: 'projets', en: 'projects' },
    title: { fr: 'Projets data, IA et finance', en: 'Data, AI and finance projects' },
    description: { fr: "Huit projets de Rayen Sahraoui : rapprochement de factures par IA, simulation de trading, segmentation de contrats et données ESG.", en: 'Eight projects by Rayen Sahraoui: AI invoice matching, trading simulation, contract segmentation and ESG data.' } },
  { view: 'expertise', path: { fr: 'expertises', en: 'expertise' },
    title: { fr: 'Expertises : LLM, RAG, data engineering', en: 'Expertise: LLM, RAG, data engineering' },
    description: { fr: 'Automatiser la lecture de documents, construire des pipelines, entraîner des modèles et rendre les chiffres lisibles, avec une double culture informatique et finance.', en: 'Automating document reading, building pipelines, training models and making figures readable, with a background in both engineering and finance.' } },
  { view: 'journey', path: { fr: 'parcours', en: 'experience' },
    title: { fr: 'Parcours et CV', en: 'Experience and CV' },
    description: { fr: "De Tunis à Paris : expériences, formation et compétences de Rayen Sahraoui, ingénieur ESPRIT et MSc Data Management à Paris School of Business.", en: 'From Tunis to Paris: experience, education and skills of Rayen Sahraoui, ESPRIT engineer and MSc Data Management at Paris School of Business.' } },
  { view: 'about', path: { fr: 'a-propos', en: 'about' },
    title: { fr: 'À propos', en: 'About' },
    description: { fr: "L'information était déjà là, il manquait un moyen de la voir : l'histoire et la méthode de Rayen Sahraoui, Data & AI Engineer.", en: 'The information was already there, it just needed a way to be seen: the story and method of Rayen Sahraoui, Data & AI Engineer.' } },
  { view: 'contact', path: { fr: 'contact', en: 'contact' },
    title: { fr: 'Contact', en: 'Contact' },
    description: { fr: "Contacter Rayen Sahraoui pour un poste en data ou en IA à Paris, en CDI à partir d'avril 2027.", en: 'Contact Rayen Sahraoui about a data or AI role in Paris, permanent from April 2027.' } },
  { view: 'privacy', path: { fr: 'confidentialite', en: 'privacy' },
    title: { fr: 'Confidentialité', en: 'Privacy' },
    description: { fr: 'Quelles données ce site utilise, et comment changer votre choix.', en: 'What data this site uses, and how to change your choice.' } },
]

export const routes: Route[] = [
  ...pages,
  ...projects.map((p): Route => ({ view: 'study', id: p.id,
    path: { fr: `projets/${p.study.slug.fr}`, en: `projects/${p.study.slug.en}` },
    title: p.study.seoTitle, description: p.summary })),
  // The articles pages exist only once there is an article to read.
  ...(articles.length ? [{ view: 'articles', path: { fr: 'articles', en: 'articles' }, title: { fr: 'Articles', en: 'Articles' },
    description: { fr: 'Articles de Rayen Sahraoui sur la data et l’IA.', en: 'Articles by Rayen Sahraoui on data and AI.' } } satisfies Route] : []),
  ...articles.map((a): Route => ({ view: 'article', id: a.slug.fr,
    path: { fr: `articles/${a.slug.fr}`, en: `articles/${a.slug.en}` }, title: a.title, description: a.description })),
]

export const href = (route: Route, lang: Lang): string => {
  const path = route.path[lang]
  return lang === 'fr' ? `/${path}` : path ? `/en/${path}` : '/en'
}
export const linkTo = (view: View, lang: Lang, id?: string): string => {
  const route = routes.find((r) => r.view === view && r.id === id)
  if (!route) throw new Error(`No route for ${view} ${id ?? ''}`)
  return href(route, lang)
}
export const findRoute = (slug: string[] | undefined, lang: Lang): Route | undefined =>
  routes.find((r) => r.path[lang] === (slug ?? []).join('/'))
