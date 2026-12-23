import type { Lang } from '@/content/types'
import { linkTo, routes } from '@/lib/routes'
import { Footer, Hero, Page } from './shell'

export function NotFound({ lang }: { lang: Lang }) {
  return (
    <>
      <Page route={routes[0]!} lang={lang} tone="late"><Hero tone="late" crop="sea" title={lang === 'fr' ? 'Cette page a pris le large' : 'This page has sailed away'}>
        <p className="mt-7"><a className="btn main" href={linkTo('home', lang)}>{lang === 'fr' ? "Revenir à l'accueil" : 'Back to the home page'}</a></p>
      </Hero></Page>
      <Footer lang={lang} />
    </>
  )
}
