import Link from 'next/link'
import type { ReactNode } from 'react'
import { articles, profile } from '@/content/profile'
import type { Lang } from '@/content/types'
import { href, linkTo, type Route, type View } from '@/lib/routes'
import { HeaderBar } from './header-bar'
import { Strip } from './scene'

const menu: { view: View; fr: string; en: string }[] = [
  { view: 'projects', fr: 'Projets', en: 'Projects' },
  { view: 'expertise', fr: 'Expertises', en: 'Expertise' },
  { view: 'journey', fr: 'Parcours', en: 'Experience' },
  { view: 'about', fr: 'À propos', en: 'About' },
  ...(articles.length ? [{ view: 'articles' as const, fr: 'Articles', en: 'Articles' }] : []),
  { view: 'contact', fr: 'Contact', en: 'Contact' },
]

function Header({ route, lang }: { route: Route; lang: Lang }) {
  const other: Lang = lang === 'fr' ? 'en' : 'fr'
  const links = menu.map((m) => (
    <Link key={m.view} href={linkTo(m.view, lang)} aria-current={m.view === route.view ? 'page' : undefined}>{m[lang]}</Link>
  ))
  return (
    <header className="wrap top">
      <Link className="home" href={linkTo('home', lang)}>{profile.name}</Link>
      <nav className="links" aria-label={lang === 'fr' ? 'Menu principal' : 'Main menu'}>{links}</nav>
      {/* A plain link: the other language has its own <html lang>. */}
      <a className="lang" href={href(route, other)} hrefLang={other} lang={other}><span className="sr-only">{other === 'en' ? 'English version, ' : 'Version française, '}</span>{other.toUpperCase()}</a>
      <details>
        <summary>Menu</summary>
        <nav aria-label="Menu mobile">{links}</nav>
      </details>
    </header>
  )
}

type Tone = 'noon' | 'late' | 'night' | ''

/** The menu lies over the sky that opens every page, then stays at the top of the window. */
export function Page({ route, lang, tone = '', children }: { route: Route; lang: Lang; tone?: Tone; children: ReactNode }) {
  return (
    <>
      <HeaderBar tone={tone}><Header route={route} lang={lang} /></HeaderBar>
      <main id="main">{children}</main>
    </>
  )
}

type Sky = { tone: Tone; crop: 'tunis' | 'sea' | 'paris'; title: string; children?: ReactNode }

export function Hero({ tone, crop, title, children }: Sky) {
  return (
    <div className={`sky ${tone}`}>
      <div className="wrap front pt-8 pb-28 md:pt-14 md:pb-10">
        <h1 className="max-w-[13ch]">{title}</h1>
        {children}
      </div>
      <Strip crop={crop} />
    </div>
  )
}

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="night" style={{ background: '#1b2450', color: '#fff' }}>
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-2 py-8">
        <span className="mr-auto">{profile.name}, Paris</span>
        <a className="py-2" href={`mailto:${profile.email}`} data-track="email">{profile.email}</a>
        <a className="py-2" href={profile.linkedin} data-track="linkedin">LinkedIn</a>
        <a className="py-2" href={profile.github} data-track="github">GitHub</a>
        <Link className="py-2" href={linkTo('privacy', lang)}>{lang === 'fr' ? 'Confidentialité' : 'Privacy'}</Link>
      </div>
    </footer>
  )
}

/** Night over Paris: every page but Contact ends on this invitation. */
export function Invitation({ lang }: { lang: Lang }) {
  return (
    <section className="sky night cta-end">
      <div className="wrap front pt-16 pb-24 md:pt-24 md:pb-6">
        <h2 className="max-w-[16ch]">{lang === 'fr' ? 'La prochaine étape, chez vous ?' : 'Next stop, your team?'}</h2>
        <p className="lead mt-4">{profile.availability[lang]}.</p>
        <p className="mt-7 flex flex-wrap gap-3">
          <Link className="btn main" href={linkTo('contact', lang)} data-track="cta_contact">{lang === 'fr' ? 'Me contacter' : 'Contact me'}</Link>
          <a className="btn" href={`/cv-rayen-sahraoui-${lang}.pdf`} data-track="cv">{lang === 'fr' ? 'Télécharger le CV (PDF)' : 'Download CV (PDF)'}</a>
        </p>
      </div>
      <Strip crop="paris" />
    </section>
  )
}
