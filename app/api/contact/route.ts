import { profile } from '@/content/profile'
import { checkMessage } from '@/lib/contact'

/* Best effort: each server instance keeps its own short memory. */
const recent = new Map<string, number[]>()
const WINDOW = 10 * 60 * 1000
const LIMIT = 5

function tooMany(ip: string): boolean {
  const now = Date.now()
  if (recent.size > 1000) recent.clear()
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW)
  recent.set(ip, [...times, now])
  return times.length >= LIMIT
}

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status })

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY?.trim() // a pasted key often brings a space or a line break
  if (!key) return reply(503, 'not_configured')

  let body: Record<string, unknown>
  try {
    const parsed: unknown = await request.json()
    if (typeof parsed !== 'object' || parsed === null) return reply(400, 'invalid')
    body = parsed as Record<string, unknown>
  } catch {
    return reply(400, 'invalid')
  }
  const text = (name: string) => (typeof body[name] === 'string' ? body[name] : '')

  // Robots fill the hidden field or answer in under three seconds: accept, send nothing.
  if (text('website') || !(Number(body.seconds) >= 3)) return reply(200)
  if (tooMany(request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown')) return reply(429, 'too_many')

  const message = { name: text('name').trim(), email: text('email').trim(), message: text('message').trim() }
  if (Object.keys(checkMessage(message)).length) return reply(400, 'invalid')

  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'User-Agent': 'portfolio-contact/1.0' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM?.trim() || 'Portfolio <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO?.trim() || profile.email],
        reply_to: message.email,
        subject: `Portfolio : message de ${message.name.replace(/[\r\n]+/g, ' ')}`,
        text: `${message.message}\n\n${message.name}\n${message.email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!sent.ok) {
      // 401: wrong key. 403: the Resend account may not write to this address, or the sender's domain is not verified.
      console.error('Resend refused the message', sent.status, await sent.text())
      return reply(502, `R${sent.status}`)
    }
  } catch (error) {
    console.error('Resend could not be reached', error)
    return reply(502, 'R0')
  }
  return reply(200)
}
