import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cx } from '@/lib/cx'

export interface TocItem { id: string; label: string }

export function CaseStudyLayout({ toc, children }: { toc: TocItem[]; children: ReactNode }) {
  const active = useActiveSection(toc.map((t) => t.id))
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const current = toc.find((t) => t.id === active)?.label ?? toc[0].label
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    const onDown = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('keydown', onKey); document.addEventListener('mousedown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown) }
  }, [open])
  return (
    <div className="container section--tight">
      <div className="cs-mtoc" ref={box}>
        <button className="cs-mtoc__btn" aria-expanded={open} aria-controls="cs-mtoc-list" onClick={() => setOpen((o) => !o)}>
          <span><span className="cs-mtoc__k">On this page</span><span className="cs-mtoc__v">{current}</span></span>
          <ChevronDown size={18} aria-hidden style={{ transform: open ? 'rotate(180deg)' : undefined }} />
        </button>
        {open && (
          <nav id="cs-mtoc-list" className="cs-mtoc__list" aria-label="On this page">
            {toc.map((t) => (<a key={t.id} href={`#${t.id}`} className={cx(active === t.id && 'is-active')} onClick={() => setOpen(false)}>{t.label}</a>))}
          </nav>
        )}
      </div>
      <div className="cs-layout">
        <nav className="cs-toc" aria-label="On this page">
          {toc.map((t) => (<a key={t.id} href={`#${t.id}`} className={cx(active === t.id && 'is-active')}>{t.label}</a>))}
        </nav>
        <div>{children}</div>
      </div>
    </div>
  )
}

export function CsSection({ id, title, lead, children }: { id: string; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="cs-section" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </section>
  )
}

export function CsHero({ crumb, category, title, lead, meta, tags, visual }: { crumb: string; category: string; title: string; lead: string; meta: { l: string; v: string }[]; tags?: ReactNode; visual?: ReactNode }) {
  return (
    <header className="cs-hero">
      <div className="container">
        <div className="study-intro">
          <div>
            <div className="crumbs"><Link to="/">Home</Link><span>/</span><Link to="/#projects">Projects</Link><span>/</span><span>{crumb}</span></div>
            <div className="mono tiny" style={{ color: 'var(--accent-2)', letterSpacing: '.08em', marginTop: 22 }}>{category}</div>
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
            {tags && <div style={{ marginTop: 18 }}>{tags}</div>}
          </div>
          {visual}
        </div>
        <div className="cs-meta">
          {meta.map((m) => (<div key={m.l}><div className="l">{m.l}</div><div className="v">{m.v}</div></div>))}
        </div>
      </div>
    </header>
  )
}
