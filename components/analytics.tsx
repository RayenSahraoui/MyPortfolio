'use client'
import Script from 'next/script'
import { useEffect, useSyncExternalStore } from 'react'
import type { Lang } from '@/content/types'

const id = process.env.NEXT_PUBLIC_GA_ID
const KEY = 'stats-choice'
const EVENT = 'stats-choice-changed'
type Choice = 'yes' | 'no' | 'unset' | 'loading'

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } }

const read = (): Choice => {
  try { const v = localStorage.getItem(KEY); return v === 'yes' || v === 'no' ? v : 'unset' } catch { return 'no' }
}
const write = (value: 'yes' | 'no' | null) => {
  try { if (value) localStorage.setItem(KEY, value); else localStorage.removeItem(KEY) } catch { /* private mode: nothing is kept */ }
  window.dispatchEvent(new Event(EVENT))
}
const subscribe = (done: () => void) => { window.addEventListener(EVENT, done); return () => window.removeEventListener(EVENT, done) }

/** Sends an event only after the visitor agreed. */
export const track = (name: string) => { if (read() === 'yes') window.gtag?.('event', name) }

export function Analytics({ lang }: { lang: Lang }) {
  const choice = useSyncExternalStore<Choice>(subscribe, read, () => 'loading')
  useEffect(() => {
    if (!id) return
    const click = (e: MouseEvent) => {
      const name = (e.target as Element | null)?.closest<HTMLElement>('[data-track]')?.dataset.track
      if (name) track(name)
    }
    document.addEventListener('click', click)
    return () => document.removeEventListener('click', click)
  }, [])
  if (!id) return null
  if (choice === 'yes')
    return (
      <>
        <Script id="ga" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${id}',{allow_google_signals:false,allow_ad_personalization_signals:false})`}</Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />
      </>
    )
  if (choice !== 'unset') return null
  return (
    <section className="consent" aria-label={lang === 'fr' ? 'Mesure de visite' : 'Visit statistics'}>
      <p>{lang === 'fr' ? 'Puis-je compter votre visite ? Cela m’aide à savoir quels projets intéressent. Aucune publicité.' : 'May I count your visit? It helps me see which projects are useful. No advertising.'}</p>
      <p className="mt-4 flex gap-3">
        <button className="btn plain" onClick={() => write('yes')}>{lang === 'fr' ? 'Accepter' : 'Accept'}</button>
        <button className="btn plain" onClick={() => write('no')}>{lang === 'fr' ? 'Refuser' : 'Decline'}</button>
      </p>
    </section>
  )
}

export function ChangeChoice({ lang }: { lang: Lang }) {
  return <button className="btn plain" onClick={() => { write(null); location.reload() }}>{lang === 'fr' ? 'Changer mon choix' : 'Change my choice'}</button>
}
