import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import '@/app/globals.css'
import { Analytics } from '@/components/analytics'
import type { Lang } from '@/content/types'
import { siteUrl } from './routes'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
}
export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#ffcf8a' }, { media: '(prefers-color-scheme: dark)', color: '#1c2358' }] }

export function Root({ lang, children }: { lang: Lang; children: ReactNode }) {
  // The attribute makes a new page open at its top at once; only links inside a page glide.
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">{lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
        {children}
        <Analytics lang={lang} />
      </body>
    </html>
  )
}
