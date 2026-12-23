'use client'
import { useEffect, useRef, type ReactNode } from 'react'

/** Keeps the menu in view. Once the page has moved, the bar gets a plain background so it stays readable. */
export function HeaderBar({ tone, children }: { tone: string; children: ReactNode }) {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const update = () => bar.current?.toggleAttribute('data-moved', window.scrollY > 12)
    const close = (event: Event) => {
      const menu = bar.current?.querySelector('details')
      if (menu?.open && !menu.contains(event.target as Node)) menu.open = false
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    document.addEventListener('click', close)
    return () => { window.removeEventListener('scroll', update); document.removeEventListener('click', close) }
  }, [])
  return <div ref={bar} className={`over ${tone}`}>{children}</div>
}
