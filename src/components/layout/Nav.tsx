import { motion, useReducedMotion } from 'framer-motion'
import { FileText, ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '@/data/profile'
import { useResume } from '@/components/resume/ResumeProvider'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cx } from '@/lib/cx'

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export function Nav() {
  const { pathname, hash } = useLocation()
  const onHome = pathname === '/'
  const active = useActiveSection(sections.map((s) => s.id), onHome)
  const [open, setOpen] = useState(false)
  const resume = useResume()
  const reduce = useReducedMotion()

  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const current = (id: string) => (onHome ? active === id : id === 'projects' && pathname.startsWith('/projects'))

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="nav">
        <div className="container nav__inner">
          <Link to="/" className="nav__brand" aria-label={`${profile.name}, home`}>
            <img src="/favicon.svg" alt="" width="32" height="36" />
            {profile.name}
          </Link>
          <nav className="nav__links" aria-label="Primary">
            {sections.map((s) => (
              <Link key={s.id} to={s.id === 'home' ? '/' : `/#${s.id}`} className={cx('nav__link', current(s.id) && 'is-active')} aria-current={current(s.id) ? 'page' : undefined}>
                {s.label}
                {current(s.id) && <motion.span className="nav__line" layoutId={reduce ? undefined : 'nav-line'} />}
              </Link>
            ))}
          </nav>
          <div className="nav__cta">
            <button className="btn btn--sm" onClick={() => { setOpen(false); resume.open() }}>
              <FileText size={16} aria-hidden /> Resume <ArrowUpRight size={15} aria-hidden />
            </button>
            <button className="nav__toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" className="nav__drawer" aria-label="Mobile">
            {sections.map((s) => (
              <Link key={s.id} to={s.id === 'home' ? '/' : `/#${s.id}`} onClick={() => setOpen(false)} className={cx(current(s.id) && 'is-active')}>
                {s.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  )
}
