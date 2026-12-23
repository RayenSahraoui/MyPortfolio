'use client'
import { useRef, useState, type FormEvent } from 'react'
import { checkMessage, type FieldName, type Problems } from '@/lib/contact'
import type { Lang } from '@/content/types'
import { track } from './analytics'

const text = {
  fr: { name: 'Votre nom', email: 'Votre e-mail', message: 'Votre message', send: 'Envoyer', open: "Continuer dans ma messagerie", opened: "Votre messagerie s'ouvre avec le message prêt : il reste à l'envoyer. Rien ne s'ouvre ? Écrivez-moi à l'adresse affichée sur cette page.", sending: 'Envoi en cours…', ok: 'Message envoyé. Merci, je vous réponds par e-mail.', fail: "Le message n'est pas parti. Écrivez-moi directement à l'adresse affichée sur cette page.",
    name_missing: 'Indiquez votre nom.', email_invalid: 'Vérifiez votre adresse, par exemple prenom@entreprise.fr.', message_short: 'Écrivez au moins 20 caractères.', message_long: 'Le message dépasse 5 000 caractères.' },
  en: { name: 'Your name', email: 'Your email', message: 'Your message', send: 'Send', open: 'Continue in my mail app', opened: 'Your mail app opens with the message ready: you just have to send it. Nothing opens? Write to the address shown on this page.', sending: 'Sending…', ok: 'Message sent. Thank you, I will reply by email.', fail: 'The message was not sent. Please write to the address shown here.',
    name_missing: 'Enter your name.', email_invalid: 'Check your address, for example name@company.com.', message_short: 'Write at least 20 characters.', message_long: 'The message is longer than 5,000 characters.' },
}

/** `direct`: the server sends the message. Without it, the form opens the visitor's own mail app, message ready. */
export function ContactForm({ lang, direct, to }: { lang: Lang; direct: boolean; to: string }) {
  const t = text[lang]
  const opened = useRef(0)
  const [code, setCode] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'fail' | 'opened'>('idle')
  const [problems, setProblems] = useState<Problems>({})

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? '')
    const message = { name: value('name'), email: value('email'), message: value('message') }
    // The mail app adds the visitor's own address.
    const found = checkMessage(direct ? message : { ...message, email: to })
    setProblems(found)
    const first = Object.keys(found)[0]
    if (first) return (form.elements.namedItem(first) as HTMLElement | null)?.focus()
    if (!direct) {
      const subject = lang === 'fr' ? `Message de ${message.name}` : `Message from ${message.name}`
      location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message.message}\n\n${message.name}`)}`
      setState('opened')
      track('contact_opened')
      return
    }
    setState('sending')
    // The server ignores answers given in under three seconds. A fast person (pasted text) just waits a little.
    const early = opened.current + 3200 - Date.now()
    if (early > 0) await new Promise((done) => setTimeout(done, early))
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...message, website: value('website'), seconds: (Date.now() - opened.current) / 1000 }),
      })
      if (!response.ok) {
        const { error } = await response.json().catch(() => ({}))
        setCode(typeof error === 'string' && /^R\d+$/.test(error) ? error : String(response.status))
        return setState('fail')
      }
      form.reset()
      setState('ok')
      track('contact_sent')
    } catch {
      setCode('')
      setState('fail')
    }
  }

  const field = (name: FieldName, input: 'text' | 'email' | 'area', autoComplete: string) => {
    const problem = problems[name]
    const shared = { id: `f-${name}`, name, autoComplete, required: true, 'aria-invalid': Boolean(problem), 'aria-describedby': problem ? `p-${name}` : undefined }
    return (
      <div className="field">
        <label htmlFor={shared.id}>{t[name]}</label>
        {input === 'area' ? <textarea rows={6} {...shared} /> : <input type={input} {...shared} />}
        {problem && <p id={`p-${name}`}>{t[problem]}</p>}
      </div>
    )
  }

  return (
    <form className="grid gap-5" onSubmit={submit} onFocus={() => { opened.current ||= Date.now() }} noValidate>
      {field('name', 'text', 'name')}
      {direct && field('email', 'email', 'email')}
      {field('message', 'area', 'off')}
      <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div><button className="btn warm" type="submit" disabled={state === 'sending'}>{state === 'sending' ? t.sending : direct ? t.send : t.open}</button></div>
      <p role="status" className="font-semibold">{state === 'ok' ? t.ok : state === 'fail' ? t.fail + (code && ` (${code})`) : state === 'opened' ? t.opened : ''}</p>
    </form>
  )
}
