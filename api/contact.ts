/**
 * Vercel serverless function: POST /api/contact
 * Validates the submission on the server and sends it to CONTACT_TO_EMAIL through Resend.
 * Nothing is stored. Secrets come from environment variables and never reach the browser.
 */

const CATEGORIES = ['Job Opportunity', 'Freelance Project', 'Technical Collaboration', 'Professional Networking', 'Other'] as const

interface Req {
  method?: string
  headers: Record<string, string | string[] | undefined>
  body?: unknown
  socket?: { remoteAddress?: string }
}
interface Res {
  status(code: number): Res
  setHeader(name: string, value: string): void
  json(body: unknown): void
}

// Best-effort rate limit. Serverless instances do not share memory, so this slows casual abuse
// but is not a hard guarantee. For a hard limit, add Vercel's WAF rate limiting or a shared store.
const WINDOW_MS = 15 * 60 * 1000
const MAX_PER_WINDOW = 4
const hits = new Map<string, number[]>()

function limited(key: string): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_PER_WINDOW) { hits.set(key, recent); return true }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 500) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k)
  return false
}

const header = (req: Req, name: string): string => {
  const v = req.headers[name]
  return Array.isArray(v) ? v[0] ?? '' : v ?? ''
}
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
const oneLine = (v: unknown, max: number) => String(v ?? '').replace(/[\r\n\t]+/g, ' ').replace(CONTROL, '').trim().slice(0, max)
const multiLine = (v: unknown, max: number) => String(v ?? '').replace(/\r\n?/g, '\n').replace(CONTROL, '').trim().slice(0, max)
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

export default async function handler(req: Req, res: Res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, error: 'Method not allowed.' }) }

  // Same-origin only.
  const origin = header(req, 'origin')
  if (origin) {
    try { if (new URL(origin).host !== header(req, 'host')) return res.status(403).json({ ok: false, error: 'Forbidden.' }) }
    catch { return res.status(403).json({ ok: false, error: 'Forbidden.' }) }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !to) {
    console.error('contact: RESEND_API_KEY or CONTACT_TO_EMAIL is not set')
    return res.status(500).json({ ok: false, error: 'The contact form is not configured yet.' })
  }

  const ip = header(req, 'x-forwarded-for').split(',')[0].trim() || req.socket?.remoteAddress || 'unknown'
  if (limited(ip)) return res.status(429).json({ ok: false, error: 'Too many messages from this connection. Please try again later.' })

  const raw = (typeof req.body === 'object' && req.body !== null ? req.body : {}) as Record<string, unknown>

  // Spam traps: a hidden field that people never fill, and a form submitted impossibly fast.
  const elapsed = Number(raw.elapsedMs)
  if (oneLine(raw.website, 200) !== '' || (Number.isFinite(elapsed) && elapsed < 2000)) return res.status(200).json({ ok: true })

  const name = oneLine(raw.name, 100)
  const email = oneLine(raw.email, 254)
  const phone = oneLine(raw.phone, 30)
  const category = oneLine(raw.category, 60)
  const message = multiLine(raw.message, 5000)
  const submissionId = oneLine(raw.submissionId, 64)

  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Please enter a valid email address.'
  if (phone && !/^[0-9+()\-.\s]{7,30}$/.test(phone)) errors.phone = 'Please enter a valid phone number, or leave it empty.'
  if (!(CATEGORIES as readonly string[]).includes(category)) errors.category = 'Please choose an inquiry category.'
  if (message.length < 10) errors.message = 'Please write at least a sentence (10 characters).'
  if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors })

  const now = new Date()
  const when = `${now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'full', timeStyle: 'long' })} (${now.toISOString()})`
  const subject = `Portfolio Inquiry — ${category} — ${name}`

  const rows: [string, string][] = [['Name', name], ['Email', email], ['Phone', phone || 'Not provided'], ['Category', category], ['Received', when]]
  const html = `<!doctype html><html><body style="margin:0;background:#f4f6f9;font-family:Arial,Helvetica,sans-serif;color:#10192b">
<div style="max-width:620px;margin:0 auto;padding:24px">
<div style="background:#0b1220;color:#fff;padding:18px 22px;border-radius:10px 10px 0 0"><div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#7fb0ff">Portfolio inquiry</div><div style="font-size:20px;margin-top:4px">${esc(category)}</div></div>
<div style="background:#fff;padding:22px;border:1px solid #dfe5ee;border-top:0;border-radius:0 0 10px 10px">
<table style="width:100%;border-collapse:collapse;font-size:14px">${rows.map(([k, v]) => `<tr><td style="padding:7px 0;color:#5b6b82;width:92px;vertical-align:top">${k}</td><td style="padding:7px 0">${k === 'Email' ? `<a href="mailto:${esc(v)}" style="color:#1f5fd6">${esc(v)}</a>` : esc(v)}</td></tr>`).join('')}</table>
<div style="margin:18px 0 8px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#5b6b82">Message</div>
<div style="white-space:pre-wrap;line-height:1.6;font-size:15px;border-left:3px solid #1f5fd6;padding:2px 0 2px 14px">${esc(message)}</div>
<p style="margin:22px 0 0;font-size:12px;color:#7a889c">Reply to this email to answer ${esc(name)} directly.</p>
</div></div></body></html>`
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMessage:\n${message}\n`

  const headers: Record<string, string> = { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }
  if (/^[A-Za-z0-9-]{8,64}$/.test(submissionId)) headers['Idempotency-Key'] = `portfolio-contact-${submissionId}`

  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 10000)
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers,
      signal: ctrl.signal,
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
        to: [to],
        reply_to: email,
        subject,
        html,
        text,
      }),
    })
    const data = (await r.json().catch(() => ({}))) as { id?: string; message?: string }
    if (r.ok && data.id) return res.status(200).json({ ok: true })
    console.error('contact: provider rejected the request', r.status, data.message ?? '')
    return res.status(502).json({ ok: false, error: 'The email provider did not accept the message.' })
  } catch (e) {
    console.error('contact: provider request failed', e instanceof Error ? e.name : 'error')
    return res.status(502).json({ ok: false, error: 'The message could not be delivered right now.' })
  } finally {
    clearTimeout(timer)
  }
}
