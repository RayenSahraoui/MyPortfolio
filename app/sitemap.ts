import type { MetadataRoute } from 'next'
import { href, routes, siteUrl } from '@/lib/routes'

const url = (path: string) => (path === '/' ? siteUrl : siteUrl + path)

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((r) => {
    const languages = { fr: url(href(r, 'fr')), en: url(href(r, 'en')) }
    return [{ url: languages.fr, alternates: { languages } }, { url: languages.en, alternates: { languages } }]
  })
}
