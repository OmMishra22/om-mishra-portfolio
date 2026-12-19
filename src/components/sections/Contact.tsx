import { useRef, useState, type FormEvent } from 'react'
import { Download, Github, Linkedin, Loader2, Mail } from 'lucide-react'
import { profile } from '@/data/profile'
import { trackEvent } from '@/lib/analytics'

const CATEGORIES = ['Job Opportunity', 'Freelance Project', 'Technical Collaboration', 'Professional Networking', 'Other'] as const
type Field = 'name' | 'email' | 'phone' | 'category' | 'message'
type Errors = Partial<Record<Field, string>>
interface Values { name: string; email: string; phone: string; category: string; message: string }

const EMPTY: Values = { name: '', email: '', phone: '', category: '', message: '' }
const newId = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`)

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.phone.trim() && !/^[0-9+()\-.\s]{7,30}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone number, or leave it empty.'
  if (!CATEGORIES.includes(v.category as (typeof CATEGORIES)[number])) e.category = 'Please choose an inquiry category.'
  if (v.message.trim().length < 10) e.message = 'Please write at least a sentence (10 characters).'
  return e
}

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'failed'; text: string }

export function Contact() {
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const busy = useRef(false)
  const startedAt = useRef(Date.now())
  const submissionId = useRef(newId())
  const honeypot = useRef<HTMLInputElement>(null)
  const refs = { name: useRef<HTMLInputElement>(null), email: useRef<HTMLInputElement>(null), phone: useRef<HTMLInputElement>(null), category: useRef<HTMLSelectElement>(null), message: useRef<HTMLTextAreaElement>(null) }

  const set = (k: Field, val: string) => {
    setValues((v) => ({ ...v, [k]: val }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
    if (status.kind === 'sent' || status.kind === 'failed') setStatus({ kind: 'idle' })
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    if (busy.current) return
    const found = validate(values)
    setErrors(found)
    const first = (Object.keys(found) as Field[])[0]
    if (first) { refs[first].current?.focus(); return }

    busy.current = true
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: honeypot.current?.value ?? '', elapsedMs: Date.now() - startedAt.current, submissionId: submissionId.current }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Errors; error?: string }
      if (res.ok && data.ok === true) {
        trackEvent('contact_form_submit', { inquiry_type: values.category })
        setStatus({ kind: 'sent' })
        setValues(EMPTY)
        submissionId.current = newId()
        startedAt.current = Date.now()
      } else if (res.status === 400 && data.errors) {
        setErrors(data.errors)
        setStatus({ kind: 'failed', text: 'Some details need another look.' })
      } else {
        setStatus({ kind: 'failed', text: res.status === 429 ? (data.error ?? 'Too many messages. Please try again later.') : 'Your message could not be sent.' })
      }
    } catch {
      setStatus({ kind: 'failed', text: 'Your message could not be sent. Check your connection and try again.' })
    } finally {
      busy.current = false
    }
  }

  const sending = status.kind === 'sending'
  const err = (k: Field) => (errors[k] ? { 'aria-invalid': true as const, 'aria-describedby': `c-${k}-err` } : {})
  const msg = (k: Field) => errors[k] && <p className="cform__err" id={`c-${k}-err`}>{errors[k]}</p>

  return (
    <section id="contact" className="section" aria-labelledby="contact-h">
      <div className="container contact">
        <div className="eyebrow"><span className="num">06</span><span>Contact</span></div>
        <div className="contact__grid">
          <div>
            <h2 id="contact-h">Let’s start a conversation.</h2>
            <p className="section-lead">If you have an opportunity, a project idea or simply want to discuss engineering, feel free to reach out.</p>
            <div className="contact__links">
              <a className="btn" href={`mailto:${profile.email}`}><Mail size={16} aria-hidden /> {profile.email}</a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("linkedin_click", { location: "contact_section" })}><Linkedin size={16} aria-hidden /> LinkedIn</a>
              <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("github_click", { location: "contact_section" })}><Github size={16} aria-hidden /> GitHub</a>
              <a className="btn" href={profile.resumeHref} download="Om-Mishra-Resume.pdf" onClick={() => trackEvent("resume_download", { location: "contact_section" })}><Download size={16} aria-hidden /> Resume (PDF)</a>
            </div>
          </div>

          <form className="cform" onSubmit={onSubmit} noValidate aria-label="Contact form">
            <div className="cform__row">
              <div className="cform__field">
                <label htmlFor="c-name">Name <span aria-hidden>*</span></label>
                <input id="c-name" ref={refs.name} name="name" autoComplete="name" maxLength={100} required value={values.name} onChange={(e) => set('name', e.target.value)} {...err('name')} />
                {msg('name')}
              </div>
              <div className="cform__field">
                <label htmlFor="c-email">Email <span aria-hidden>*</span></label>
                <input id="c-email" ref={refs.email} name="email" type="email" autoComplete="email" maxLength={254} required value={values.email} onChange={(e) => set('email', e.target.value)} {...err('email')} />
                {msg('email')}
              </div>
            </div>
            <div className="cform__row">
              <div className="cform__field">
                <label htmlFor="c-phone">Phone <span className="cform__opt">(optional)</span></label>
                <input id="c-phone" ref={refs.phone} name="phone" type="tel" autoComplete="tel" maxLength={30} value={values.phone} onChange={(e) => set('phone', e.target.value)} {...err('phone')} />
                {msg('phone')}
              </div>
              <div className="cform__field">
                <label htmlFor="c-category">Inquiry type <span aria-hidden>*</span></label>
                <select id="c-category" ref={refs.category} name="category" required value={values.category} onChange={(e) => set('category', e.target.value)} {...err('category')}>
                  <option value="" disabled>Select one</option>
                  {CATEGORIES.map((c) => (<option key={c} value={c}>{c}</option>))}
                </select>
                {msg('category')}
              </div>
            </div>
            <div className="cform__field">
              <label htmlFor="c-message">Message <span aria-hidden>*</span></label>
              <textarea id="c-message" ref={refs.message} name="message" rows={6} maxLength={5000} required value={values.message} onChange={(e) => set('message', e.target.value)} {...err('message')} />
              {msg('message')}
            </div>
            <div className="cform__trap" aria-hidden="true">
              <label>Leave this empty<input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <div className="cform__foot">
              <button className="btn btn--primary" type="submit" disabled={sending} aria-disabled={sending}>
                {sending ? (<><Loader2 size={16} className="spin" aria-hidden /> Sending…</>) : 'Send message'}
              </button>
              <p className="cform__hint">Your details are used only to reply to you.</p>
            </div>
            <div className="cform__status" role="status" aria-live="polite">
              {status.kind === 'sent' && <p className="cform__ok">Thanks, your message was sent. I’ll reply to the email address you gave.</p>}
              {status.kind === 'failed' && (
                <p className="cform__bad">{status.text} You can also write to me directly at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
