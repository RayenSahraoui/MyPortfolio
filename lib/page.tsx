import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { profile } from '@/content/profile'
import { articles } from '@/content/profile'
import { projects } from '@/content/projects'
import type { Lang } from '@/content/types'
import { About, ArticlePage, Articles, Contact, Expertise, Home, Journey, Privacy, Projects, Study } from '@/components/views'
import { Footer } from '@/components/shell'
import { findRoute, href, linkTo, routes, siteUrl, type Route, type View } from './routes'

type Params = { params: Promise<{ slug?: string[] }> }
const views: Record<View, (p: { route: Route; lang: Lang }) => React.ReactNode> = {
  home: Home, projects: Projects, study: Study, expertise: Expertise, journey: Journey, about: About, contact: Contact, privacy: Privacy, articles: Articles, article: ArticlePage,
}
const url = (path: string) => (path === '/' ? siteUrl : siteUrl + path)

function structuredData(route: Route, lang: Lang) {
  const person = {
    '@type': 'Person', '@id': `${siteUrl}/#person`, name: profile.name, jobTitle: profile.job, description: profile.promise[lang], url: siteUrl,
    image: `${siteUrl}/rayen-sahraoui-robot.png`, email: `mailto:${profile.email}`, sameAs: [profile.linkedin, profile.github],
    address: { '@type': 'PostalAddress', addressLocality: 'Paris', addressCountry: 'FR' },
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'ESPRIT' }],
    knowsAbout: ['Large language models', 'Retrieval-augmented generation', 'Data engineering', 'Machine learning', 'Finance'],
    knowsLanguage: ['fr', 'en'],
  }
  const here = url(href(route, lang))
  const graph: object[] = [person]
  if (route.view === 'home') graph.push({ '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: siteUrl, name: profile.name, inLanguage: ['fr', 'en'], author: { '@id': `${siteUrl}/#person` } })
  if (route.view === 'about') graph.push({ '@type': 'ProfilePage', url: here, inLanguage: lang, mainEntity: { '@id': `${siteUrl}/#person` } })
  if (route.view === 'study') {
    const p = projects.find((s) => s.id === route.id)!
    graph.push(
      { '@type': 'CreativeWork', name: p.title[lang], description: p.summary[lang], url: here, inLanguage: lang, dateCreated: p.year, creator: { '@id': `${siteUrl}/#person` } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'fr' ? 'Projets' : 'Projects', item: url(linkTo('projects', lang)) },
        { '@type': 'ListItem', position: 2, name: p.title[lang], item: here }] },
    )
  }
  if (route.view === 'article') {
    const a = articles.find((x) => x.slug.fr === route.id)!
    graph.push({ '@type': 'Article', headline: a.title[lang], description: a.description[lang], datePublished: a.date, inLanguage: lang, url: here, author: { '@id': `${siteUrl}/#person` } })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

/** Both languages share this page: only the first part of the address differs. */
export function makePage(lang: Lang) {
  const generateStaticParams = () => routes.map((r) => ({ slug: r.path[lang] ? r.path[lang].split('/') : [] }))

  async function generateMetadata({ params }: Params): Promise<Metadata> {
    const route = findRoute((await params).slug, lang)
    if (!route) return { robots: { index: false } }
    const title = route.view === 'home' ? route.title[lang] : `${route.title[lang]} | ${profile.name}`
    const description = route.description[lang]
    const fr = href(route, 'fr')
    return {
      title, description,
      alternates: { canonical: href(route, lang), languages: { fr, en: href(route, 'en'), 'x-default': fr } },
      openGraph: { title, description, url: href(route, lang), siteName: profile.name, type: route.view === 'article' ? 'article' : 'website', locale: lang === 'fr' ? 'fr_FR' : 'en_GB',
        images: [{ url: '/partage.png', width: 1200, height: 630, alt: lang === 'fr' ? 'Rayen Sahraoui, de Tunis à Paris' : 'Rayen Sahraoui, from Tunis to Paris' }] },
      twitter: { card: 'summary_large_image', title, description, images: ['/partage.png'] },
    }
  }

  async function Page({ params }: Params) {
    const route = findRoute((await params).slug, lang)
    if (!route) notFound()
    const View = views[route.view]
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(route, lang) }} />
        <View key={route.path[lang]} route={route} lang={lang} />
        <Footer lang={lang} />
      </>
    )
  }
  return { generateStaticParams, generateMetadata, Page }
}
